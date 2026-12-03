import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { privacySections } from "@/content/legal/privacy";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SAMONA Careers collects, uses, stores, and protects applicant information, resumes, and payment records.",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
  openGraph: {
    title: "Privacy Policy — SAMONA Careers",
    description:
      "How SAMONA Careers handles applicant information, resumes, and payment records.",
    url: `${SITE_URL}/privacy-policy/`,
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lede="This policy explains what personal information SAMONA collects when you browse the careers site or apply for an internship, how we use and share it, and the choices and rights you have."
      sections={privacySections}
      related={[
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Refund Policy", href: "/refund-policy" },
      ]}
    />
  );
}
