import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";

import { jobs } from "@/content/jobs";
import { ButtonLink, Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function CareersHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-16 hidden size-[420px] rounded-full border border-[var(--c-line)] lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-32 hidden size-[260px] rounded-full border border-[var(--c-line)] lg:block"
      />

      <Container className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--c-line)] py-3 font-mono text-[10px] font-medium uppercase tracking-[0.17em] text-[var(--c-muted)]">
          <span>SAMONA / Careers 2026</span>
          <span className="hidden sm:inline">
            Design · Engineering · Growth
          </span>
          <span>Vijayawada, India</span>
        </div>

        <div className="grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--c-line)] bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[var(--c-ink)]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--c-blue)] opacity-30" />
                  <span className="relative inline-flex size-2 rounded-full bg-[var(--c-blue)]" />
                </span>
                Now hiring {jobs.length} interns
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 text-balance font-display text-[2.75rem] font-extrabold leading-[0.99] tracking-[-0.055em] text-[var(--c-ink)] sm:text-[4rem] lg:text-[4.65rem]">
                Build Your Career.
                <br />
                Build <span className="text-[var(--c-blue)]">What&apos;s Next.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-lg text-[16px] leading-[1.7] text-[var(--c-muted)] sm:text-[17px]">
                At SAMONA, we&apos;re building smarter ways to get everyday
                things done. Join a team that believes in innovation, ownership,
                and making a real-world impact.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/#positions" arrow>
                  Explore Open Positions
                </ButtonLink>
                <ButtonLink href="/#life" variant="secondary">
                  Discover Life at SAMONA
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex items-center gap-3 border-t border-[var(--c-line)] pt-5">
                <Sparkles className="size-4 text-[var(--c-blue)]" aria-hidden />
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                  Learn. Build. Grow. Make an Impact.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} y={30} className="relative">
            <div
              aria-hidden
              className="absolute -right-3 -top-3 hidden h-[88%] w-[74%] bg-[var(--c-blue)] sm:block"
            />
            <div className="relative ml-auto w-[92%] max-w-[470px] sm:w-[88%]">
              <div className="relative aspect-[4/5] overflow-hidden border border-[var(--c-line)] bg-[var(--c-panel)]">
                <Image
                  src="/careers/team-portrait.jpg"
                  alt="Inside SAMONA — the team at work"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 470px"
                  className="c-photo object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                  <div>
                    <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/80">
                      Inside SAMONA
                    </p>
                    <p className="mt-1.5 max-w-[230px] font-display text-[17px] font-semibold leading-snug tracking-[-0.02em]">
                      Small teams. Real products. Work that reaches real homes.
                    </p>
                  </div>
                  <ArrowDownRight className="size-5 shrink-0" aria-hidden />
                </div>
              </div>

              <div className="absolute -left-5 top-7 border border-[var(--c-line)] bg-white p-4 shadow-[0_24px_60px_-38px_rgba(20,20,20,0.55)] sm:-left-10 sm:p-5">
                <p className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.05em] text-[var(--c-ink)]">
                  09
                </p>
                <p className="mt-1.5 max-w-[92px] text-[11px] font-medium leading-tight text-[var(--c-muted)]">
                  internships across four teams
                </p>
              </div>

              <div className="absolute -bottom-5 left-5 right-12 flex items-center justify-between gap-4 bg-[var(--c-blue)] px-4 py-3 text-white sm:left-10">
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-white/85">
                  Product / Design / Growth
                </p>
                <Link
                  href="/#positions"
                  aria-label="View open positions"
                  className="group grid size-8 shrink-0 place-items-center rounded-full bg-white text-[var(--c-blue)] transition-transform hover:scale-105"
                >
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
