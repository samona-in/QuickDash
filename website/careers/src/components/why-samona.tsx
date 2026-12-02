import {
  Compass,
  Lightbulb,
  Rocket,
  TrendingUp,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const benefits = [
  {
    title: "Real-World Experience",
    copy: "Contribute to products that customers actually use — not sandbox exercises or work that gets filed away.",
    icon: Rocket,
  },
  {
    title: "Learn from the Team",
    copy: "Work closely with designers, engineers, and operators who share how they think, not just what they need.",
    icon: Users,
  },
  {
    title: "Ownership & Responsibility",
    copy: "Take a problem, shape the approach, and see it through. You will be trusted with work that matters.",
    icon: Compass,
  },
  {
    title: "Career Growth",
    copy: "Build technical depth and professional judgement that stay with you long after the internship ends.",
    icon: TrendingUp,
  },
  {
    title: "Innovation",
    copy: "Bring ideas early. Prototype, test, and help shape how SAMONA works as the company grows.",
    icon: Lightbulb,
  },
];

export function WhySamona() {
  return (
    <section className="border-y border-[var(--c-line)] bg-[var(--c-panel)]">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why SAMONA"
              title={
                <>
                  More Than Just
                  <br />
                  an Internship.
                </>
              }
              lede="You will do real work with real stakes — and have people around you who care about how you grow."
            />
            <Reveal delay={0.1}>
              <div className="mt-10 max-w-xs border-l-2 border-[var(--c-blue)] pl-5">
                <p className="font-display text-[1.02rem] font-semibold leading-relaxed tracking-[-0.01em] text-[var(--c-ink)]">
                  The work is real. So is the responsibility.
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--c-muted)]">
                  Internships are structured around learning, but the outcomes
                  are part of the product.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-[var(--c-line)]">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Reveal key={benefit.title} delay={index * 0.04}>
                  <div className="group grid gap-4 border-b border-[var(--c-line)] py-7 transition-colors sm:grid-cols-[44px_1fr] sm:gap-6 sm:px-5 sm:hover:bg-white">
                    <div className="flex items-center justify-between sm:block">
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-[var(--c-muted)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0 grid size-9 place-items-center rounded-full border border-[var(--c-line)] bg-white text-[var(--c-blue)] transition-colors group-hover:border-[var(--c-blue)] sm:mt-4">
                        <Icon
                          className="size-[17px]"
                          strokeWidth={1.7}
                          aria-hidden
                        />
                      </span>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-[0.78fr_1.22fr] sm:items-start sm:gap-8">
                      <h3 className="font-display text-[19px] font-bold leading-tight tracking-[-0.025em] text-[var(--c-ink)]">
                        {benefit.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[var(--c-muted)]">
                        {benefit.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
