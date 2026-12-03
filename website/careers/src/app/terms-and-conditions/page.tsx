import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { termsSections } from "@/content/legal/terms";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you use the SAMONA Careers site, submit an internship application, or pay an application fee.",
  alternates: { canonical: `${SITE_URL}/terms-and-conditions/` },
  openGraph: {
    title: "Terms & Conditions — SAMONA Careers",
    description:
      "Terms for using the SAMONA Careers site and submitting internship applications.",
    url: `${SITE_URL}/terms-and-conditions/`,
  },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lede="These terms govern your use of the SAMONA Careers site, our internship listings, applications, and application payments."
      sections={termsSections}
      related={[
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Refund Policy", href: "/refund-policy" },
      ]}
    />
  );
}
