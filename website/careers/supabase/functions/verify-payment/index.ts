import { createClient } from "npm:@supabase/supabase-js@2";

import { json, preflight, readJson } from "../_shared/http.ts";
import { getJobConfig } from "../_shared/jobs.ts";
import {
  CURRENCY,
  razorpayConfigured,
  razorpayFetch,
  verifyPaymentSignature,
} from "../_shared/razorpay.ts";

type ApplicationInput = {
  fullName?: string;
  email?: string;
  phone?: string;
  position?: string;
  college?: string;
  currentYear?: string;
  skills?: string;
  linkedin?: string;
  portfolio?: string;
  coverLetter?: string;
};

type Body = {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  resume_path?: string;
  resume_filename?: string;
  application?: ApplicationInput;
};

type Payment = {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
  captured: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const URL_RE = /^https?:\/\/[^\s]+\.[^\s]+$/i;
const RESUME_PATH_RE = /^\d{4}\/\d{2}\/[A-Za-z0-9_-]{5,80}\.pdf$/;
const CURRENT_YEARS = [
  "1st year",
  "2nd year",
  "3rd year",
  "4th year",
  "Final year / Graduating",
  "Recent graduate",
  "Postgraduate",
];

function clamp(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function newReference(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const id = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
  return `SAM-${new Date().getFullYear()}-${id}`;
}

function parseApplication(input: ApplicationInput | undefined) {
  const values = {
    fullName: clamp(input?.fullName, 100),
    email: clamp(input?.email, 254).toLowerCase(),
    phone: clamp(input?.phone, 32),
    position: clamp(input?.position, 80),
    college: clamp(input?.college, 160),
    currentYear: clamp(input?.currentYear, 40),
    skills: clamp(input?.skills, 600),
    linkedin: clamp(input?.linkedin, 300),
    portfolio: clamp(input?.portfolio, 300),
    coverLetter: clamp(input?.coverLetter, 3000),
  };

  const errors: string[] = [];

  if (values.fullName.length < 2) errors.push("fullName");
  if (!EMAIL_RE.test(values.email)) errors.push("email");
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 7) errors.push("phone");
  if (!getJobConfig(values.position)) errors.push("position");
  if (!values.college) errors.push("college");
  if (!CURRENT_YEARS.includes(values.currentYear)) errors.push("currentYear");
  if (!values.skills) errors.push("skills");
  if (values.linkedin && !URL_RE.test(values.linkedin)) errors.push("linkedin");
  if (values.portfolio && !URL_RE.test(values.portfolio)) errors.push("portfolio");
  if (values.coverLetter.length > 3000) errors.push("coverLetter");

  return { values, errors };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return preflight(req);
  if (req.method !== "POST") {
    return json(req, { error: "method_not_allowed" }, 405);
  }
  if (!razorpayConfigured()) {
    return json(
      req,
      {
        error: "payment_not_configured",
        message: "Online payments are not configured.",
      },
      503,
    );
  }

  const body = await readJson<Body>(req);
  const orderId = (body?.razorpay_order_id ?? "").trim();
  const paymentId = (body?.razorpay_payment_id ?? "").trim();
  const signature = (body?.razorpay_signature ?? "").trim();
  const resumePath = (body?.resume_path ?? "").trim();

  if (
    !orderId.startsWith("order_") ||
    !paymentId.startsWith("pay_") ||
    !signature ||
    !RESUME_PATH_RE.test(resumePath)
  ) {
    return json(req, { error: "invalid_input" }, 400);
  }

  const signatureOk = await verifyPaymentSignature(
    orderId,
    paymentId,
    signature,
  );
  if (!signatureOk) {
    return json(
      req,
      {
        error: "invalid_signature",
        message: "The payment signature could not be verified.",
      },
      400,
    );
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceKey) {
    return json(req, { error: "server_error" }, 500);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Retried requests are safe: if this payment already produced a row, return
  // its reference instead of creating a second application.
  const { data: existing, error: existingError } = await supabase
    .from("career_applications")
    .select("reference")
    .eq("razorpay_payment_id", paymentId)
    .maybeSingle();

  if (existingError) {
    console.error("[careers] idempotency lookup failed", existingError.message);
    return json(req, { error: "server_error" }, 500);
  }
  if (existing?.reference) {
    return json(req, { reference: existing.reference });
  }

  const { values, errors } = parseApplication(body?.application);
  if (errors.length > 0) {
    console.error("[careers] invalid application after payment", errors);
    return json(
      req,
      {
        error: "invalid_input",
        message: "The application details were incomplete.",
      },
      422,
    );
  }

  const job = getJobConfig(values.position);
  if (!job) {
    return json(req, { error: "invalid_input" }, 400);
  }

  const paymentResponse = await razorpayFetch<Payment>(
    `/payments/${paymentId}`,
    { method: "GET" },
  );

  if (!paymentResponse.ok || !paymentResponse.data) {
    return json(
      req,
      { error: "payment_not_found", message: "The payment could not be found." },
      502,
    );
  }

  let payment = paymentResponse.data;

  if (
    payment.order_id !== orderId ||
    payment.amount !== job.feePaise ||
    payment.currency !== CURRENCY
  ) {
    return json(
      req,
      {
        error: "payment_mismatch",
        message: "The payment does not match this application.",
      },
      400,
    );
  }

  if (payment.status === "authorized") {
    const capture = await razorpayFetch<Payment>(
      `/payments/${paymentId}/capture`,
      {
        method: "POST",
        body: JSON.stringify({ amount: job.feePaise, currency: CURRENCY }),
      },
    );
    if (!capture.ok || !capture.data) {
      return json(req, { error: "capture_failed" }, 502);
    }
    payment = capture.data;
  }

  if (payment.status !== "captured") {
    return json(
      req,
      {
        error: "payment_not_captured",
        message: "The payment has not been captured yet.",
      },
      409,
    );
  }

  const { values, errors } = parseApplication(body?.application);
  if (errors.length > 0) {
    console.error("[careers] invalid application after payment", errors);
    return json(
      req,
      {
        error: "invalid_input",
        message: "The application details were incomplete.",
      },
      422,
    );
  }

  const resumeFilename =
    clamp(body?.resume_filename, 200).replace(/[\\/]/g, "-") || "resume.pdf";

  const reference = newReference();

  const { error: insertError } = await supabase
    .from("career_applications")
    .insert({
      reference,
      full_name: values.fullName,
      email: values.email,
      phone: values.phone,
      position_slug: values.position,
      position_title: JOBS[values.position],
      college: values.college,
      current_year: values.currentYear,
      skills: values.skills,
      linkedin_url: values.linkedin || null,
      portfolio_url: values.portfolio || null,
      cover_letter: values.coverLetter,
      resume_path: resumePath,
      resume_filename: resumeFilename,
      status: "new",
      payment_status: "paid",
      payment_amount: payment.amount,
      payment_currency: payment.currency,
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      paid_at: new Date().toISOString(),
    });

  if (insertError) {
    console.error("[careers] insert failed", insertError.code);

    // The payment is real; keep the resume so staff can reconcile manually.
    if (insertError.code === "23505") {
      return json(
        req,
        {
          error: "duplicate",
          message:
            "An application already exists for this email and role. Contact us with the payment ID for a refund.",
        },
        409,
      );
    }

    return json(
      req,
      {
        error: "server_error",
        message: "The application could not be saved.",
      },
      500,
    );
  }

  return json(req, { reference });
});
