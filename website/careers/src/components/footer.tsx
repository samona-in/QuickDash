import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AtSign, Mail, MapPin, Phone } from "lucide-react";

import { META } from "@/lib/site";

const columns = [
  {
    heading: "Careers",
    links: [
      { label: "Open Positions", href: "/#positions" },
      { label: "Life at SAMONA", href: "/#life" },
      { label: "Application Process", href: "/#process" },
      { label: "Apply Now", href: "/apply" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About SAMONA", href: "https://samona.in", external: true },
      { label: "Our Mission", href: "/#about" },
      { label: "samona.in", href: "https://samona.in", external: true },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function CareersFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--c-line)] bg-white/90 backdrop-blur-xl"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link href="/" aria-label="SAMONA Careers home">
              <Image
                src="/images/logo2.jpg"
                alt="SAMONA"
                width={1086}
                height={362}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[var(--c-muted)]">
              SAMONA connects customers with trusted professionals for home and
              office services — making everyday work simpler, one booking at a
              time.
            </p>
            <a
              href="https://www.instagram.com/samona.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-[var(--c-ink)] transition-colors hover:text-[var(--c-blue)]"
            >
              <AtSign className="size-4" aria-hidden />
              @samona.in
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>

          {columns.map((column) => (
            <div key={column.heading}>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--c-muted)]">
                {column.heading}
              </p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13.5px] text-[var(--c-ink)] transition-colors hover:text-[var(--c-blue)]"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3" aria-hidden />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-[var(--c-ink)] transition-colors hover:text-[var(--c-blue)]"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--c-muted)]">
              Talk to us
            </p>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-[var(--c-ink)]">
              <li>
                <a
                  href={`mailto:${META.email}`}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[var(--c-blue)]"
                >
                  <Mail
                    className="mt-0.5 size-4 shrink-0 text-[var(--c-muted)]"
                    aria-hidden
                  />
                  <span className="break-all">{META.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={META.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--c-blue)]"
                >
                  <Phone
                    className="size-4 shrink-0 text-[var(--c-muted)]"
                    aria-hidden
                  />
                  {META.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[var(--c-muted)]">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>Vijayawada, Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--c-line)] pt-6 text-[11.5px] text-[var(--c-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SAMONA. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[var(--c-ink)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[var(--c-ink)]"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/refund-policy"
              className="transition-colors hover:text-[var(--c-ink)]"
            >
              Refund Policy
            </Link>
            <a
              href="https://samona.in"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--c-ink)]"
            >
              samona.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
