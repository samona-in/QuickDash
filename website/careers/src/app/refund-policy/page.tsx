import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { refundSections } from "@/content/legal/refund";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "When the SAMONA Careers application fee can be refunded, how to request a refund, and how long refunds take.",
  alternates: { canonical: `${SITE_URL}/refund-policy/` },
  openGraph: {
    title: "Refund Policy — SAMONA Careers",
    description:
      "Refund rules and the process for SAMONA Careers application fees.",
    url: `${SITE_URL}/refund-policy/`,
  },
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      lede="This policy explains when the SAMONA Careers application fee is refundable, when it is not, and how to ask us to review a payment."
      sections={refundSections}
      related={[
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Privacy Policy", href: "/privacy-policy" },
      ]}
    />
  );
}
