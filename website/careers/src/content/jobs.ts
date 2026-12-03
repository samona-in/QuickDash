export type JobCategory =
  | "technology"
  | "design"
  | "marketing"
  | "business-operations";

export type Job = {
  slug: string;
  title: string;
  department: string;
  category: JobCategory;
  type: string;
  location: string;
  workMode: string;
  shortDescription: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  preferred: string[];
  learn: string[];
  postedAt: string;
  validThrough: string;
  /** What the applicant pays today. Server-authoritative. */
  applicationFeePaise: number;
  /** Original/list price shown struck through; equal to the fee when there is no discount. */
  listFeePaise: number;
};

/**
 * Single source of truth. The landing-page filters, job routes, application
 * dropdown and sitemap all read from this list — add or edit a role here.
 */
export const jobs: Job[] = [
  {
    slug: "ui-ux-designer-intern",
    title: "UI/UX Designer Intern",
    department: "Design",
    category: "design",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Shape the interfaces and flows that make booking a service feel effortless.",
    summary: "You will work with our product and engineering teams to turn real customer problems into clear, thoughtful digital experiences across the SAMONA customer and partner apps. This is a hands-on design role: expect to research, sketch, prototype, test, and ship.",
    responsibilities: [
      "Design end-to-end flows for the SAMONA customer and professional apps.",
      "Turn research and product briefs into wireframes, prototypes, and polished interface designs.",
      "Contribute to and help maintain a consistent SAMONA design system.",
      "Work closely with engineers during implementation and review the built experience.",
      "Test flows with real users, synthesise feedback, and iterate with intent.",
    ],
    skills: [
      "Strong visual design fundamentals: type, layout, colour, and hierarchy.",
      "Comfort with Figma, wireframing, and interactive prototyping.",
      "A basic understanding of user research and usability testing.",
      "Clear written and verbal communication.",
      "A portfolio showing how you think, not just how a screen looks.",
    ],
    preferred: [
      "Experience designing for mobile products.",
      "Awareness of accessibility and inclusive design.",
      "Basic understanding of HTML and CSS.",
      "Interest in motion and interaction design.",
    ],
    learn: [
      "How to move a design from first sketch to a shipped product.",
      "How to give and receive design critique in a small product team.",
      "How to synthesise research into decisions, not decoration.",
      "How to build and maintain a practical design system.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "android-developer-intern",
    title: "Android Developer Intern",
    department: "Engineering",
    category: "technology",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Build reliable Android experiences used by customers and service professionals.",
    summary: "You will help build and improve the Android side of SAMONA's customer and partner products. The work spans real product features, API integration, performance, and the small details that make an app feel dependable when someone is booking a service at home.",
    responsibilities: [
      "Build product features in Kotlin or Java for the SAMONA Android application.",
      "Integrate REST APIs and handle loading, empty, offline, and error states properly.",
      "Debug crashes, performance issues, and device-specific behaviour.",
      "Work with designers and backend engineers to turn product requirements into shipped features.",
      "Write readable code and document decisions where future you will need them.",
    ],
    skills: [
      "Working knowledge of Kotlin or Java.",
      "Familiarity with the Android SDK and Android Studio.",
      "Understanding of REST APIs, JSON, and asynchronous programming.",
      "Comfort with Git and collaborative code review.",
      "A systematic approach to debugging.",
    ],
    preferred: [
      "Experience with Jetpack Compose or modern Android architecture.",
      "Familiarity with Firebase, Room, or dependency injection.",
      "A published app, college project, or open-source contribution.",
      "Interest in performance profiling and app quality.",
    ],
    learn: [
      "How a production Android app is planned, reviewed, and released.",
      "How to debug real-world device and network conditions.",
      "How to write code that other people can safely change.",
      "How product, design, and engineering decisions connect.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "flutter-developer-intern",
    title: "Flutter Developer Intern",
    department: "Engineering",
    category: "technology",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Create smooth, consistent cross-platform experiences with Flutter and Dart.",
    summary: "You will work on cross-platform mobile experiences for SAMONA using Flutter and Dart. Expect to build real screens, connect them to live APIs, solve platform differences, and care about how the product feels on both Android and iOS.",
    responsibilities: [
      "Develop cross-platform application features using Flutter and Dart.",
      "Integrate APIs and manage application state cleanly.",
      "Build reusable widgets and contribute to a consistent mobile design system.",
      "Test behaviour across Android and iOS and resolve platform-specific issues.",
      "Profile rendering and startup performance, then improve what you find.",
    ],
    skills: [
      "Working knowledge of Dart and the Flutter framework.",
      "Understanding of widgets, layouts, and state management.",
      "Familiarity with REST APIs and JSON.",
      "Comfort with Git and debugging tools.",
      "Care for detail in animation, spacing, and responsiveness.",
    ],
    preferred: [
      "Experience with Riverpod, Bloc, or Provider.",
      "Familiarity with Firebase services.",
      "A published app or a substantial personal project.",
      "Exposure to native Android or iOS development.",
    ],
    learn: [
      "How a cross-platform product is structured for maintainability.",
      "How to diagnose performance and rendering issues.",
      "How to ship to real users on two platforms without breaking either.",
      "How to collaborate with design on interaction details.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "full-stack-web-developer-intern",
    title: "Full Stack Web Developer Intern",
    department: "Engineering",
    category: "technology",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Build web products across React, Next.js, Node.js, APIs, and databases.",
    summary: "You will help build the web systems behind SAMONA — from customer-facing pages to internal tools used by the team. This is a full-stack role for someone who enjoys understanding the whole path from a database query to the interface a customer sees.",
    responsibilities: [
      "Build responsive web features with React, Next.js, and TypeScript.",
      "Design and consume APIs, and model data in a relational database.",
      "Work across frontend and backend to debug issues end to end.",
      "Write maintainable components and contribute to shared UI patterns.",
      "Test important flows and account for loading, empty, and failure states.",
    ],
    skills: [
      "Working knowledge of JavaScript or TypeScript.",
      "Familiarity with React and a server-side framework such as Node.js.",
      "Understanding of REST APIs and relational databases.",
      "Comfort with Git and browser developer tools.",
      "Ability to explain technical decisions clearly.",
    ],
    preferred: [
      "Experience with Next.js and Tailwind CSS.",
      "Familiarity with PostgreSQL or Supabase.",
      "Exposure to testing and CI/CD.",
      "A deployed project you can walk us through.",
    ],
    learn: [
      "How to take a feature from data model to production interface.",
      "How to write code for reliability, not just the happy path.",
      "How to review and improve a codebase with other engineers.",
      "How to measure and improve web performance.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 149900,
    listFeePaise: 249900,
  },
  {
    slug: "frontend-developer-intern",
    title: "Frontend Developer Intern",
    department: "Engineering",
    category: "technology",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Build the interfaces customers use every day with React, Next.js, and TypeScript.",
    summary: "You will turn designs and product ideas into fast, accessible interfaces across the SAMONA customer and partner web apps. This is a hands-on frontend role: you will own components, handle real loading and error states, and care about how the page feels on a slow phone, not just on your laptop.",
    responsibilities: [
      "Build responsive, accessible features with React, Next.js, and TypeScript.",
      "Translate Figma designs into reusable components and consistent layout patterns.",
      "Connect interfaces to APIs and handle loading, empty, and failure states honestly.",
      "Improve page performance and fix layout issues on small screens.",
      "Review your own and others' pull requests with clear, kind feedback.",
    ],
    skills: [
      "Working knowledge of JavaScript or TypeScript.",
      "Familiarity with React and component-based UI.",
      "Solid understanding of HTML, CSS, and responsive layout.",
      "Comfort with Git and browser developer tools.",
      "An eye for detail in spacing, type, and interaction states.",
    ],
    preferred: [
      "Experience with Next.js and Tailwind CSS.",
      "Awareness of web accessibility (WCAG) basics.",
      "Understanding of Core Web Vitals and performance budgets.",
      "A deployed project you can walk us through.",
    ],
    learn: [
      "How to ship production UI without breaking edge cases.",
      "How to make interfaces accessible by default.",
      "How to debug a real user-facing performance problem.",
      "How to work with design and backend engineers in one loop.",
    ],
    postedAt: "2026-12-03",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "backend-developer-intern",
    title: "Backend Developer Intern",
    department: "Engineering",
    category: "technology",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Design APIs, model data, and build the services behind SAMONA's products.",
    summary: "You will work on the server side of SAMONA — APIs, data models, background jobs, and the integrations that keep bookings and payments reliable. This role suits someone who likes thinking about correctness, failure modes, and what happens when a request is retried.",
    responsibilities: [
      "Build and document REST APIs used by the web and mobile apps.",
      "Model data in PostgreSQL and write queries that stay fast as data grows.",
      "Handle authentication, validation, and idempotency correctly.",
      "Write background jobs and integrations with third-party services.",
      "Debug production issues using logs and reproducible tests.",
    ],
    skills: [
      "Working knowledge of JavaScript, TypeScript, Python, or Go.",
      "Understanding of REST APIs and HTTP fundamentals.",
      "Basic SQL and relational data modelling.",
      "Comfort with Git and reading logs.",
      "Ability to explain trade-offs in a simple way.",
    ],
    preferred: [
      "Experience with Node.js and PostgreSQL.",
      "Familiarity with Supabase, Prisma, or similar tools.",
      "Understanding of webhooks, queues, and retries.",
      "Exposure to testing and CI/CD.",
    ],
    learn: [
      "How to design an API that other engineers can use safely.",
      "How to make write operations idempotent and recoverable.",
      "How to investigate a production bug without guessing.",
      "How to keep a database fast as it grows.",
    ],
    postedAt: "2026-12-03",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    department: "Marketing",
    category: "marketing",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Help more people discover SAMONA through thoughtful, measurable campaigns.",
    summary: "You will support SAMONA's growth across digital channels — planning campaigns, studying what works, and turning data into better decisions. This role suits someone who is curious about customer behaviour and comfortable testing ideas rather than guessing.",
    responsibilities: [
      "Support the planning and execution of digital campaigns across search and social.",
      "Help with keyword research, landing page copy, and campaign setup.",
      "Track performance and prepare clear reports on what is working.",
      "Run small experiments and document the learning.",
      "Coordinate with design and content teams on campaign assets.",
    ],
    skills: [
      "Understanding of digital marketing fundamentals.",
      "Comfort with analytics tools such as Google Analytics.",
      "Clear writing and strong spreadsheet skills.",
      "Curiosity about customer behaviour and conversion.",
      "Ability to manage multiple small tasks without losing detail.",
    ],
    preferred: [
      "Hands-on exposure to Google Ads or Meta Ads.",
      "Familiarity with SEO tools.",
      "Basic SQL or dashboard experience.",
      "Experience marketing a local service or consumer product.",
    ],
    learn: [
      "How a campaign is planned, launched, measured, and improved.",
      "How to read analytics without fooling yourself.",
      "How acquisition, retention, and service quality connect.",
      "How to work with a brand across multiple channels.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "business-development-intern",
    title: "Business Development Intern",
    department: "Business",
    category: "business-operations",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Find, evaluate, and help close opportunities that grow SAMONA's network.",
    summary: "You will work with the business team to identify growth opportunities, research markets, and build relationships with partners and professional networks. The work is part research, part communication, and part follow-through.",
    responsibilities: [
      "Research market categories, neighbourhoods, and partnership opportunities.",
      "Build outreach lists and conduct structured follow-ups.",
      "Prepare concise proposals, presentations, and internal recommendations.",
      "Track conversations and pipeline activity accurately.",
      "Work with operations to make sure new partnerships start well.",
    ],
    skills: [
      "Strong written and verbal communication.",
      "Comfort with research, spreadsheets, and presentations.",
      "Confidence reaching out to new people professionally.",
      "Organised follow-through and attention to detail.",
      "An interest in how local service businesses work.",
    ],
    preferred: [
      "Prior sales, partnerships, or business development exposure.",
      "Experience with a CRM or pipeline tool.",
      "Fluency in Telugu, Hindi, and English.",
      "A genuine interest in startups and local commerce.",
    ],
    learn: [
      "How to qualify an opportunity before spending time on it.",
      "How to build a pipeline and keep it moving.",
      "How to communicate a value proposition clearly.",
      "How partnerships affect real service operations.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "operations-intern",
    title: "Operations Intern",
    department: "Operations",
    category: "business-operations",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Keep the service experience reliable, from partner onboarding to customer resolution.",
    summary: "You will work at the centre of SAMONA's service operations, helping customers and professionals get to a good outcome. This role is for someone who likes solving messy real-world problems, improving processes, and seeing the impact of their work quickly.",
    responsibilities: [
      "Support day-to-day service operations and partner coordination.",
      "Track service levels and help resolve customer or professional escalations.",
      "Document processes and improve recurring operational workflows.",
      "Analyse operational data and surface patterns the team should act on.",
      "Coordinate with field teams to keep bookings running smoothly.",
    ],
    skills: [
      "Strong organisation and follow-through.",
      "Comfort with spreadsheets and operational data.",
      "Calm, clear communication in time-sensitive situations.",
      "Practical problem-solving and attention to detail.",
      "Willingness to learn the service categories from the ground up.",
    ],
    preferred: [
      "Prior operations, customer support, or field coordination experience.",
      "Basic SQL or reporting experience.",
      "Understanding of local service businesses.",
      "Fluency in Telugu, Hindi, and English.",
    ],
    learn: [
      "How to design an operational process that holds up under pressure.",
      "How to use data to find the real bottleneck.",
      "How to resolve escalations without losing the relationship.",
      "How service quality shapes growth.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "human-resources-intern",
    title: "Human Resources Intern",
    department: "Human Resources",
    category: "business-operations",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Help build a thoughtful, high-trust experience for the people who build SAMONA.",
    summary: "You will support recruitment, onboarding, and people operations as SAMONA grows. This role needs someone who is organised, discreet, and genuinely interested in how teams work well together.",
    responsibilities: [
      "Support recruitment coordination, application screening, and interview scheduling.",
      "Help create a warm, well-organised onboarding experience for new team members.",
      "Maintain people records and recruitment trackers with confidentiality.",
      "Support engagement activities and internal communication.",
      "Research practical improvements to people processes.",
    ],
    skills: [
      "Strong organisation and written communication.",
      "Empathy, discretion, and good judgement with confidential information.",
      "Comfort with Google Workspace or similar tools.",
      "Attention to detail and reliable follow-through.",
      "Genuine interest in people and organisational culture.",
    ],
    preferred: [
      "Coursework or exposure to human resources.",
      "Experience with an applicant tracking system.",
      "Interest in employer branding or campus hiring.",
      "Experience coordinating events or student communities.",
    ],
    learn: [
      "How a hiring process is run from first contact to offer.",
      "How onboarding shapes a new team member's first 90 days.",
      "How to handle people information responsibly.",
      "How culture is built through small, consistent choices.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "content-social-media-intern",
    title: "Content & Social Media Intern",
    department: "Marketing",
    category: "marketing",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Hybrid",
    shortDescription: "Turn what SAMONA is building into clear stories people want to follow.",
    summary: "You will help shape SAMONA's voice across content and social media — from short-form video ideas to customer stories and service education. This role is for someone who writes well, notices what people respond to, and can move from idea to published work.",
    responsibilities: [
      "Write, edit, and publish content across SAMONA's social channels.",
      "Plan a social calendar around product launches, service education, and customer stories.",
      "Collaborate with design and video creators on short-form content.",
      "Support community engagement and respond thoughtfully to comments.",
      "Track content performance and bring back what should be repeated.",
    ],
    skills: [
      "Strong writing and editing in English.",
      "Working knowledge of Instagram, LinkedIn, and short-form video platforms.",
      "Basic design sense; comfort with Canva or similar tools.",
      "Curiosity about customers and local culture.",
      "Ability to publish consistently without losing quality.",
    ],
    preferred: [
      "A portfolio of writing or social content.",
      "Video editing experience with CapCut or Premiere.",
      "Basic SEO understanding.",
      "Fluency in Telugu or Hindi.",
    ],
    learn: [
      "How a brand finds and keeps a distinct voice.",
      "How to plan content around business goals, not just trends.",
      "How to use performance data to improve creative work.",
      "How content and customer experience reinforce each other.",
    ],
    postedAt: "2026-11-10",
    validThrough: "2027-06-30",
    applicationFeePaise: 99900,
    listFeePaise: 149900,
  },
  {
    slug: "payment-flow-test-intern",
    title: "Payment Flow Test Intern (Dummy)",
    department: "QA / Testing",
    category: "technology",
    type: "Internship",
    location: "Vijayawada, India",
    workMode: "Remote",
    shortDescription: "Dummy role for testing the careers application payment flow end-to-end.",
    summary: "This is a temporary dummy internship listing used to verify the careers application and payment flow. It is not a real hiring position. Applications submitted here are for testing only.",
    responsibilities: [
      "Submit a test application to verify the payment flow.",
      "Confirm Razorpay checkout, payment confirmation, and application submission work correctly.",
      "Report any issues found during the test flow.",
    ],
    skills: [
      "Ability to follow test instructions.",
      "Basic familiarity with online payment checkout flows.",
    ],
    preferred: [
      "Internal QA/testing use only.",
    ],
    learn: [
      "How the SAMONA careers payment flow behaves end-to-end.",
    ],
    postedAt: "2026-12-03",
    validThrough: "2027-12-31",
    applicationFeePaise: 100,
    listFeePaise: 100,
  },
];

export const jobFilters = [
  { id: "all", label: "All Positions" },
  { id: "technology", label: "Technology" },
  { id: "design", label: "Design" },
  { id: "marketing", label: "Marketing" },
  { id: "business-operations", label: "Business & Operations" },
] as const;

export type JobFilterId = (typeof jobFilters)[number]["id"];

const categoryLabels: Record<JobCategory, string> = {
  technology: "Technology",
  design: "Design",
  marketing: "Marketing",
  "business-operations": "Business & Operations",
};

export function categoryLabel(category: JobCategory): string {
  return categoryLabels[category];
}

export function getJob(slug: string): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}

export const jobOptions = jobs.map((job) => ({
  slug: job.slug,
  title: job.title,
  department: job.department,
}));
