import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { CareersNavbar } from "@/components/navbar";
import { CareersFooter } from "@/components/footer";
import { Container } from "@/components/ui";
import { jobs } from "@/content/jobs";
import { jobPath } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <CareersNavbar />
      <main id="main">
        <Container className="py-24 sm:py-32">
          <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--c-blue)]">
            404 — Page not found
          </p>
          <h1 className="mt-4 max-w-2xl text-balance font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.05em] text-[var(--c-ink)] sm:text-[3.6rem]">
            This page has moved on to other work.
          </h1>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[var(--c-muted)]">
            The page you were looking for does not exist. The open roles are
            still here — start from the careers home page.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--c-blue)] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--c-blue-deep)]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to careers
            </Link>
            <Link
              href="/#positions"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--c-line)] bg-white px-6 text-[14px] font-semibold text-[var(--c-ink)] transition-colors hover:border-[var(--c-ink)]"
            >
              View open positions
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-14 border-t border-[var(--c-line)] pt-6">
            <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
              A few open roles
            </p>
            <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {jobs.slice(0, 4).map((job) => (
                <li key={job.slug} className="border-b border-[var(--c-line)]">
                  <Link
                    href={jobPath(job.slug)}
                    className="group flex items-center justify-between gap-4 py-3.5 text-[14px] font-medium text-[var(--c-ink)] transition-colors hover:text-[var(--c-blue)]"
                  >
                    {job.title}
                    <ArrowUpRight
                      className="size-4 shrink-0 text-[var(--c-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </main>
      <CareersFooter />
    </>
  );
}
