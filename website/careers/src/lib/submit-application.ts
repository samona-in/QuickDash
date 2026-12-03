import type { SupabaseClient } from "@supabase/supabase-js";

import { validateApplication, type ApplicationErrors } from "@/lib/application";
import { META } from "@/lib/site";
import {
  createOrder,
  createPendingApplication,
  fetchPaymentConfig,
  openCheckout,
  type CheckoutResult,
} from "@/lib/payment";
import {
  callFunction,
  FunctionError,
  getSupabase,
  isBackendConfigured,
  RESUME_BUCKET,
} from "@/lib/supabase";

export type SubmitPhase = "starting" | "paying" | "saving";

export type SubmitResult =
  | { ok: true; reference: string; message: string; paymentId: string }
  | {
      ok: false;
      message: string;
      errors?: ApplicationErrors;
      status?: number;
      /** The applicant closed the Razorpay window without paying. */
      cancelled?: boolean;
      /** Payment succeeded but the application could not be marked paid. */
      paid?: boolean;
      paymentId?: string;
    };

const SUCCESS_MESSAGE =
  "Application received and payment confirmed. Our team reviews every complete application and will reach out if there is a fit.";

const DUPLICATE_MESSAGE =
  "We already have an application from this email for this role. If something changed, email us and we will update it.";

const UNAVAILABLE_MESSAGE = `Applications are temporarily unavailable. Please try again in a moment, or email your resume to ${META.email}.`;

const CANCELLED_MESSAGE =
  "Payment cancelled — you were not charged. Your details are saved, so you can pick this role again whenever you are ready.";

const UPLOAD_MESSAGE =
  "We could not upload your resume, so no payment was taken. Check your connection and try again.";

const PAID_UNSAVED_MESSAGE = (paymentId: string) =>
  `Your payment was received and your application details are saved, but we could not confirm it automatically. Email us at ${META.email} with payment ID ${paymentId} and we will finish it from our side.`;

const PAID_DUPLICATE_MESSAGE = (paymentId: string) =>
  `Your payment was received, but this email already has an application for this role. Email us at ${META.email} with payment ID ${paymentId} and we will resolve it.`;

function slugifyFilename(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/\.pdf$/i, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 30) || "resume"
  );
}

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Array.from({ length: 4 }, () =>
    Math.random().toString(16).slice(2, 10),
  ).join("");
}

function resumePathFor(paymentOrRandomId: string, resumeName: string): string {
  const now = new Date();
  const folder = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const safeId = paymentOrRandomId.replace(/[^a-zA-Z0-9_-]/g, "");
  return `${folder}/${safeId}-${slugifyFilename(resumeName)}.pdf`;
}

async function uploadResume(
  supabase: SupabaseClient,
  path: string,
  resume: File,
): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const { error } = await supabase.storage
      .from(RESUME_BUCKET)
      .upload(path, resume, {
        contentType: "application/pdf",
        cacheControl: "3600",
        upsert: false,
      });

    if (!error) return null;
    if (attempt === 0) {
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
  }

  return "upload failed";
}

/**
 * Validates the form, uploads the resume, saves the application as `pending`,
 * takes payment through Razorpay, then asks `verify-payment` to confirm the
 * signature and mark the row paid.
 *
 * The row and resume exist before checkout, so a closed tab, a browser crash,
 * or a failed verification can never lose a captured payment. Success is only
 * reported once the payment is verified and the row is marked paid.
 */
