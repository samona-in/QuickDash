/**
 * Mirror of the open roles in src/content/jobs.ts. The payment functions must
 * not trust client-supplied title/fee, and they cannot import the Next.js
 * content module, so the map is duplicated here. Keep the two in sync when
 * roles are added, renamed, or repriced.
 */
export type JobConfig = { title: string; feePaise: number };

export const JOBS: Record<string, JobConfig> = {
  "ui-ux-designer-intern": { title: "UI/UX Designer Intern", feePaise: 99900 },
  "android-developer-intern": { title: "Android Developer Intern", feePaise: 99900 },
  "flutter-developer-intern": { title: "Flutter Developer Intern", feePaise: 99900 },
  "full-stack-web-developer-intern": { title: "Full Stack Web Developer Intern", feePaise: 99900 },
  "digital-marketing-intern": { title: "Digital Marketing Intern", feePaise: 99900 },
  "business-development-intern": { title: "Business Development Intern", feePaise: 99900 },
  "operations-intern": { title: "Operations Intern", feePaise: 99900 },
  "human-resources-intern": { title: "Human Resources Intern", feePaise: 99900 },
  "content-social-media-intern": { title: "Content & Social Media Intern", feePaise: 99900 },
  "payment-flow-test-intern": { title: "Payment Flow Test Intern (Dummy)", feePaise: 100 },
};

export function getJobConfig(slug: string): JobConfig | null {
  return JOBS[slug] ?? null;
}
