import {
  callFunction,
  isBackendConfigured,
  FunctionError,
} from "@/lib/supabase";

/**
 * Razorpay integration. The browser never sees the Razorpay secret: it asks an
 * Edge Function for the public key, creates an order there, and only sends the
 * payment ids back for signature verification.
 */

export const CURRENCY = "INR";

/**
 * Fee shown before the live value loads from `payment-config`. The Edge
 * Function stays authoritative — this is only a first paint fallback so the
 * form can display a price immediately.
 */
export const DEFAULT_FEE_PAISE = (() => {
  const raw = Number(process.env.NEXT_PUBLIC_APPLICATION_FEE_PAISE);
  return Number.isFinite(raw) && raw >= 100 ? Math.round(raw) : 99900;
})();

export type PaymentConfig = {
  feePaise: number;
  fees: Record<string, number>;
  /** Struck-through list price per role; display only. */
  listFees: Record<string, number>;
  currency: string;
  keyId: string | null;
  configured: boolean;
};

export function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

let configPromise: Promise<PaymentConfig | null> | null = null;

async function loadConfig(): Promise<PaymentConfig | null> {
  if (!isBackendConfigured()) return null;

  try {
    const data = await callFunction<{
      fee_paise: number;
      fees?: Record<string, number>;
      list_fees?: Record<string, number>;
      currency: string;
      key_id: string | null;
      configured: boolean;
    }>("payment-config");

    const fees =
      data.fees && typeof data.fees === "object" ? data.fees : {};
    const listFees =
      data.list_fees && typeof data.list_fees === "object" ? data.list_fees : {};

    return {
      feePaise:
        Number.isFinite(data.fee_paise) && data.fee_paise >= 100
          ? Math.round(data.fee_paise)
          : DEFAULT_FEE_PAISE,
      fees,
      listFees,
      currency: data.currency || CURRENCY,
      keyId: data.key_id,
      configured: Boolean(data.configured),
    };
  } catch {
    return null;
  }
}

/** Shared per page load so the fee card and the form make one request. */
export function fetchPaymentConfig(): Promise<PaymentConfig | null> {
  if (!configPromise) configPromise = loadConfig();
  return configPromise;
}

export type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayFailure = {
  error?: { description?: string; reason?: string };
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  prefill: { name: string; email: string; contact: string };
  notes: Record<string, string>;
  theme: { color: string };
  handler: (response: RazorpaySuccess) => void;
  modal: { ondismiss: () => void; escape?: boolean; backdropclose?: boolean };
};

type RazorpayInstance = {
  open: () => void;
  on: (event: "payment.failed", callback: (response: RazorpayFailure) => void) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

let checkoutScript: Promise<boolean> | null = null;

export function loadRazorpayCheckout(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (checkoutScript) return checkoutScript;

  checkoutScript = new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-razorpay-checkout]",
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)), {
        once: true,
      });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpayCheckout = "true";
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  return checkoutScript;
}

export type CheckoutResult =
  | { status: "paid"; payment: RazorpaySuccess }
  | { status: "cancelled" }
  | { status: "failed"; message: string };

export async function openCheckout(options: {
  keyId: string;
  orderId: string;
  amount: number;
  currency: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  roleTitle: string;
  roleSlug: string;
}): Promise<CheckoutResult> {
  const loaded = await loadRazorpayCheckout();
  if (!loaded || !window.Razorpay) {
    return {
      status: "failed",
      message:
        "We could not open the payment window. Check your connection and try again.",
    };
  }

  return new Promise<CheckoutResult>((resolve) => {
    let settled = false;
    const settle = (result: CheckoutResult) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    try {
      const checkout = new window.Razorpay!({
        key: options.keyId,
        amount: options.amount,
        currency: options.currency,
        order_id: options.orderId,
        name: "SAMONA",
        description: `${options.roleTitle} — application fee`,
        prefill: {
          name: options.applicantName,
          email: options.applicantEmail,
          contact: options.applicantPhone,
        },
        notes: { position: options.roleSlug },
        theme: { color: "#054DFF" },
        handler: (payment) => settle({ status: "paid", payment }),
        modal: {
          escape: false,
          backdropclose: false,
          ondismiss: () => settle({ status: "cancelled" }),
        },
      });

      checkout.on("payment.failed", (response) =>
        settle({
          status: "failed",
          message:
            response?.error?.description ||
            "The payment did not go through. No application was submitted.",
        }),
      );

      checkout.open();
    } catch {
      settle({
        status: "failed",
        message:
          "We could not open the payment window. Check your connection and try again.",
      });
    }
  });
}

export type OrderResponse = {
  order_id: string;
  amount: number;
  currency: string;
  key_id: string;
};

export type PendingApplication = {
  application_id: string;
  checkout_token: string;
  reference: string;
};

/**
 * Saves the application as `pending` (with its uploaded resume path) before
 * any money moves, so a captured payment can always be reconciled.
 */
export async function createPendingApplication(input: {
  resumePath: string;
  resumeFilename: string;
  application: {
    fullName: string;
    email: string;
    phone: string;
    position: string;
    college: string;
    currentYear: string;
    skills: string;
    linkedin: string;
    portfolio: string;
    coverLetter: string;
  };
}): Promise<PendingApplication> {
  return callFunction<PendingApplication>("create-application", {
    resume_path: input.resumePath,
    resume_filename: input.resumeFilename,
    application: input.application,
  });
}

export async function createOrder(input: {
  applicationId: string;
  checkoutToken: string;
  email: string;
  position: string;
}): Promise<OrderResponse> {
  return callFunction<OrderResponse>("create-order", {
    application_id: input.applicationId,
    checkout_token: input.checkoutToken,
    email: input.email,
    position: input.position,
  });
}

export { FunctionError };
