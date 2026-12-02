"use client";

import { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";

import { DEFAULT_FEE_PAISE, fetchPaymentConfig, formatINR } from "@/lib/payment";
import { isBackendConfigured } from "@/lib/supabase";

/**
 * Shows the application fee before the form is filled. The amount comes from
 * the `payment-config` Edge Function, so raising or lowering it is a server-side
 * change — no rebuild required. The fallback covers the first paint.
 */
export function ApplicationFeeNotice() {
  const [feePaise, setFeePaise] = useState(DEFAULT_FEE_PAISE);
  const [unavailable, setUnavailable] = useState(() => !isBackendConfigured());

  useEffect(() => {
    if (!isBackendConfigured()) return;
    let active = true;
    fetchPaymentConfig().then((config) => {
      if (!active) return;
      if (!config) {
        setUnavailable(true);
        return;
      }
      setFeePaise(config.feePaise);
      if (!config.configured) setUnavailable(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mt-8 border border-[var(--c-line)] bg-[var(--c-panel)] p-5">
      <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
        Application fee
      </p>
      <p className="mt-2 font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-[var(--c-ink)]">
        {formatINR(feePaise)}
      </p>
      <p className="mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed text-[var(--c-muted)]">
        <CreditCard className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        {unavailable
          ? "Online payment is temporarily unavailable. Email us and we will help you apply."
          : "Paid securely via Razorpay at submission. Your application is created only after the payment is confirmed."}
      </p>
    </div>
  );
}
