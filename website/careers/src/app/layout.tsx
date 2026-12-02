import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Public_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

import { META, OG_IMAGE, SITE_URL } from "@/lib/site";

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const body = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const label = JetBrains_Mono({
  variable: "--font-label",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: META.name,
  title: {
    default: META.title,
    template: "%s — SAMONA Careers",
  },
  description: META.description,
  keywords: [
    "SAMONA careers",
    "SAMONA internships",
    "internship Vijayawada",
    "design internship",
    "developer internship",
    "marketing internship",
    "business development internship",
    "startup internships India",
    "careers at SAMONA",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: META.name,
    locale: "en_IN",
    title: META.title,
    description: META.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: META.title,
    description: META.description,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/icon.png", sizes: "512x512" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#054dff",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SAMONA",
  url: META.companyUrl,
  logo: `${SITE_URL}/images/logo2.jpg`,
  email: META.email,
  telephone: META.phone,
  description:
    "SAMONA connects customers with trusted professionals for home and office services.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vijayawada",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body
        className={`${display.variable} ${body.variable} ${label.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only rounded-full bg-[var(--c-ink)] px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // Static, trusted object — no user input is interpolated here.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
