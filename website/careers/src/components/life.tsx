import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const culture = [
  {
    title: "A startup environment",
    copy: "Small teams, short feedback loops, and direct access to the people making decisions.",
  },
  {
    title: "Learning by building",
    copy: "The fastest way to understand the product is to help ship a piece of it.",
  },
  {
    title: "Collaboration by default",
    copy: "Design, engineering, and operations sit close enough to solve problems together.",
  },
  {
    title: "Freedom to share ideas",
    copy: "Good ideas are judged on their merit, not on how long you have been here.",
  },
  {
    title: "A culture of ownership",
    copy: "You will be trusted with responsibility — and supported while you carry it.",
  },
];

export function LifeAtSamona() {
  return (
    <section id="life" className="scroll-mt-24 border-y border-[var(--c-line)]">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Life at SAMONA"
              title={
                <>
                  Grow
                  <br />
                  With Us.
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-[16px] leading-relaxed text-[var(--c-muted)] sm:text-[17px] lg:pb-2">
              SAMONA is a startup, which means the work sits close to the
              customer and decisions happen quickly. You will learn by building
              — not by watching from the sidelines.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <Reveal y={28} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden border border-[var(--c-line)]">
              <Image
                src="/careers/team-collaboration.jpg"
                alt="The SAMONA team at work in the office"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="c-photo object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-[1.1fr_0.9fr] gap-4">
              <div className="relative aspect-[5/3] overflow-hidden border border-[var(--c-line)]">
                <Image
                  src="/careers/team-meeting.jpg"
                  alt="A working session at SAMONA"
                  fill
                  sizes="(max-width: 1024px) 55vw, 330px"
                  className="c-photo object-cover"
                />
              </div>
              <div className="flex flex-col justify-between border-t border-[var(--c-ink)] pt-3">
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                  How we work
                </p>
                <p className="font-display text-[15px] font-semibold leading-snug tracking-[-0.015em] text-[var(--c-ink)]">
                  Direct feedback. Real problems. People who want you to get
                  better.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-8 right-5 hidden max-w-[240px] bg-[var(--c-blue)] p-5 text-white shadow-[0_30px_60px_-38px_rgba(5,77,255,0.85)] sm:block">
              <p className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/85">
                Inside the work
              </p>
              <p className="mt-2 font-display text-[17px] font-semibold leading-snug tracking-[-0.02em]">
                You will see your work in the hands of real customers.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-[var(--c-line)] lg:mt-2">
            {culture.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="grid grid-cols-[34px_1fr] gap-4 border-b border-[var(--c-line)] py-5 sm:grid-cols-[44px_1fr] sm:py-6">
                  <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--c-muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-bold leading-tight tracking-[-0.02em] text-[var(--c-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--c-muted)]">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
