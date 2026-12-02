import type { Metadata } from "next";

import { CareersNavbar } from "@/components/navbar";
import { CareersHero } from "@/components/hero";
import { WhySamona } from "@/components/why-samona";
import { OpenPositions } from "@/components/open-positions";
import { LifeAtSamona } from "@/components/life";
import { MissionSection } from "@/components/mission";
import { ApplicationProcess } from "@/components/process";
import { CareersFinalCta } from "@/components/final-cta";
import { CareersFooter } from "@/components/footer";
import { META, OG_IMAGE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers at SAMONA — Build Your Career. Build What's Next.",
  description: META.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: META.name,
    locale: "en_IN",
    url: SITE_URL,
    title: "Careers at SAMONA — Build Your Career. Build What's Next.",
    description: META.description,
    images: [OG_IMAGE],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: META.name,
  url: SITE_URL,
  description: META.description,
  publisher: {
    "@type": "Organization",
    name: "SAMONA",
    url: META.companyUrl,
  },
};

export default function HomePage() {
  return (
    <>
      <CareersNavbar />
      <main id="main">
        <CareersHero />
        <WhySamona />
        <OpenPositions />
        <LifeAtSamona />
        <MissionSection />
        <ApplicationProcess />
        <CareersFinalCta />
      </main>
      <CareersFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
    </>
  );
}
