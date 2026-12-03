import { createClient } from "npm:@supabase/supabase-js@2";

import { json, preflight, readJson } from "../_shared/http.ts";
import { getJobConfig } from "../_shared/jobs.ts";
import {
  CURRENCY,
  RAZORPAY_KEY_ID,
  razorpayConfigured,
  razorpayFetch,
} from "../_shared/razorpay.ts";

type Body = { email?: string; position?: string };

type Order = { id: string; amount: number; currency: string; status: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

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
  const email = (body?.email ?? "").trim().toLowerCase();
  const position = (body?.position ?? "").trim();

  const job = getJobConfig(position);
  if (!EMAIL_RE.test(email) || !job) {
    return json(
      req,
      {
        error: "invalid_input",
        message: "Enter a valid email address and choose an open role.",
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

  // Refuse to create an order for someone who already applied to this role, so
  // nobody is charged twice.
  const { data: exists, error: existsError } = await supabase.rpc(
    "careers_application_exists",
    { p_email: email, p_slug: position },
  );

  if (existsError) {
    console.error("[careers] duplicate lookup failed", existsError.message);
    return json(req, { error: "server_error" }, 500);
  }

  if (exists === true) {
    return json(
      req,
      {
        error: "duplicate",
        message:
          "An application from this email already exists for this role.",
      },
      409,
    );
  }

  const receipt = `careers_${Date.now().toString(36)}`;
  const order = await razorpayFetch<Order>("/orders", {
    method: "POST",
    body: JSON.stringify({
      amount: job.feePaise,
      currency: CURRENCY,
      receipt,
      notes: { email, position },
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
