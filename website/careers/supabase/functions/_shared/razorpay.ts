/**
 * Razorpay helpers shared by the careers payment functions.
 *
 * Secrets are read from Supabase function secrets and never leave the server:
 *   RAZORPAY_KEY_ID          rzp_live_… / rzp_test_…
 *   RAZORPAY_KEY_SECRET      the secret that must never reach the browser
 *   APPLICATION_FEE_PAISE    optional, defaults to 99900 (₹999)
 */

const KEY_ID = Deno.env.get("RAZORPAY_KEY_ID")?.trim() ?? "";
const KEY_SECRET = Deno.env.get("RAZORPAY_KEY_SECRET")?.trim() ?? "";

export const RAZORPAY_KEY_ID = KEY_ID;
export const CURRENCY = "INR";

export const DEFAULT_FEE_PAISE = (() => {
  const raw = Number(Deno.env.get("APPLICATION_FEE_PAISE") ?? "99900");
  return Number.isFinite(raw) && raw >= 100 ? Math.round(raw) : 99900;
})();

// Backward-compatible export; prefer per-role fees from JOBS.
export const FEE_PAISE = DEFAULT_FEE_PAISE;

export function razorpayConfigured(): boolean {
  return Boolean(KEY_ID && KEY_SECRET);
}

export type RazorpayResponse<T> = {
  ok: boolean;
  status: number;
  data: T | null;
};

export async function razorpayFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<RazorpayResponse<T>> {
  if (!razorpayConfigured()) {
    return { ok: false, status: 503, data: null };
  }

  let response: Response;
  try {
    response = await fetch(`https://api.razorpay.com/v1${path}`, {
      ...init,
      headers: {
        Authorization: `Basic ${btoa(`${KEY_ID}:${KEY_SECRET}`)}`,
        "Content-Type": "application/json",
        ...(init.headers ?? {}),
      },
    });
  } catch {
    return { ok: false, status: 0, data: null };
  }

  const text = await response.text();
  let data: T | null = null;
  try {
    data = text ? (JSON.parse(text) as T) : null;
  } catch {
    data = null;
  }

  return { ok: response.ok, status: response.status, data };
}

function hexToBytes(hex: string): Uint8Array | null {
  if (!/^[0-9a-f]{64}$/i.test(hex)) return null;
  const bytes = new Uint8Array(hex.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

/**
 * Verifies Razorpay's HMAC-SHA256 of "<order_id>|<payment_id>" against the
 * signature returned by checkout. Uses Web Crypto's constant-time verify.
 */
export async function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string,
): Promise<boolean> {
  const bytes = hexToBytes(signature);
  if (!KEY_SECRET || !bytes) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(KEY_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );

  return crypto.subtle.verify(
    "HMAC",
    key,
    bytes,
    encoder.encode(`${orderId}|${paymentId}`),
  );
}
