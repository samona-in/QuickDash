/**
 * Server-side validation for application details.
 *
 * The client validates for a good user experience, but the Edge Functions
 * validate again because the browser is not trusted. Keep this in sync with
 * src/lib/application.ts.
 */

export type ApplicationInput = {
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

export const CURRENT_YEARS = [
  "1st year",
  "2nd year",
  "3rd year",
  "4th year",
  "Final year / Graduating",
  "Recent graduate",
  "Postgraduate",
];

export const MAX_COVER_LETTER_CHARS = 3000;
export const MAX_SKILLS_CHARS = 600;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const URL_RE = /^https?:\/\/[^\s]+\.[^\s]+$/i;

export function clamp(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function parseApplication(input: ApplicationInput | undefined) {
  const values = {
    fullName: clamp(input?.fullName, 100),
    email: clamp(input?.email, 254).toLowerCase(),
    phone: clamp(input?.phone, 32),
    position: clamp(input?.position, 80),
    college: clamp(input?.college, 160),
    currentYear: clamp(input?.currentYear, 40),
    skills: clamp(input?.skills, MAX_SKILLS_CHARS),
    linkedin: clamp(input?.linkedin, 300),
    portfolio: clamp(input?.portfolio, 300),
    coverLetter: clamp(input?.coverLetter, MAX_COVER_LETTER_CHARS),
  };

  const errors: string[] = [];

  if (values.fullName.length < 2) errors.push("fullName");
  if (!EMAIL_RE.test(values.email)) errors.push("email");
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 7) errors.push("phone");
  if (!values.position) errors.push("position");
  if (!values.college) errors.push("college");
  if (!CURRENT_YEARS.includes(values.currentYear)) errors.push("currentYear");
  if (!values.skills) errors.push("skills");
  if (values.linkedin && !URL_RE.test(values.linkedin)) errors.push("linkedin");
  if (values.portfolio && !URL_RE.test(values.portfolio)) errors.push("portfolio");
  if (values.coverLetter.length > MAX_COVER_LETTER_CHARS) errors.push("coverLetter");

  return { values, errors };
}
