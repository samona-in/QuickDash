/**
 * Mirror of the open roles in src/content/jobs.ts (slug → title). The payment
 * functions must not trust a client-supplied title, and they cannot import the
 * Next.js content module, so the map is duplicated here. Keep the two in sync
 * when roles are added or renamed.
 */
export const JOBS: Record<string, string> = {
  "ui-ux-designer-intern": "UI/UX Designer Intern",
  "android-developer-intern": "Android Developer Intern",
  "flutter-developer-intern": "Flutter Developer Intern",
  "full-stack-web-developer-intern": "Full Stack Web Developer Intern",
  "digital-marketing-intern": "Digital Marketing Intern",
  "business-development-intern": "Business Development Intern",
  "operations-intern": "Operations Intern",
  "human-resources-intern": "Human Resources Intern",
  "content-social-media-intern": "Content & Social Media Intern",
};