export async function submitApplication(
  formData: FormData,
  onPhase?: (phase: SubmitPhase) => void,
): Promise<SubmitResult> {
  const { errors, values } = validateApplication(formData);

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Please fix the highlighted fields and submit again.",
      errors,
      status: 422,
    };
  }

  if (!isBackendConfigured()) {
    return {
      ok: false,
      message: `Applications are not connected yet. Email us at ${META.email} and we will help you apply directly.`,
    };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return {
      ok: false,
      message: `Applications are not connected yet. Email us at ${META.email} and we will help you apply directly.`,
    };
  }

  const config = await fetchPaymentConfig();
  if (!config || !config.configured || !config.keyId) {
    return {
      ok: false,
      message: `Online payment is not available right now, so we cannot take your application. Please email your resume to ${META.email} and we will help you apply directly.`,
    };
  }

  const resume = formData.get("resume");
  if (!(resume instanceof File)) {
    return {
      ok: false,
      message: "Please attach your resume as a PDF.",
      errors: { resume: "Attach your resume as a PDF." },
      status: 422,
    };
  }

  // Reject renamed non-PDF files before they ever reach storage.
  const signature = await resume.slice(0, 5).text();
  if (signature !== "%PDF-") {
    return {
      ok: false,
      message:
        "That file does not look like a valid PDF. Please re-export it and try again.",
      errors: { resume: "That file does not look like a valid PDF." },
      status: 422,
    };
  }

  // Best-effort duplicate check so nobody pays twice for the same role.
  const { data: exists, error: existsError } = await supabase.rpc(
    "careers_application_exists",
    { p_email: values.email, p_slug: values.position },
  );

  if (!existsError && exists === true) {
    return { ok: false, message: DUPLICATE_MESSAGE, status: 409 };
  }

  onPhase?.("starting");

  // 1. Upload the resume first, under a path that does not depend on payment.
  const resumePath = resumePathFor(randomId(), resume.name);
  const uploadError = await uploadResume(supabase, resumePath, resume);
  if (uploadError) {
    return { ok: false, message: UPLOAD_MESSAGE };
  }

  // 2. Persist the application as pending before any money moves.
  let pending;
  try {
    pending = await createPendingApplication({
      resumePath,
      resumeFilename: resume.name,
      application: {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        position: values.position,
        college: values.college,
        currentYear: values.currentYear,
        skills: values.skills,
        linkedin: values.linkedin,
        portfolio: values.portfolio,
        coverLetter: values.coverLetter,
      },
    });
  } catch (error) {
    if (error instanceof FunctionError && error.code === "duplicate") {
      return { ok: false, message: DUPLICATE_MESSAGE, status: 409 };
    }
    return { ok: false, message: UNAVAILABLE_MESSAGE };
  }

  // 3. Create the Razorpay order for this pending application.
  let order;
  try {
    order = await createOrder({
      applicationId: pending.application_id,
      checkoutToken: pending.checkout_token,
      email: values.email,
      position: values.position,
    });
  } catch (error) {
    if (error instanceof FunctionError) {
      if (error.code === "duplicate") {
        return { ok: false, message: DUPLICATE_MESSAGE, status: 409 };
      }
      if (error.code === "payment_not_configured") {
        return {
          ok: false,
          message: `Online payment is not available right now. Please email us at ${META.email} and we will help you apply directly.`,
        };
      }
    }

    return { ok: false, message: UNAVAILABLE_MESSAGE };
  }

  onPhase?.("paying");

  const checkout: CheckoutResult = await openCheckout({
    keyId: order.key_id,
    orderId: order.order_id,
    amount: order.amount,
    currency: order.currency,
    applicantName: values.fullName,
    applicantEmail: values.email,
    applicantPhone: values.phone,
    roleTitle: values.positionTitle,
    roleSlug: values.position,
  });

  if (checkout.status === "cancelled") {
    return { ok: false, cancelled: true, message: CANCELLED_MESSAGE };
  }

  if (checkout.status === "failed") {
    return { ok: false, message: checkout.message };
  }

  const payment = checkout.payment;
  const paymentId = payment.razorpay_payment_id;

  onPhase?.("saving");

  try {
    const verified = await callFunction<{ reference: string }>("verify-payment", {
      razorpay_order_id: payment.razorpay_order_id,
      razorpay_payment_id: payment.razorpay_payment_id,
      razorpay_signature: payment.razorpay_signature,
      application_id: pending.application_id,
      checkout_token: pending.checkout_token,
    });

    return {
      ok: true,
      reference: verified.reference ?? pending.reference,
      paymentId,
      message: SUCCESS_MESSAGE,
    };
  } catch (error) {
    if (error instanceof FunctionError && error.code === "duplicate") {
      return {
        ok: false,
        paid: true,
        paymentId,
        message: PAID_DUPLICATE_MESSAGE(paymentId),
      };
    }

    return {
      ok: false,
      paid: true,
      paymentId,
      message: PAID_UNSAVED_MESSAGE(paymentId),
    };
  }
}
