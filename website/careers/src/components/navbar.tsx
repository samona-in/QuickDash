"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/", match: "home" },
  { label: "Life at Samona", href: "/#life", match: "life" },
  { label: "Open Positions", href: "/#positions", match: "positions" },
  { label: "About Us", href: "/#about", match: "about" },
  { label: "Contact", href: "/#contact", match: "contact" },
] as const;

export function CareersNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/\/$/, "") || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isApplyPage = pathname === "/apply";
  const isJobPage = pathname !== "/" && !isApplyPage;

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-[var(--c-line)] shadow-[0_8px_30px_-30px_rgba(20,20,20,0.5)]"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1180px] items-center gap-6 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="SAMONA Careers home"
          onClick={() => setOpen(false)}
          className="relative shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--c-blue)]"
        >
          <Image
            src="/images/logo2.jpg"
            alt="SAMONA"
            width={1086}
            height={362}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav
          aria-label="Careers"
          className="ml-auto hidden items-center gap-6 lg:flex"
        >
          {links.map((link) => {
            const active =
              (link.match === "home" && pathname === "/" && !isApplyPage) ||
              (link.match === "positions" && isJobPage);

            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "text-[var(--c-ink)]"
                    : "text-[var(--c-muted)] hover:text-[var(--c-ink)]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[var(--c-blue)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/#positions"
          className="group ml-auto hidden min-h-10 items-center gap-2 rounded-full bg-[var(--c-blue)] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--c-blue-deep)] lg:ml-6 lg:inline-flex"
        >
          Explore Opportunities
          <ArrowUpRight
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="careers-mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="ml-auto grid size-10 place-items-center rounded-full border border-[var(--c-line)] text-[var(--c-ink)] transition-colors hover:bg-[var(--c-panel)] lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="careers-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--c-line)] bg-white lg:hidden"
          >
            <nav
              aria-label="Careers mobile"
              className="mx-auto flex max-w-[1180px] flex-col px-5 py-3 sm:px-8"
            >
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-[var(--c-line)] py-3.5 text-[15px] font-medium text-[var(--c-ink)] last:border-0"
                >
                  {link.label}
                  <ArrowUpRight
                    className="size-4 text-[var(--c-muted)]"
                    aria-hidden
                  />
                </Link>
              ))}
              <Link
                href="/#positions"
                onClick={() => setOpen(false)}
                className="mt-4 mb-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--c-blue)] px-5 text-[14px] font-semibold text-white"
              >
                Explore Opportunities
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
