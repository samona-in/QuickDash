import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "blue" | "light";
}) {
  return (
    <p
      className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
        tone === "blue"
          ? "text-[var(--c-blue)]"
          : tone === "light"
            ? "text-white/85"
            : "text-[var(--c-muted)]"
      }`}
    >
      {children}
    </p>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "dark";
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
  external = false,
}: ButtonLinkProps) {
  const base =
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-200";
  const variants = {
    primary:
      "bg-[var(--c-blue)] text-white hover:bg-[var(--c-blue-deep)] shadow-[0_10px_24px_-16px_rgba(5,77,255,0.9)]",
    secondary:
      "border border-[var(--c-line)] bg-white text-[var(--c-ink)] hover:border-[var(--c-ink)] hover:bg-[var(--c-panel)]",
    light: "bg-white text-[var(--c-ink)] hover:bg-white/90",
    dark: "bg-[var(--c-ink)] text-white hover:bg-black",
  } as const;

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      )}
    </>
  );

  if (
    external ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return (
      <a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {content}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }
    >
      {eyebrow && <Eyebrow tone={light ? "light" : "blue"}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 text-balance font-display text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-[2.8rem] lg:text-[3.4rem] ${
          light ? "text-white" : "text-[var(--c-ink)]"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-5 max-w-2xl text-[16px] leading-relaxed sm:text-[17px] ${
            light ? "text-white/85" : "text-[var(--c-muted)]"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
