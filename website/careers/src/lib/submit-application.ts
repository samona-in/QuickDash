import type { SupabaseClient } from "@supabase/supabase-js";

import { validateApplication, type ApplicationErrors } from "@/lib/application";
import { META } from "@/lib/site";
import {
  createOrder,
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
      /** Payment succeeded but the application row could not be saved. */
      paid?: boolean;
      paymentId?: string;
    };

const SUCCESS_MESSAGE =
  "Application received and payment confirmed. Our team reviews every complete application and will reach out if there is a fit.";

const DUPLICATE_MESSAGE =
  "We already have an application from this email for this role. If something changed, email us and we will update it.";

const UNAVAILABLE_MESSAGE = `Applications are temporarily unavailable. Please try again in a moment, or email your resume to ${META.email}.`;

const CANCELLED_MESSAGE =
  "Payment cancelled. Your application was not submitted and you were not charged.";

const PAID_UNSAVED_MESSAGE = (paymentId: string) =>
  `Your payment was received, but we could not save your application. Email us at ${META.email} with payment ID ${paymentId} and we will finish it from our side.`;

const PAID_DUPLICATE_MESSAGE = (paymentId: string) =>
  `Your payment was received, but this email already has an application for this role. Email us at ${META.email} with payment ID ${paymentId} and we will resolve it.`;

function slugifyFilename(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/\.pdf$/i, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "resume"
  );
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
 * Validates the form, takes payment through Razorpay, uploads the resume, then
 * asks the `verify-payment` Edge Function to confirm the signature and create
 * the application row. Success is only reported once that insert is confirmed —
 * a paid-but-unsaved payment is surfaced honestly with its payment ID.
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

  let order;
  try {
    order = await createOrder({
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

  const now = new Date();
  const folder = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const resumePath = `${folder}/${paymentId.replace(/[^a-zA-Z0-9_-]/g, "")}-${slugifyFilename(resume.name)}.pdf`;

  const uploadError = await uploadResume(supabase, resumePath, resume);
  if (uploadError) {
    return {
      ok: false,
      paid: true,
      paymentId,
      message: PAID_UNSAVED_MESSAGE(paymentId),
    };
  }

  try {
    const verified = await callFunction<{ reference: string }>("verify-payment", {
      razorpay_order_id: payment.razorpay_order_id,
      razorpay_payment_id: payment.razorpay_payment_id,
      razorpay_signature: payment.razorpay_signature,
      resume_path: resumePath,
      resume_filename: resume.name,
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

    return {
      ok: true,
      reference: verified.reference,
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
