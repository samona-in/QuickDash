import { json, preflight } from "../_shared/http.ts";
import {
  CURRENCY,
  FEE_PAISE,
  RAZORPAY_KEY_ID,
  razorpayConfigured,
} from "../_shared/razorpay.ts";

/**
 * Public payment settings: the fee to display and the Razorpay key id that
 * checkout needs. The secret stays in the function environment.
 *
 * Changing the fee later is a one-line secret update:
 *   supabase secrets set APPLICATION_FEE_PAISE=129900
 * then redeploy (or restart) the functions — the site picks it up on the next
 * page load without a rebuild.
 */
Deno.serve((req) => {
  if (req.method === "OPTIONS") return preflight(req);
  if (req.method !== "GET" && req.method !== "POST") {
    return json(req, { error: "method_not_allowed" }, 405);
  }

  return json(req, {
    fee_paise: FEE_PAISE,
    currency: CURRENCY,
    key_id: RAZORPAY_KEY_ID || null,
    configured: razorpayConfigured(),
  });
});
