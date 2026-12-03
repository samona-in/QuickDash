import type { ReactNode } from "react";

import { CareersFooter } from "@/components/footer";
import { CareersNavbar } from "@/components/navbar";
import { Container, Eyebrow } from "@/components/ui";
import { LEGAL, LEGAL_LAST_UPDATED, LEGAL_LAST_UPDATED_LABEL } from "@/lib/site";

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  body: ReactNode;
};

type LegalPageProps = {
  title: string;
  lede: string;
  sections: LegalSection[];
  related: { label: string; href: string }[];
};

export function LegalPage({ title, lede, sections, related }: LegalPageProps) {
  return (
    <>
      <CareersNavbar />
      <main id="main">
        <section className="border-b border-[var(--c-line)] bg-[var(--c-panel)]">
          <Container className="py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl">
              <Eyebrow tone="blue">Legal</Eyebrow>
              <h1 className="mt-4 text-balance font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.05em] text-[var(--c-ink)] sm:text-[3.3rem]">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[var(--c-muted)] sm:text-[17px]">
                {lede}
              </p>
              <p className="mt-6 text-[12.5px] text-[var(--c-muted)]">
                Last updated{" "}
                <time dateTime={LEGAL_LAST_UPDATED} className="font-medium text-[var(--c-ink)]">
                  {LEGAL_LAST_UPDATED_LABEL}
                </time>
              </p>
            </div>
          </Container>
        </section>

        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-14 xl:gap-20">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                  On this page
                </p>
                <nav aria-label={`${title} contents`} className="mt-4">
                  <ol className="space-y-2.5">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex gap-2 text-[12.5px] leading-snug text-[var(--c-muted)] transition-colors hover:text-[var(--c-blue)]"
                        >
                          <span className="font-mono text-[10px] text-[var(--c-blue)]">
                            {section.number}
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <article className="min-w-0">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="border-t border-[var(--c-line)] py-10 first:border-t-0 first:pt-0"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="font-display text-[1.3rem] font-bold leading-snug tracking-[-0.03em] text-[var(--c-ink)] sm:text-[1.55rem]"
                  >
                    <span aria-hidden className="mr-3 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--c-blue)]">
                      {section.number}
                    </span>
                    {section.title}
                  </h2>
                  <div className="c-legal-prose mt-5">{section.body}</div>
                </section>
              ))}

              <footer className="border-t border-[var(--c-line)] pt-10">
                <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                  Related policies
                </p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {related.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-flex rounded-full border border-[var(--c-line)] bg-[var(--c-panel)] px-4 py-2 text-[13px] font-medium text-[var(--c-ink)] transition-colors hover:border-[var(--c-blue)] hover:text-[var(--c-blue)]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-[var(--c-muted)]">
                  <a href="#main" className="transition-colors hover:text-[var(--c-ink)]">
                    Back to top ↑
                  </a>
                  <a
                    href={`mailto:${LEGAL.email}`}
                    className="transition-colors hover:text-[var(--c-ink)]"
                  >
                    {LEGAL.email}
                  </a>
                </div>
              </footer>
            </article>
          </div>
        </Container>
      </main>
      <CareersFooter />
    </>
  );
}
