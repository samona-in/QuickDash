import { ArrowRight } from "lucide-react";

import { META } from "@/lib/site";
import { ButtonLink, Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export function CareersFinalCta() {
  return (
    <section className="border-t border-[var(--c-line)] bg-[var(--c-panel)]">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--c-blue)]">
              Start here
            </p>
            <h2 className="mt-4 max-w-2xl text-balance font-display text-[2.2rem] font-extrabold leading-[1.03] tracking-[-0.05em] text-[var(--c-ink)] sm:text-[3rem] lg:text-[3.7rem]">
              Your Next Opportunity
              <br />
              Starts Here.
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[var(--c-muted)]">
              Have the passion to learn, build, and make a difference? We&apos;d
              love to hear from you.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border-l-2 border-[var(--c-blue)] pl-6 lg:mb-2">
              <p className="text-[14px] leading-relaxed text-[var(--c-muted)]">
                One application is all it takes. Pick a role, tell us what you
                want to build, and share your best work.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="/apply" arrow>
                  Apply now
                </ButtonLink>
                <a
                  href={`mailto:${META.email}?subject=Careers%20at%20SAMONA`}
                  className="group inline-flex items-center gap-2 px-2 py-2 text-[13px] font-semibold text-[var(--c-ink)] transition-colors hover:text-[var(--c-blue)]"
                >
                  Talk to us
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
