"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 px-5 pt-3 sm:px-8 sm:pt-4"
    >
      <nav
        className={`relative mx-auto flex h-14 max-w-5xl items-center rounded-full border border-[var(--c-line)] bg-white/75 px-3 backdrop-blur-xl transition-shadow duration-300 sm:px-5 ${
          scrolled || open
            ? "shadow-[0_8px_30px_-8px_rgba(25,25,24,0.18)]"
            : "shadow-[0_2px_10px_-4px_rgba(25,25,24,0.08)]"
        }`}
      >
        <Link
          href="/"
          aria-label="SAMONA Careers home"
          onClick={() => setOpen(false)}
          className="shrink-0 pl-2"
        >
          <Image
            src="/images/logo2.jpg"
            alt="SAMONA"
            width={1086}
            height={362}
            priority
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {links.map((link) => {
            const active =
              (link.match === "home" && pathname === "/" && !isApplyPage) ||
              (link.match === "positions" && isJobPage);

            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-[15px] transition-colors ${
                  active
                    ? "text-[var(--c-ink)]"
                    : "text-[var(--c-muted)] hover:text-[var(--c-ink)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="ml-auto hidden items-center gap-4 lg:flex">
          <Link
            href="/#positions"
            className="rounded-full bg-[var(--c-blue)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--c-blue-deep)]"
          >
            Explore Opportunities
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="careers-mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="ml-auto grid size-10 place-items-center rounded-full text-[var(--c-ink)] lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="careers-mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-[var(--c-line)] bg-white/95 shadow-lg backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Careers mobile"
              className="flex flex-col gap-1 p-3"
            >
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] text-[var(--c-ink)] hover:bg-[var(--c-panel)]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-1 flex gap-2 border-t border-[var(--c-line)] pt-3">
                <Link
                  href="/#positions"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-[var(--c-blue)] py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-[var(--c-blue-deep)]"
                >
                  Explore Opportunities
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
