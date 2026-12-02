/**
 * Public address of this standalone careers site. Change it here (or via
 * NEXT_PUBLIC_SITE_URL) and every canonical URL, Open Graph tag, sitemap
 * entry and structured-data URL follows.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://careers.samona.in"
).replace(/\/$/, "");

export const META = {
  name: "SAMONA Careers",
  title: "Careers at SAMONA — Build Your Career. Build What's Next.",
  description:
    "Explore internships at SAMONA across design, engineering, marketing, business and operations. Do real work on products used by real customers.",
  email: "samona.official9@gmail.com",
  phone: "+91 8143 92 9696",
  phoneHref: "tel:+918143929696",
  companyUrl: "https://samona.in",
  address: "Vijayawada, Andhra Pradesh, India",
} as const;

export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: "SAMONA Careers — Build Your Career. Build What's Next.",
} as const;

export function siteUrl(path = ""): string {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function jobPath(slug: string): string {
  return `/${slug}`;
}

export function jobApplyPath(slug: string): string {
  return `/apply?role=${encodeURIComponent(slug)}`;
}
