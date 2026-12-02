"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, SearchX } from "lucide-react";

import {
  categoryLabel,
  jobFilters,
  jobs,
  type Job,
  type JobCategory,
} from "@/content/jobs";
import { META, jobPath } from "@/lib/site";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";

type FilterId = "all" | JobCategory;

function JobRow({ job }: { job: Job }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-[var(--c-line)]"
    >
      <Link
        href={jobPath(job.slug)}
        className="group relative grid gap-4 py-6 transition-colors hover:bg-[var(--c-panel)] sm:px-4 lg:grid-cols-[1.45fr_0.9fr_0.55fr_auto] lg:items-center lg:gap-8 lg:py-7"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
            <span
              className={`size-1.5 rounded-full ${
                job.category === "design"
                  ? "bg-[#8b5cf6]"
                  : job.category === "technology"
                    ? "bg-[var(--c-blue)]"
                    : job.category === "marketing"
                      ? "bg-[#d97706]"
                      : "bg-[#0f8a5f]"
              }`}
              aria-hidden
            />
            {job.department}
            <span className="text-[var(--c-line)]">/</span>
            {categoryLabel(job.category)}
          </div>
          <h3 className="mt-2 font-display text-[20px] font-bold leading-tight tracking-[-0.03em] text-[var(--c-ink)] transition-colors group-hover:text-[var(--c-blue)] sm:text-[22px]">
            {job.title}
          </h3>
          <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-[var(--c-muted)]">
            {job.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-[12.5px] text-[var(--c-muted)] lg:block lg:space-y-1.5">
          <p className="font-medium text-[var(--c-ink)]">{job.type}</p>
          <p>{job.workMode}</p>
          <p>{job.location}</p>
        </div>

        <div className="hidden lg:block">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--c-muted)]">
            Posted
          </p>
          <p className="mt-1 text-[12.5px] text-[var(--c-ink)]">
            {new Date(`${job.postedAt}T00:00:00`).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
        </div>

        <span className="hidden size-10 items-center justify-center rounded-full border border-[var(--c-line)] bg-white text-[var(--c-ink)] transition-all duration-200 group-hover:border-[var(--c-blue)] group-hover:bg-[var(--c-blue)] group-hover:text-white lg:flex">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>

        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--c-blue)] lg:hidden">
          View role
          <ArrowUpRight className="size-3.5" aria-hidden />
        </span>
      </Link>
    </motion.li>
  );
}

export function OpenPositions() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const filtered = useMemo(
    () =>
      activeFilter === "all"
        ? jobs
        : jobs.filter((job) => job.category === activeFilter),
    [activeFilter],
  );

  return (
    <section id="positions" className="scroll-mt-24">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--c-blue)]">
              Open Positions
            </p>
            <h2 className="mt-4 max-w-2xl text-balance font-display text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-[var(--c-ink)] sm:text-[2.8rem] lg:text-[3.4rem]">
              Find your place in the build.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[var(--c-muted)]">
              Nine internships across design, engineering, marketing, and
              operations. Every role works on something real.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-end gap-3 text-[var(--c-ink)]">
              <span className="font-display text-[3.25rem] font-extrabold leading-none tracking-[-0.06em] text-[var(--c-blue)]">
                {String(jobs.length).padStart(2, "0")}
              </span>
              <span className="mb-1 max-w-[80px] text-[11.5px] leading-tight text-[var(--c-muted)]">
                open internships
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div
            className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter positions by team"
          >
            {jobFilters.map((filter) => {
              const active = activeFilter === filter.id;
              const count =
                filter.id === "all"
                  ? jobs.length
                  : jobs.filter((job) => job.category === filter.id).length;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[12.5px] font-medium transition-colors ${
                    active
                      ? "border-[var(--c-ink)] bg-[var(--c-ink)] text-white"
                      : "border-[var(--c-line)] bg-white text-[var(--c-muted)] hover:border-[var(--c-ink)] hover:text-[var(--c-ink)]"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`font-mono text-[9.5px] ${
                      active ? "text-white/60" : "text-[var(--c-muted)]"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 border-t border-[var(--c-line)]">
          <p aria-live="polite" className="sr-only">
            Showing {filtered.length} of {jobs.length} internships
            {activeFilter === "all"
              ? "."
              : ` in ${jobFilters.find((filter) => filter.id === activeFilter)?.label}.`}
          </p>
          <ul>
            <AnimatePresence initial={false} mode="popLayout">
              {filtered.map((job) => (
                <JobRow key={job.slug} job={job} />
              ))}
            </AnimatePresence>
          </ul>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center border-b border-[var(--c-line)] py-16 text-center">
            <SearchX className="size-6 text-[var(--c-muted)]" aria-hidden />
            <p className="mt-3 font-display text-lg font-semibold text-[var(--c-ink)]">
              No roles in this team yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-2 text-[13px] font-medium text-[var(--c-blue)] underline-offset-4 hover:underline"
            >
              View all positions
            </button>
          </div>
        )}

        <Reveal delay={0.06}>
          <div className="mt-8 flex flex-col gap-2 text-[13px] text-[var(--c-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>Don&apos;t see the right role? Tell us what you want to build.</p>
            <a
              href={`mailto:${META.email}?subject=Careers%20at%20SAMONA`}
              className="font-medium text-[var(--c-ink)] underline decoration-[var(--c-line)] underline-offset-4 transition-colors hover:text-[var(--c-blue)] hover:decoration-[var(--c-blue)]"
            >
              {META.email}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
