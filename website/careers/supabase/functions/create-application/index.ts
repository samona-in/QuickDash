import { createClient } from "npm:@supabase/supabase-js@2";

import { json, preflight, readJson } from "../_shared/http.ts";
import { getJobConfig } from "../_shared/jobs.ts";
import { razorpayConfigured } from "../_shared/razorpay.ts";
import { parseApplication, type ApplicationInput } from "../_shared/validation.ts";

/**
 * Saves the application (and its uploaded resume path) as `pending` BEFORE the
 * applicant pays. This is what makes a captured payment recoverable: even if
 * the browser closes or verification fails, the row and the resume are safe.
 *
 * The returned `checkout_token` must be presented to `create-order` and
 * `verify-payment`; it is rotated on every call.
 */

type Body = {
  resume_path?: string;
  resume_filename?: string;
  application?: ApplicationInput;
};

const RESUME_PATH_RE = /^\d{4}\/\d{2}\/[A-Za-z0-9_-]{5,80}\.pdf$/;

function newCheckoutToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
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
  const resumePath = (body?.resume_path ?? "").trim();
  const resumeFilename =
    (body?.resume_filename ?? "").trim().replace(/[\\/]/g, "-").slice(0, 200) ||
    "resume.pdf";

  if (!RESUME_PATH_RE.test(resumePath)) {
    return json(req, { error: "invalid_input" }, 400);
  }

  const { values, errors } = parseApplication(body?.application);
  if (errors.length > 0) {
    return json(
      req,
      {
        error: "invalid_input",
        message: "Some application details were missing or invalid.",
        fields: errors,
      },
      422,
    );
  }

  const job = getJobConfig(values.position);
  if (!job) {
    return json(
      req,
      { error: "invalid_position", message: "That role is not open." },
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

  const checkoutToken = newCheckoutToken();

  const { data, error } = await supabase.rpc("careers_create_application", {
    p_checkout_token: checkoutToken,
    p_full_name: values.fullName,
    p_email: values.email,
    p_phone: values.phone,
    p_position_slug: values.position,
    p_position_title: job.title,
    p_college: values.college,
    p_current_year: values.currentYear,
    p_skills: values.skills,
    p_linkedin: values.linkedin,
    p_portfolio: values.portfolio,
    p_cover_letter: values.coverLetter,
    p_resume_path: resumePath,
    p_resume_filename: resumeFilename,
  });

  if (error) {
    console.error("[careers] pending application failed", error.message);
    return json(req, { error: "server_error" }, 500);
  }

  const payload = data as {
    error?: string;
    application_id?: string;
    checkout_token?: string;
    reference?: string;
  } | null;

  if (payload?.error === "duplicate") {
    return json(
      req,
      {
        error: "duplicate",
        message: "An application from this email already exists for this role.",
      },
      409,
    );
  }

  if (!payload?.application_id || !payload.checkout_token) {
    console.error("[careers] pending application returned no id");
    return json(req, { error: "server_error" }, 500);
  }

  return json(req, {
    application_id: payload.application_id,
    checkout_token: payload.checkout_token,
    reference: payload.reference,
  });
});
