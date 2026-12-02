import type { Metadata } from "next";
import { AlertCircle, ArrowLeft, Check, Clock3, FileText, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { ApplyForm } from "@/components/apply-form";
import { ApplicationFeeNotice } from "@/components/application-fee";
import { CareersNavbar } from "@/components/navbar";
import { CareersFooter } from "@/components/footer";
import { Container, Eyebrow } from "@/components/ui";
import { META } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply for an internship",
  description:
    "Apply to SAMONA internships. Share your details, skills, resume and why you want to join — one application, read by a person.",
  alternates: { canonical: "/apply/" },
  robots: { index: false, follow: true },
};

const checklist = [
  "Your resume as a PDF (5 MB max).",
  "Links to your portfolio, GitHub or LinkedIn — if you have them.",
  "A short answer on what you want to learn and why this role.",
];

const facts = [
  {
    icon: Clock3,
    label: "Time to review",
    value: "We read every complete application and reply when there is a fit.",
  },
  {
    icon: FileText,
    label: "One application",
    value: "Apply to the role that fits you best. No need to submit twice.",
  },
  {
    icon: ShieldCheck,
    label: "Your data",
    value: "Your details are used only to review this application.",
  },
];

export default function ApplyPage() {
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
              Back to open positions
            </Link>
          </Container>
        </section>

        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow tone="blue">Apply</Eyebrow>
              <h1 className="mt-3 max-w-md text-balance font-display text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.05em] text-[var(--c-ink)] sm:text-[3rem]">
                Let&apos;s build something worth using.
              </h1>
              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[var(--c-muted)]">
                Tell us who you are, what you have made, and what you want to
                learn next. This form takes about ten minutes.
              </p>

              <div className="mt-8 border-t border-[var(--c-line)] pt-6">
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                  Before you start
                </p>
                <ul className="mt-4 space-y-3">
                  {checklist.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-[var(--c-ink)]">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[var(--c-blue)]"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <ApplicationFeeNotice />

              <ul className="mt-8 space-y-4 border-t border-[var(--c-line)] pt-6">
                {facts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <li key={fact.label} className="flex gap-3">
                      <Icon
                        className="mt-0.5 size-4 shrink-0 text-[var(--c-muted)]"
                        aria-hidden
                      />
                      <div>
                        <p className="text-[12.5px] font-semibold text-[var(--c-ink)]">
                          {fact.label}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--c-muted)]">
                          {fact.value}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-8 text-[12px] leading-relaxed text-[var(--c-muted)]">
                Prefer email? Send your resume to{" "}
                <a
                  href={`mailto:${META.email}?subject=Internship%20application%20—%20SAMONA`}
                  className="font-medium text-[var(--c-ink)] underline decoration-[var(--c-line)] underline-offset-4 transition-colors hover:text-[var(--c-blue)]"
                >
                  {META.email}
                </a>
                .
              </p>
            </div>

            <div className="min-w-0">
              <noscript>
                <div className="mb-4 flex items-start gap-3 border border-[#f0e2c8] bg-[#fffaf0] p-4">
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0 text-[#8a6000]"
                    aria-hidden
                  />
                  <p className="text-[12.5px] leading-relaxed text-[#6b4d00]">
                    The application form needs JavaScript to attach your resume.
                    Please enable it, or email your resume and details to{" "}
                    <a
                      href={`mailto:${META.email}?subject=Internship%20application%20—%20SAMONA`}
                      className="font-semibold underline underline-offset-2"
                    >
                      {META.email}
                    </a>
                    .
                  </p>
                </div>
              </noscript>
              <ApplyForm />
            </div>
          </div>
        </Container>
      </main>
      <CareersFooter />
    </>
  );
}
