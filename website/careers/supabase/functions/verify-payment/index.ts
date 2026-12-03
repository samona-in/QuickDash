import { createClient } from "npm:@supabase/supabase-js@2";

import { json, preflight, readJson } from "../_shared/http.ts";
import { getJobConfig } from "../_shared/jobs.ts";
import {
  CURRENCY,
  razorpayConfigured,
  razorpayFetch,
  verifyPaymentSignature,
} from "../_shared/razorpay.ts";

/**
 * Confirms a Razorpay payment for an application that was already saved as
 * `pending` before checkout, then flips it to `paid`.
 *
 * Nothing about the applicant is sent from the browser at this point — the
 * row already exists, so a lost tab or a failed request cannot lose data.
 * The call is idempotent on the Razorpay payment id.
 */

type Body = {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  application_id?: string;
  checkout_token?: string;
};

type Payment = {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
  captured: boolean;
};

type PendingRow = {
  application_id: string;
  reference: string;
  position_slug: string;
  payment_status: string;
};

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const DUPLICATE_MESSAGE =
  "An application already exists for this email and role. Contact us with the payment ID for a refund.";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return preflight(req);
  if (req.method !== "POST") {
    return json(req, { error: "method_not_allowed" }, 405);
  }
  if (!razorpayConfigured()) {
    return json(
      req,
      {
        error: "payment_not_configured",
        message: "Online payments are not configured.",
      },
      503,
    );
  }

  const body = await readJson<Body>(req);
  const orderId = (body?.razorpay_order_id ?? "").trim();
  const paymentId = (body?.razorpay_payment_id ?? "").trim();
  const signature = (body?.razorpay_signature ?? "").trim();
  const applicationId = (body?.application_id ?? "").trim();
  const checkoutToken = (body?.checkout_token ?? "").trim();

  if (
    !orderId.startsWith("order_") ||
    !paymentId.startsWith("pay_") ||
    !signature ||
    !UUID_RE.test(applicationId) ||
    checkoutToken.length < 20
  ) {
    return json(req, { error: "invalid_input" }, 400);
  }

  const signatureOk = await verifyPaymentSignature(
    orderId,
    paymentId,
    signature,
  );
  if (!signatureOk) {
    return json(
      req,
      {
        error: "invalid_signature",
        message: "The payment signature could not be verified.",
      },
      400,
    );
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceKey) {
    return json(req, { error: "server_error" }, 500);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: pendingData, error: pendingError } = await supabase.rpc(
    "careers_pending_application",
    { p_id: applicationId, p_token: checkoutToken },
  );

  if (pendingError) {
    console.error("[careers] pending lookup failed", pendingError.message);
    return json(req, { error: "server_error" }, 500);
  }

  const pending = pendingData as PendingRow | null;
  const slug = pending?.position_slug;

  // A retried request has no pending row because the earlier call completed
  // it; `careers_complete_payment` resolves that case idempotently below.
  if (slug) {
    if (!getJobConfig(slug)) {
      return json(req, { error: "invalid_input" }, 400);
    }
  }

  const paymentResponse = await razorpayFetch<Payment>(
    `/payments/${paymentId}`,
    { method: "GET" },
  );

  if (!paymentResponse.ok || !paymentResponse.data) {
    return json(
      req,
      { error: "payment_not_found", message: "The payment could not be found." },
      502,
    );
  }

  let payment = paymentResponse.data;

  if (payment.order_id !== orderId || payment.currency !== CURRENCY) {
    return json(
      req,
      {
        error: "payment_mismatch",
        message: "The payment does not match this application.",
      },
      400,
    );
  }

  if (slug) {
    const job = getJobConfig(slug)!;
    if (payment.amount !== job.feePaise) {
      return json(
        req,
        {
          error: "payment_mismatch",
          message: "The amount paid does not match this role's fee.",
        },
        400,
      );
    }
  }

  if (payment.status === "authorized") {
    const capture = await razorpayFetch<Payment>(
      `/payments/${paymentId}/capture`,
      {
        method: "POST",
        body: JSON.stringify({
          amount: slug ? getJobConfig(slug)!.feePaise : payment.amount,
          currency: CURRENCY,
        }),
      },
    );
    if (!capture.ok || !capture.data) {
      return json(req, { error: "capture_failed" }, 502);
    }
    payment = capture.data;
  }

  if (payment.status !== "captured") {
    return json(
      req,
      {
        error: "payment_not_captured",
        message: "The payment has not been captured yet.",
      },
      409,
    );
  }

  const { data: completed, error: completeError } = await supabase.rpc(
    "careers_complete_payment",
    {
      p_id: applicationId,
      p_token: checkoutToken,
      p_payment_id: paymentId,
      p_order_id: orderId,
      p_amount: payment.amount,
      p_currency: payment.currency,
    },
  );

  if (completeError) {
    console.error("[careers] completion failed", completeError.message);
    return json(req, { error: "server_error" }, 500);
  }

  const row = (Array.isArray(completed) ? completed[0] : completed) as {
    result?: string;
    reference?: string;
  } | null;

  if (!row?.result) {
    console.error("[careers] completion returned no result");
    return json(req, { error: "server_error" }, 500);
  }

  switch (row.result) {
    case "ok":
      return json(req, { reference: row.reference });
    case "duplicate":
      return json(req, { error: "duplicate", message: DUPLICATE_MESSAGE }, 409);
    case "already_paid":
      return json(
        req,
        {
          error: "already_paid",
          message:
            "This application was already completed with a different payment.",
        },
        409,
      );
    case "payment_reused":
      return json(
        req,
        {
          error: "payment_reused",
          message: "This payment is already attached to another application.",
        },
        409,
      );
    case "not_found":
      return json(
        req,
        { error: "application_not_found", message: "Application not found." },
        404,
      );
    default:
      return json(req, { error: "server_error" }, 500);
  }
});
