import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

const pillars = [
  { label: "Home services", value: "Repairs, cleaning, maintenance" },
  {
    label: "Trusted professionals",
    value: "Verified people, real accountability",
  },
  { label: "Transparent experience", value: "Clear pricing and booking" },
  { label: "Built for both sides", value: "Customer and partner apps" },
];

export function MissionSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--c-blue)] text-white"
    >
      <div
        aria-hidden
        className="c-grid pointer-events-none absolute inset-0 opacity-[0.16]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-40 size-[460px] rounded-full border border-white/15"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-24 size-[280px] rounded-full border border-white/15"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow tone="light">Our Mission</Eyebrow>
              <h2 className="mt-4 max-w-xl text-balance font-display text-[2.3rem] font-extrabold leading-[1.02] tracking-[-0.05em] sm:text-[3.2rem] lg:text-[4rem]">
                Making Everyday Services Simpler.
              </h2>
              <p className="mt-6 max-w-xl text-[16px] leading-[1.75] text-white/85 sm:text-[17px]">
                SAMONA is building a platform that connects customers with
                trusted professionals for home and office services. We use
                technology to make everyday services more accessible,
                convenient, and reliable.
              </p>
              <div className="mt-8">
                <ButtonLink href="https://samona.in" external variant="light" arrow>
                  Explore SAMONA
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:pt-2">
            <div className="border-t border-white/25">
              {pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="flex items-start justify-between gap-6 border-b border-white/25 py-5"
                >
                  <div>
                    <p className="font-display text-[16px] font-semibold tracking-[-0.015em] text-white">
                      {pillar.label}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-white/85">
                      {pillar.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0 text-white/45"
                    aria-hidden
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full border border-white/25 bg-white/10">
                <span className="font-display text-[15px] font-extrabold tracking-[-0.05em]">
                  S
                </span>
              </span>
              <div>
                <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/85">
                  The company behind the work
                </p>
                <p className="mt-1 text-[13px] text-white/85">
                  Technology, operations, and service in one team.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
