import { getJob } from "@/content/jobs";

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_COVER_LETTER_CHARS = 3000;
export const MAX_SKILLS_CHARS = 600;

export type ApplicationField =
  | "fullName"
  | "email"
  | "phone"
  | "position"
  | "college"
  | "currentYear"
  | "skills"
  | "linkedin"
  | "portfolio"
  | "resume"
  | "coverLetter";

export type ApplicationErrors = Partial<Record<ApplicationField, string>>;

export type ParsedApplication = {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  positionTitle: string;
  college: string;
  currentYear: string;
  skills: string;
  linkedin: string;
  portfolio: string;
  coverLetter: string;
};

export const CURRENT_YEAR_OPTIONS = [
  "1st year",
  "2nd year",
  "3rd year",
  "4th year",
  "Final year / Graduating",
  "Recent graduate",
  "Postgraduate",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;
const URL_RE = /^https?:\/\/[^\s]+\.[^\s]+$/i;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function isPdf(file: File): boolean {
  const name = file.name.toLowerCase();
  const type = (file.type || "").toLowerCase();
  return (
    name.endsWith(".pdf") &&
    (type === "application/pdf" || type === "application/x-pdf" || type === "")
  );
}

export function validateApplication(formData: FormData): {
  errors: ApplicationErrors;
  values: ParsedApplication;
} {
  const values: ParsedApplication = {
    fullName: text(formData, "fullName"),
    email: text(formData, "email").toLowerCase(),
    phone: text(formData, "phone"),
    position: text(formData, "position"),
    positionTitle: "",
    college: text(formData, "college"),
    currentYear: text(formData, "currentYear"),
    skills: text(formData, "skills"),
    linkedin: text(formData, "linkedin"),
    portfolio: text(formData, "portfolio"),
    coverLetter: text(formData, "coverLetter"),
  };

  const errors: ApplicationErrors = {};

  if (!values.fullName) {
    errors.fullName = "Enter your full name.";
  } else if (values.fullName.length < 2) {
    errors.fullName = "That name looks too short.";
  } else if (values.fullName.length > 100) {
    errors.fullName = "Keep your name under 100 characters.";
  }

  if (!values.email) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_RE.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.phone) {
    errors.phone = "Enter your phone number.";
  } else {
    const digits = values.phone.replace(/\D/g, "");
    if (!PHONE_RE.test(values.phone) || digits.length < 7) {
      errors.phone = "Enter a valid phone number with country code if needed.";
    }
  }

  const job = getJob(values.position);
  if (!values.position) {
    errors.position = "Choose the position you are applying for.";
  } else if (!job) {
    errors.position = "That position is not open. Pick one from the list.";
  } else {
    values.positionTitle = job.title;
  }

  if (!values.college) {
    errors.college = "Enter your college or university.";
  } else if (values.college.length > 160) {
    errors.college = "Keep this under 160 characters.";
  }

  if (!values.currentYear) {
    errors.currentYear = "Select your current year of study.";
  } else if (
    !CURRENT_YEAR_OPTIONS.includes(
      values.currentYear as (typeof CURRENT_YEAR_OPTIONS)[number],
    )
  ) {
    errors.currentYear = "Select an option from the list.";
  }

  if (!values.skills) {
    errors.skills = "Tell us the skills relevant to this role.";
  } else if (values.skills.length > MAX_SKILLS_CHARS) {
    errors.skills = `Keep this under ${MAX_SKILLS_CHARS} characters.`;
  }

  if (values.linkedin && !URL_RE.test(values.linkedin)) {
    errors.linkedin = "Enter a full URL, e.g. https://linkedin.com/in/you";
  }

  if (values.portfolio && !URL_RE.test(values.portfolio)) {
    errors.portfolio = "Enter a full URL, e.g. https://yourportfolio.com";
  }

  if (values.coverLetter.length > MAX_COVER_LETTER_CHARS) {
    errors.coverLetter = `Keep this under ${MAX_COVER_LETTER_CHARS} characters.`;
  }

  const resume = formData.get("resume");
  if (!(resume instanceof File) || resume.size === 0) {
    errors.resume = "Attach your resume as a PDF.";
  } else if (!isPdf(resume)) {
    errors.resume = "Your resume must be a PDF file.";
  } else if (resume.size > MAX_RESUME_BYTES) {
    errors.resume = "Your resume must be 5 MB or smaller.";
  }

  return { errors, values };
}
