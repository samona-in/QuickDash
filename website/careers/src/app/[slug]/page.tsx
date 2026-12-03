import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  Check,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";

import { categoryLabel, getJob, jobs } from "@/content/jobs";
import { FeePrice } from "@/components/fee-price";
import { META, OG_IMAGE, SITE_URL, jobApplyPath, jobPath, siteUrl } from "@/lib/site";
import { CareersNavbar } from "@/components/navbar";
import { CareersFooter } from "@/components/footer";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/reveal";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Position not found" };

  const title = job.title;
  const description = `${job.shortDescription} ${job.type} · ${job.workMode} · ${job.location}. Apply through SAMONA Careers.`;
  const path = `${jobPath(job.slug)}/`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: siteUrl(path),
      title: `${title} — SAMONA Careers`,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — SAMONA Careers`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

function ListSection({
  title,
  items,
  numbered = false,
}: {
  title: string;
  items: string[];
  numbered?: boolean;
}) {
  return (
    <section className="border-t border-[var(--c-line)] py-8 first:border-t-0 first:pt-0">
      <h2 className="font-display text-[19px] font-bold tracking-[-0.025em] text-[var(--c-ink)]">
        {title}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-[var(--c-muted)]">
            {numbered ? (
              <span className="mt-0.5 shrink-0 font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--c-blue)]">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : (
              <Check
                className="mt-0.5 size-4 shrink-0 text-[var(--c-blue)]"
                strokeWidth={2.2}
                aria-hidden
              />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function JobPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const applyHref = jobApplyPath(job.slug);
  const posted = new Date(`${job.postedAt}T00:00:00`).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "long", year: "numeric" },
  );

  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [
      `<p>${job.summary}</p>`,
      "<h3>What you'll do</h3>",
      `<ul>${job.responsibilities.map((item) => `<li>${item}</li>`).join("")}</ul>`,
      "<h3>What we're looking for</h3>",
      `<ul>${job.skills.map((item) => `<li>${item}</li>`).join("")}</ul>`,
      "<h3>Nice to have</h3>",
      `<ul>${job.preferred.map((item) => `<li>${item}</li>`).join("")}</ul>`,
      "<h3>What you'll learn</h3>",
      `<ul>${job.learn.map((item) => `<li>${item}</li>`).join("")}</ul>`,
    ].join(""),
    identifier: {
      "@type": "PropertyValue",
      name: "SAMONA",
      value: job.slug,
    },
    datePosted: job.postedAt,
    validThrough: `${job.validThrough}T23:59:59+05:30`,
    employmentType: "INTERN",
    hiringOrganization: {
      "@type": "Organization",
      name: "SAMONA",
      sameAs: META.companyUrl,
      logo: `${SITE_URL}/images/logo2.jpg`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vijayawada",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
    },
    jobLocationType:
      job.workMode.toLowerCase() === "remote" ? "TELECOMMUTE" : undefined,
    applicantLocationRequirements: {
      "@type": "Country",
      name: "India",
    },
    industry: "Information Technology and Services",
    occupationalCategory: job.department,
    skills: job.skills.join(", "),
    url: siteUrl(`${jobPath(job.slug)}/`),
  };

  return (
    <>
      <CareersNavbar />
      <main id="main">
        <section className="border-b border-[var(--c-line)]">
          <Container className="py-8 sm:py-10">
            <Link
              href="/#positions"
              className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[var(--c-muted)] transition-colors hover:text-[var(--c-ink)]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              All open positions
            </Link>

            <div className="mt-7 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <div>
                <Eyebrow>
                  {job.department} · {categoryLabel(job.category)}
                </Eyebrow>
                <h1 className="mt-3 max-w-2xl text-balance font-display text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.05em] text-[var(--c-ink)] sm:text-[3.1rem]">
                  {job.title}
                </h1>
                <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--c-muted)]">
                  {job.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-4 border-t border-[var(--c-line)] pt-5 lg:border-0 lg:pt-0">
                <div>
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                    Type
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--c-ink)]">
                    <Briefcase className="size-3.5 text-[var(--c-blue)]" aria-hidden />
                    {job.type}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                    Location
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--c-ink)]">
                    <MapPin className="size-3.5 text-[var(--c-blue)]" aria-hidden />
                    {job.location}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                    Work mode
                  </p>
                  <p className="mt-1.5 text-[13px] font-medium text-[var(--c-ink)]">
                    {job.workMode}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_310px] lg:gap-16">
            <div className="min-w-0">
              <Reveal>
                <p className="text-[15.5px] leading-[1.8] text-[var(--c-ink)]">
                  {job.summary}
                </p>
              </Reveal>

              <div className="mt-10">
                <ListSection
                  title="What you'll do"
                  items={job.responsibilities}
                  numbered
                />
                <ListSection title="What we're looking for" items={job.skills} />
                <ListSection title="Nice to have" items={job.preferred} />
                <ListSection title="What you'll learn" items={job.learn} />
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="border border-[var(--c-line)] bg-[var(--c-panel)] p-6">
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-blue)]">
                  Apply for this role
                </p>
                <h2 className="mt-3 font-display text-[1.35rem] font-bold leading-snug tracking-[-0.03em] text-[var(--c-ink)]">
                  One application is all it takes.
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--c-muted)]">
                  Tell us what you want to build and share your best work. Every
                  complete application is read by a person.
                </p>
                <ButtonLink href={applyHref} className="mt-5 w-full" arrow>
                  Apply now
                </ButtonLink>

                <dl className="mt-6 space-y-3 border-t border-[var(--c-line)] pt-5 text-[12.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-1.5 text-[var(--c-muted)]">
                      <CalendarDays className="size-3.5" aria-hidden />
                      Posted
                    </dt>
                    <dd className="font-medium text-[var(--c-ink)]">{posted}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="inline-flex items-center gap-1.5 text-[var(--c-muted)]">
                      <GraduationCap className="size-3.5" aria-hidden />
                      Level
                    </dt>
                    <dd className="font-medium text-[var(--c-ink)]">
                      Students & graduates
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-[var(--c-muted)]">Application fee</dt>
                    <dd className="font-medium text-[var(--c-ink)]">
                      <FeePrice
                        amountPaise={job.applicationFeePaise}
                        listPaise={job.listFeePaise}
                        listClassName="text-[11px]"
                      />
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 border border-[var(--c-line)] p-6">
                <Sparkles className="size-4 text-[var(--c-blue)]" aria-hidden />
                <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--c-muted)]">
                  Not sure this is the right fit? Email{" "}
                  <a
                    href={`mailto:${META.email}?subject=Careers%20at%20SAMONA`}
                    className="font-medium text-[var(--c-ink)] underline decoration-[var(--c-line)] underline-offset-4 hover:text-[var(--c-blue)]"
                  >
                    {META.email}
                  </a>{" "}
                  and tell us what you want to work on.
                </p>
              </div>
            </aside>
          </div>
        </Container>

        <section className="border-t border-[var(--c-line)] bg-[var(--c-panel)]">
          <Container className="py-14 sm:py-16">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                  Ready when you are
                </p>
                <h2 className="mt-2 font-display text-[1.9rem] font-extrabold leading-tight tracking-[-0.04em] text-[var(--c-ink)] sm:text-[2.3rem]">
                  Build what&apos;s next with us.
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={applyHref} arrow>
                  Apply for {job.title.replace(" Intern", "")}
                </ButtonLink>
                <Link
                  href="/#positions"
                  className="group inline-flex items-center justify-center gap-2 px-2 py-2 text-[13px] font-semibold text-[var(--c-ink)] transition-colors hover:text-[var(--c-blue)]"
                >
                  See other roles
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <CareersFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
      />
    </>
  );
}
