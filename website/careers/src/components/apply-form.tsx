"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  FileText,
  Loader2,
  Mail,
  UploadCloud,
  X,
} from "lucide-react";

import { getJob, jobOptions } from "@/content/jobs";
import { FeePrice } from "@/components/fee-price";
import {
  CURRENT_YEAR_OPTIONS,
  MAX_COVER_LETTER_CHARS,
  MAX_RESUME_BYTES,
  type ApplicationErrors,
  type ApplicationField,
} from "@/lib/application";
import {
  DEFAULT_FEE_PAISE,
  fetchPaymentConfig,
  formatINR,
} from "@/lib/payment";
import { META } from "@/lib/site";
import { isBackendConfigured } from "@/lib/supabase";
import {
  submitApplication,
  type SubmitPhase,
} from "@/lib/submit-application";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting"; phase: SubmitPhase }
  | {
      status: "error";
      message: string;
      errors?: ApplicationErrors;
      paid?: boolean;
      paymentId?: string;
    }
  | {
      status: "success";
      reference: string;
      message: string;
      paymentId: string;
    };

const FIELD_ORDER: ApplicationField[] = [
  "fullName",
  "email",
  "phone",
  "position",
  "college",
  "currentYear",
  "skills",
  "linkedin",
  "portfolio",
  "resume",
  "coverLetter",
];

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[12.5px] font-semibold text-[var(--c-ink)]"
      >
        {label}
        {required ? (
          <span className="ml-1 text-[var(--c-blue)]" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 font-normal text-[var(--c-muted)]">
            (optional)
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[11.5px] text-[var(--c-muted)]">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1.5 text-[11.5px] font-medium text-[#b4322a]"
        >
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

export function ApplyForm({ defaultPosition }: { defaultPosition?: string }) {
  // Read ?role= from the URL on the client. Doing this in an effect instead of
  // useSearchParams keeps the form fully prerendered in the static export.
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const inFlightRef = useRef(false);
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [coverCount, setCoverCount] = useState(0);
  const [feeByRole, setFeeByRole] = useState<Record<string, number>>({});
  const [listFeeByRole, setListFeeByRole] = useState<Record<string, number>>({});
  const [selectedRole, setSelectedRole] = useState<string>(defaultPosition ?? "");
  const [paymentUnavailable, setPaymentUnavailable] = useState(false);
  const feePaise =
    (selectedRole ? feeByRole[selectedRole] : undefined) ??
    (selectedRole ? getJob(selectedRole)?.applicationFeePaise : undefined) ??
    DEFAULT_FEE_PAISE;

  const listFeePaise =
    (selectedRole ? listFeeByRole[selectedRole] : undefined) ??
    (selectedRole ? getJob(selectedRole)?.listFeePaise : undefined);

  const errors = state.status === "error" ? state.errors : undefined;
  const submitting = state.status === "submitting";
  const phase = state.status === "submitting" ? state.phase : null;
  const connected = isBackendConfigured();

  const phaseLabel =
    phase === "paying"
      ? "Waiting for payment…"
      : phase === "saving"
        ? "Saving application…"
        : "Starting payment…";

  useEffect(() => {
    if (state.status === "success") successHeadingRef.current?.focus();
  }, [state.status]);

  useEffect(() => {
    if (!isBackendConfigured()) return;
    let active = true;
    fetchPaymentConfig().then((config) => {
      if (!active) return;
      if (!config) {
        setPaymentUnavailable(true);
        return;
      }
      setFeeByRole(config.fees ?? {});
      setListFeeByRole(config.listFees ?? {});
      if (config.configured === false) setPaymentUnavailable(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const role =
      defaultPosition ||
      new URLSearchParams(window.location.search).get("role") ||
      "";
    if (!role || !jobOptions.some((job) => job.slug === role)) return;
    const select = document.getElementById("position") as HTMLSelectElement | null;
    if (select) select.value = role;
    queueMicrotask(() => setSelectedRole(role));
  }, [defaultPosition]);

  useEffect(() => {
    if (selectedRole) {
      window.dispatchEvent(new CustomEvent("careers:position-change", { detail: selectedRole }));
    }
  }, [selectedRole]);

  function fieldError(field: ApplicationField): string | undefined {
    return errors?.[field];
  }

  function describedBy(field: ApplicationField, hint?: boolean): string {
    const ids: string[] = [];
    if (hint) ids.push(`${field}-hint`);
    if (fieldError(field)) ids.push(`${field}-error`);
    return ids.join(" ");
  }

  function validateFile(next: File | null): boolean {
    if (!next) {
      setFile(null);
      setFileError(null);
      return true;
    }
    const isPdf =
      next.name.toLowerCase().endsWith(".pdf") &&
      (next.type === "application/pdf" ||
        next.type === "application/x-pdf" ||
        next.type === "");
    if (!isPdf) {
      setFile(null);
      setFileError("Please attach a PDF file.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return false;
    }
    if (next.size > MAX_RESUME_BYTES) {
      setFile(null);
      setFileError("Your resume must be 5 MB or smaller.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return false;
    }
    setFile(next);
    setFileError(null);
    return true;
  }

  function focusFirstError(nextErrors: ApplicationErrors) {
    const first = FIELD_ORDER.find((field) => nextErrors[field]);
    if (!first) return;
    const element = formRef.current?.querySelector<HTMLElement>(
      `[name="${first}"]`,
    );
    element?.focus();
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || inFlightRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = data.get("resume");

    if (!(resume instanceof File) || resume.size === 0) {
      setFileError("Attach your resume as a PDF.");
      setState({
        status: "error",
        message: "Please attach your resume before submitting.",
        errors: { resume: "Attach your resume as a PDF." },
      });
      fileInputRef.current?.focus();
      return;
    }

    setState({ status: "submitting", phase: "starting" });
    inFlightRef.current = true;

    try {
      const result = await submitApplication(data, (nextPhase) => {
        setState({ status: "submitting", phase: nextPhase });
      });

      if (!result.ok) {
        setState({
          status: "error",
          message: result.message,
          errors: result.errors,
          paid: result.paid,
          paymentId: result.paymentId,
        });
        if (result.errors) focusFirstError(result.errors);
        return;
      }

      setState({
        status: "success",
        reference: result.reference,
        message: result.message,
        paymentId: result.paymentId,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setState({
        status: "error",
        message:
          "We could not reach the application service. Check your connection and try again.",
      });
    } finally {
      inFlightRef.current = false;
    }
  }

  if (state.status === "success") {
    return (
      <div className="border border-[var(--c-line)] bg-white p-7 sm:p-10">
        <span className="grid size-12 place-items-center rounded-full bg-[var(--c-blue-soft)] text-[var(--c-blue)]">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-6 font-display text-[1.8rem] font-extrabold leading-tight tracking-[-0.04em] text-[var(--c-ink)] outline-none sm:text-[2.1rem]"
        >
          Application received.
        </h2>
        <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-[var(--c-muted)]">
          {state.message}
        </p>

        {state.reference && (
          <div className="mt-6 flex flex-wrap items-stretch gap-3">
            <div className="inline-flex flex-col gap-1 border border-[var(--c-line)] bg-[var(--c-panel)] px-4 py-3">
              <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                Your reference
              </span>
              <span className="font-mono text-[14px] font-semibold tracking-[0.06em] text-[var(--c-ink)]">
                {state.reference}
              </span>
            </div>
            <div className="inline-flex flex-col gap-1 border border-[var(--c-line)] bg-[var(--c-panel)] px-4 py-3">
              <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[var(--c-muted)]">
                Payment ID
              </span>
              <span className="font-mono text-[12.5px] font-medium tracking-[0.02em] text-[var(--c-ink)]">
                {state.paymentId}
              </span>
            </div>
          </div>
        )}

        <p className="mt-5 flex items-start gap-2 text-[12px] leading-relaxed text-[var(--c-muted)]">
          <CreditCard className="mt-0.5 size-4 shrink-0" aria-hidden />
          Your payment of {formatINR(feePaise)} was processed securely by
          Razorpay. Keep your reference and payment ID for any follow-up.
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-[var(--c-line)] pt-6 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--c-line)] px-5 text-[13px] font-semibold text-[var(--c-ink)] transition-colors hover:bg-[var(--c-panel)]"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back to careers
          </Link>
          <a
            href={`mailto:${META.email}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-semibold text-[var(--c-blue)] transition-colors hover:text-[var(--c-blue-deep)]"
          >
            <Mail className="size-4" aria-hidden />
            Email the team
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="border border-[var(--c-line)] bg-white"
    >
      {!connected && (
        <div className="flex items-start gap-3 border-b border-[#f0e2c8] bg-[#fffaf0] px-5 py-4 sm:px-7">
          <AlertCircle
            className="mt-0.5 size-4 shrink-0 text-[#8a6000]"
            aria-hidden
          />
          <p className="text-[12.5px] leading-relaxed text-[#6b4d00]">
            Online applications are not connected on this deployment yet, so
            the form will let you know if it cannot submit. You can email your
            resume to{" "}
            <a
              href={`mailto:${META.email}?subject=Internship%20application%20—%20SAMONA`}
              className="font-semibold underline decoration-[#c9a94a] underline-offset-2"
            >
              {META.email}
            </a>{" "}
            in the meantime.
          </p>
        </div>
      )}

      {paymentUnavailable && connected && (
        <div className="flex items-start gap-3 border-b border-[#f0e2c8] bg-[#fffaf0] px-5 py-4 sm:px-7">
          <AlertCircle
            className="mt-0.5 size-4 shrink-0 text-[#8a6000]"
            aria-hidden
          />
          <p className="text-[12.5px] leading-relaxed text-[#6b4d00]">
            Online payment is not available on this deployment right now, so the
            form cannot submit. You can email your resume to{" "}
            <a
              href={`mailto:${META.email}?subject=Internship%20application%20—%20SAMONA`}
              className="font-semibold underline decoration-[#c9a94a] underline-offset-2"
            >
              {META.email}
            </a>{" "}
            in the meantime.
          </p>
        </div>
      )}

      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="flex items-start gap-3 border-b border-[#f0d5d2] bg-[#fff6f5] px-5 py-4 sm:px-7"
        >
          <AlertCircle
            className="mt-0.5 size-4 shrink-0 text-[#b4322a]"
            aria-hidden
          />
          <div>
            <p className="text-[13px] font-semibold text-[#8f261f]">
              {state.paid
                ? "Payment received — application not saved"
                : "Application not submitted"}
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#8f261f]/85">
              {state.message}
            </p>
            {state.paid && state.paymentId && (
              <p className="mt-2 font-mono text-[11px] font-medium tracking-[0.04em] text-[#8f261f]">
                Payment ID: {state.paymentId}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7 lg:p-8">
        <Field
          id="fullName"
          label="Full name"
          required
          error={fieldError("fullName")}
        >
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            disabled={submitting}
            aria-invalid={Boolean(fieldError("fullName"))}
            aria-describedby={describedBy("fullName") || undefined}
            placeholder="Your first and last name"
            className="c-field"
          />
        </Field>

        <Field
          id="email"
          label="Email address"
          required
          error={fieldError("email")}
        >
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            disabled={submitting}
            aria-invalid={Boolean(fieldError("email"))}
            aria-describedby={describedBy("email") || undefined}
            placeholder="you@example.com"
            className="c-field"
          />
        </Field>

        <Field
          id="phone"
          label="Phone number"
          required
          error={fieldError("phone")}
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            disabled={submitting}
            aria-invalid={Boolean(fieldError("phone"))}
            aria-describedby={describedBy("phone") || undefined}
            placeholder="+91 98765 43210"
            className="c-field"
          />
        </Field>

        <Field
          id="position"
          label="Position"
          required
          error={fieldError("position")}
        >
          <select
            id="position"
            name="position"
            required
            defaultValue={selectedRole}
            disabled={submitting}
            aria-invalid={Boolean(fieldError("position"))}
            aria-describedby={describedBy("position") || undefined}
            className="c-field c-select"
            onChange={(e) => setSelectedRole(e.currentTarget.value)}
          >
            <option value="" disabled>
              Select a position
            </option>
            {jobOptions.map((job) => (
              <option key={job.slug} value={job.slug}>
                {job.title} — {job.department}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="college"
          label="College / University"
          required
          error={fieldError("college")}
        >
          <input
            id="college"
            name="college"
            type="text"
            autoComplete="organization"
            required
            maxLength={160}
            disabled={submitting}
            aria-invalid={Boolean(fieldError("college"))}
            aria-describedby={describedBy("college") || undefined}
            placeholder="Institution name"
            className="c-field"
          />
        </Field>

        <Field
          id="currentYear"
          label="Current year"
          required
          error={fieldError("currentYear")}
        >
          <select
            id="currentYear"
            name="currentYear"
            required
            defaultValue=""
            disabled={submitting}
            aria-invalid={Boolean(fieldError("currentYear"))}
            aria-describedby={describedBy("currentYear") || undefined}
            className="c-field c-select"
          >
            <option value="" disabled>
              Select your year
            </option>
            {CURRENT_YEAR_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field
            id="skills"
            label="Relevant skills"
            required
            hint="Tools, languages, or strengths that fit this role. Comma-separated is fine."
            error={fieldError("skills")}
          >
            <textarea
              id="skills"
              name="skills"
              required
              rows={3}
              maxLength={600}
              disabled={submitting}
              aria-invalid={Boolean(fieldError("skills"))}
              aria-describedby={describedBy("skills", true) || undefined}
              placeholder="e.g. Figma, user research, prototyping"
              className="c-field resize-y"
            />
          </Field>
        </div>

        <Field
          id="linkedin"
          label="LinkedIn"
          hint="A full profile URL."
          error={fieldError("linkedin")}
        >
          <input
            id="linkedin"
            name="linkedin"
            type="url"
            inputMode="url"
            disabled={submitting}
            aria-invalid={Boolean(fieldError("linkedin"))}
            aria-describedby={describedBy("linkedin", true) || undefined}
            placeholder="https://linkedin.com/in/you"
            className="c-field"
          />
        </Field>

        <Field
          id="portfolio"
          label="GitHub / Portfolio"
          hint="Anything that shows your work."
          error={fieldError("portfolio")}
        >
          <input
            id="portfolio"
            name="portfolio"
            type="url"
            inputMode="url"
            disabled={submitting}
            aria-invalid={Boolean(fieldError("portfolio"))}
            aria-describedby={describedBy("portfolio", true) || undefined}
            placeholder="https://github.com/you"
            className="c-field"
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            id="resume"
            label="Resume"
            required
            hint="PDF only, up to 5 MB."
            error={fileError || fieldError("resume")}
          >
            <input
              ref={fileInputRef}
              id="resume"
              name="resume"
              type="file"
              accept="application/pdf,.pdf"
              disabled={submitting}
              className="c-file-input sr-only"
              aria-invalid={Boolean(fileError || fieldError("resume"))}
              aria-describedby={describedBy("resume", true) || undefined}
              onChange={(event) =>
                validateFile(event.currentTarget.files?.[0] ?? null)
              }
            />

            {file ? (
              <div className="flex items-center gap-3 rounded-xl border border-[var(--c-line)] bg-[var(--c-panel)] px-4 py-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-[var(--c-blue)]">
                  <FileText className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-[var(--c-ink)]">
                    {file.name}
                  </p>
                  <p className="text-[11px] text-[var(--c-muted)]">
                    {formatSize(file.size)} · PDF
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setFileError(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  disabled={submitting}
                  aria-label="Remove attached resume"
                  className="grid size-8 place-items-center rounded-full text-[var(--c-muted)] transition-colors hover:bg-white hover:text-[var(--c-ink)]"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            ) : (
              <label
                htmlFor="resume"
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  const dropped = event.dataTransfer.files?.[0];
                  if (!dropped) return;
                  if (validateFile(dropped) && fileInputRef.current) {
                    const transfer = new DataTransfer();
                    transfer.items.add(dropped);
                    fileInputRef.current.files = transfer.files;
                  }
                }}
                className={`c-dropzone flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-8 text-center transition-colors ${
                  dragging
                    ? "border-[var(--c-blue)] bg-[var(--c-blue-soft)]"
                    : "border-[#cfcec9] bg-[var(--c-panel)] hover:border-[var(--c-blue)] hover:bg-[var(--c-blue-soft)]/50"
                }`}
              >
                <UploadCloud
                  className="size-5 text-[var(--c-blue)]"
                  aria-hidden
                />
                <span className="mt-2.5 text-[13px] font-semibold text-[var(--c-ink)]">
                  Click to upload or drag and drop
                </span>
                <span className="mt-1 text-[11.5px] text-[var(--c-muted)]">
                  PDF, up to 5 MB
                </span>
              </label>
            )}
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field
            id="coverLetter"
            label="Cover letter / Why SAMONA?"
            hint={`Optional. Tell us what you want to learn and why this role. ${MAX_COVER_LETTER_CHARS} characters max.`}
            error={fieldError("coverLetter")}
          >
            <textarea
              id="coverLetter"
              name="coverLetter"
              rows={6}
              maxLength={MAX_COVER_LETTER_CHARS}
              disabled={submitting}
              aria-invalid={Boolean(fieldError("coverLetter"))}
              aria-describedby={describedBy("coverLetter", true) || undefined}
              placeholder="A few honest paragraphs are enough."
              className="c-field resize-y"
              onChange={(event) => setCoverCount(event.currentTarget.value.length)}
            />
            <p className="mt-1.5 text-right font-mono text-[10px] tracking-[0.06em] text-[var(--c-muted)]">
              {coverCount} / {MAX_COVER_LETTER_CHARS}
            </p>
          </Field>
        </div>
      </div>

      <div className="flex flex-col gap-5 border-t border-[var(--c-line)] bg-[var(--c-panel)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-8">
        <div className="max-w-sm">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-[var(--c-ink)]">
            <CreditCard className="size-4 text-[var(--c-blue)]" aria-hidden />
            Application fee{" "}
            <FeePrice
              amountPaise={feePaise}
              listPaise={listFeePaise}
              listClassName="text-[11.5px]"
            />
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--c-muted)]">
            Paid securely via Razorpay when you submit. If a payment goes wrong,
            email us with your payment ID and we will sort it out.
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--c-muted)]">
            By applying you agree to our{" "}
            <Link href="/terms-and-conditions" className="underline underline-offset-2 hover:text-[var(--c-ink)]">
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[var(--c-ink)]">
              Privacy Policy
            </Link>
            . Fees are subject to our{" "}
            <Link href="/refund-policy" className="underline underline-offset-2 hover:text-[var(--c-ink)]">
              Refund Policy
            </Link>
            .
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--c-blue)] px-6 text-[14px] font-semibold text-white shadow-[0_10px_24px_-16px_rgba(5,77,255,0.9)] transition-colors hover:bg-[var(--c-blue-deep)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              {phaseLabel}
            </>
          ) : (
            <>
              Pay {formatINR(feePaise)} &amp; submit
              <ArrowUpRight className="size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
