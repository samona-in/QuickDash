"use client";

import { useEffect, useState } from "react";
import { CreditCard } from "lucide-react";

import { getJob } from "@/content/jobs";
import { FeePrice } from "@/components/fee-price";
import { DEFAULT_FEE_PAISE, fetchPaymentConfig } from "@/lib/payment";
import { isBackendConfigured } from "@/lib/supabase";

export function ApplicationFeeNotice() {
  const [fees, setFees] = useState<Record<string, number>>({});
  const [listFees, setListFees] = useState<Record<string, number>>({});
  const [position, setPosition] = useState<string>("");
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
      setFees(config.fees ?? {});
      setListFees(config.listFees ?? {});
      if (!config.configured) setUnavailable(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onChange = (event: Event) => {
      const slug = (event as CustomEvent<string>).detail ?? "";
      setPosition(slug);
    };
    window.addEventListener("careers:position-change", onChange as EventListener);
    return () => window.removeEventListener("careers:position-change", onChange as EventListener);
  }, []);

  const feePaise =
    (position ? fees[position] : undefined) ??
    (position ? getJob(position)?.applicationFeePaise : undefined) ??
    DEFAULT_FEE_PAISE;

  const listFeePaise =
    (position ? listFees[position] : undefined) ??
    (position ? getJob(position)?.listFeePaise : undefined);

  return (
    <div className="mt-8 border border-[var(--c-line)] bg-[var(--c-panel)] p-5">
      <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
        Application fee
      </p>
      <FeePrice
        amountPaise={feePaise}
        listPaise={listFeePaise}
        className="mt-2"
        amountClassName="font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-[var(--c-ink)]"
        listClassName="text-[1.05rem]"
      />
      <p className="mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed text-[var(--c-muted)]">
        <CreditCard className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        {unavailable
          ? "Online payment is temporarily unavailable. Email us and we will help you apply."
          : position
            ? "Fee shown for the selected role. Paid securely via Razorpay at submission; your application is confirmed only after the payment is verified."
            : "Select a role to see its fee. Paid securely via Razorpay at submission; your application is confirmed only after the payment is verified."}
      </p>
    </div>
  );
}
