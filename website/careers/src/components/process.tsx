import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const steps = [
  {
    title: "Explore Opportunities",
    copy: "Find the internship that matches what you want to learn and where you want to grow.",
  },
  {
    title: "Submit Your Application",
    copy: "Tell us about you, your skills, and why SAMONA. Upload your resume and portfolio.",
  },
  {
    title: "Interview / Evaluation",
    copy: "A conversation about your work, your thinking, and the kind of problems you want to solve.",
  },
  {
    title: "Welcome to SAMONA",
    copy: "If we are a fit, we will share the offer and help you settle into your first project.",
  },
];

export function ApplicationProcess() {
  return (
    <section id="process" className="scroll-mt-24">
      <Container className="py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Application Process"
              title={
                <>
                  Four steps.
                  <br />
                  No mystery.
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-sm text-[14px] leading-relaxed text-[var(--c-muted)] lg:pb-2">
              Every complete application is reviewed by a person. We will reach
              out if there is a fit, and we appreciate the time you put into
              applying.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-0 border-t border-[var(--c-ink)] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06}>
              <div className="relative h-full border-b border-[var(--c-line)] py-7 pr-6 sm:px-5 lg:border-b-0 lg:border-r lg:py-8 lg:last:border-r-0">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[2.4rem] font-extrabold leading-none tracking-[-0.06em] text-[var(--c-blue)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--c-muted)]">
                    Step {index + 1} / 4
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[18px] font-bold leading-tight tracking-[-0.025em] text-[var(--c-ink)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--c-muted)]">
                  {step.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
