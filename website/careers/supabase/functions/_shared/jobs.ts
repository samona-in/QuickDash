/**
 * Mirror of the open roles in src/content/jobs.ts. The payment functions must
 * not trust client-supplied title/fee, and they cannot import the Next.js
 * content module, so the map is duplicated here. Keep the two in sync when
 * roles are added, renamed, or repriced.
 *
 * `feePaise` is what the applicant is charged; `listFeePaise` is the
 * struck-through list price shown in the UI. Only `feePaise` affects money.
 */
export type JobConfig = { title: string; feePaise: number; listFeePaise: number };

export const JOBS: Record<string, JobConfig> = {
  "frontend-developer-intern": {
    title: "Frontend Developer Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "backend-developer-intern": {
    title: "Backend Developer Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "ui-ux-designer-intern": {
    title: "UI/UX Designer Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "android-developer-intern": {
    title: "Android Developer Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "flutter-developer-intern": {
    title: "Flutter Developer Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "full-stack-web-developer-intern": {
    title: "Full Stack Web Developer Intern",
    feePaise: 149900,
    listFeePaise: 249900,
  },
  "digital-marketing-intern": {
    title: "Digital Marketing Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "business-development-intern": {
    title: "Business Development Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "operations-intern": {
    title: "Operations Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "human-resources-intern": {
    title: "Human Resources Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "content-social-media-intern": {
    title: "Content & Social Media Intern",
    feePaise: 99900,
    listFeePaise: 149900,
  },
  "payment-flow-test-intern": {
    title: "Payment Flow Test Intern (Dummy)",
    feePaise: 100,
    listFeePaise: 100,
  },
};

export function getJobConfig(slug: string): JobConfig | null {
  return JOBS[slug] ?? null;
}
