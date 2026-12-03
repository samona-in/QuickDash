import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser-side Supabase client for a fully static site.
 *
 * The public key can only upload a resume PDF into the private bucket and call
 * the payment Edge Functions. It cannot read, insert, update or delete
 * applications: rows are written by `create-application` and completed by
 * `verify-payment` with the service role (see supabase/pending-applications.sql).
 *
 * Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY at
 * build time (they are inlined into the static bundle).
 */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

export const RESUME_BUCKET =
  process.env.NEXT_PUBLIC_CAREERS_RESUME_BUCKET?.trim() || "careers-resumes";

let client: SupabaseClient | null = null;

export function isBackendConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

/**
 * Base URL for the project's Edge Functions. Orders and payment verification
 * live there because the Razorpay secret must never reach the browser.
 */
export function functionsUrl(): string | null {
  if (!SUPABASE_URL) return null;
  return `${SUPABASE_URL.replace(/\/+$/, "")}/functions/v1`;
}

export class FunctionError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "FunctionError";
    this.status = status;
    this.code = code;
  }
}

type FunctionPayload = Record<string, unknown>;

/**
 * Calls a Supabase Edge Function with the public anon key. The functions do the
 * privileged work (creating Razorpay orders, verifying signatures, writing the
 * application row) with the service role.
 */
export async function callFunction<T>(
  name: string,
  payload?: FunctionPayload,
): Promise<T> {
  const base = functionsUrl();
  if (!base || !SUPABASE_ANON_KEY) {
    throw new FunctionError("Online applications are not connected.", 503);
  }

  let response: Response;
  try {
    response = await fetch(`${base}/${name}`, {
      method: payload === undefined ? "GET" : "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: payload === undefined ? undefined : JSON.stringify(payload),
    });
  } catch {
    throw new FunctionError("We could not reach the application service.", 0);
  }

  const text = await response.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = data as { error?: string; message?: string } | null;
    throw new FunctionError(
      error?.message || "The service returned an unexpected response.",
      response.status,
      error?.error,
    );
  }

  return data as T;
}

export function getSupabase(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;

  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  return client;
}
