import { json, preflight } from "../_shared/http.ts";
import { JOBS } from "../_shared/jobs.ts";
import {
  CURRENCY,
  DEFAULT_FEE_PAISE,
  RAZORPAY_KEY_ID,
  razorpayConfigured,
} from "../_shared/razorpay.ts";

/**
 * Public payment settings. The secret stays in the function environment.
 * Fees are authoritative per role on the server; the client uses this for
 * display only.
 */
Deno.serve((req) => {
  if (req.method === "OPTIONS") return preflight(req);
  if (req.method !== "GET" && req.method !== "POST") {
    return json(req, { error: "method_not_allowed" }, 405);
  }

  const fees = Object.fromEntries(
    Object.entries(JOBS).map(([slug, job]) => [slug, job.feePaise]),
  );
  const listFees = Object.fromEntries(
    Object.entries(JOBS).map(([slug, job]) => [slug, job.listFeePaise]),
  );

  return json(req, {
    fee_paise: DEFAULT_FEE_PAISE,
    fees,
    list_fees: listFees,
    currency: CURRENCY,
    key_id: RAZORPAY_KEY_ID || null,
    configured: razorpayConfigured(),
  });
});
