import { createClient } from "npm:@supabase/supabase-js@2";

import { json, preflight, readJson } from "../_shared/http.ts";
import { getJobConfig } from "../_shared/jobs.ts";
import {
  CURRENCY,
  RAZORPAY_KEY_ID,
  razorpayConfigured,
  razorpayFetch,
} from "../_shared/razorpay.ts";

type Body = {
  application_id?: string;
  checkout_token?: string;
  email?: string;
  position?: string;
};

type Order = { id: string; amount: number; currency: string; status: string };

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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
  const applicationId = (body?.application_id ?? "").trim();
  const checkoutToken = (body?.checkout_token ?? "").trim();
  const position = (body?.position ?? "").trim();

  if (!UUID_RE.test(applicationId) || checkoutToken.length < 20) {
    return json(req, { error: "invalid_input" }, 400);
  }

  const job = getJobConfig(position);
  if (!job) {
    return json(
      req,
      {
        error: "invalid_input",
        message: "Choose an open role before paying.",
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

  // The order belongs to a pending application, not to whatever the browser
  // claims. This also stops anyone from opening a checkout for a role they
  // never submitted details for.
  const { data: pending, error: pendingError } = await supabase.rpc(
    "careers_pending_application",
    { p_id: applicationId, p_token: checkoutToken },
  );

  if (pendingError) {
    console.error("[careers] pending lookup failed", pendingError.message);
    return json(req, { error: "server_error" }, 500);
  }

  const intent = pending as { position_slug?: string; payment_status?: string } | null;

  if (!intent || intent.payment_status !== "pending") {
    return json(
      req,
      {
        error: "application_not_found",
        message: "This application is no longer awaiting payment.",
      },
      409,
    );
  }

  if (intent.position_slug !== position) {
    return json(req, { error: "invalid_input" }, 400);
  }

  const receipt = `careers_${Date.now().toString(36)}`;
  const order = await razorpayFetch<Order>("/orders", {
    method: "POST",
    body: JSON.stringify({
      amount: job.feePaise,
      currency: CURRENCY,
      receipt,
      notes: {
        email: (body?.email ?? "").trim().toLowerCase(),
        position,
        application_id: applicationId,
      },
    }),
  });

  if (!order.ok || !order.data?.id) {
    console.error("[careers] order creation failed", order.status);
    return json(
      req,
      {
        error: "gateway_error",
        message: "The payment gateway did not accept the request.",
      },
      502,
    );
  }

  return json(req, {
    order_id: order.data.id,
    amount: job.feePaise,
    currency: CURRENCY,
    key_id: RAZORPAY_KEY_ID,
  });
});
