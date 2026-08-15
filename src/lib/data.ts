/**
 * All site content lives in this one file so it can be personalized in a
 * single place. Anything marked `[PLACEHOLDER]` is data I don't have — swap
 * it with your real details before going live.
 */

const location = "[City, Country]";

export const profile = {
  name: "Rushikesh Choudhari",
  role: "Software Developer — Full-Stack, DevOps & AI Systems",
  email: "[YOUR_EMAIL]",
  location,
  tagline:
    "I design, build, deploy, and automate entire systems end-to-end — product UI, APIs, infrastructure, and AI-powered features shipped as one coherent whole.",
  bio: [
    "I'm a software developer who works across the entire stack — from polished frontends and APIs down to containers, CI/CD pipelines, and cloud infrastructure — and, more recently, AI-powered features and agentic workflows built on LLMs.",
    "What drives me is ownership: taking a problem from a rough idea to a deployed, monitored, automated system that quietly does its job. I've spent the last [X] years shipping production software, automating away repetitive work, and treating infrastructure as code.",
    "I care about the details that make software feel engineered rather than thrown together: clean interfaces, deliberate architecture, observable systems, and the boring-but-vital work of making deploys safe and fast.",
  ],
  currently: [
    { label: "Focus", value: "Full-stack products, DevOps, AI tooling" },
    { label: "Status", value: "Open to roles & freelance" },
    { label: "Based in", value: location },
    { label: "Reply time", value: "Within 24h" },
  ],
  social: {
    github: "[YOUR_GITHUB_URL]",
    linkedin: "[YOUR_LINKEDIN_URL]",
    x: "[YOUR_X_URL]",
    resume: "/resume.pdf",
  },
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
];

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  tags: string[];
  highlight?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    blurb:
      "Fast, accessible interfaces with a strong sense of craft — built to load quickly and feel good to use.",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Design Systems",
      "Accessibility",
      "Performance",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    blurb:
      "APIs and services designed for the real world — auth, rate limits, queues, and failure handling done properly.",
    tags: [
      "Node.js",
      "Python",
      "Go",
      "REST",
      "GraphQL",
      "WebSockets",
      "Auth / OAuth",
      "Message Queues",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb:
      "Schema, migrations, and queries that hold up under real load — and stay easy to reason about.",
    tags: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "SQLite",
      "Prisma / Drizzle",
      "Migrations",
      "Backups & Recovery",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    blurb:
      "Shipping isn't done at `git push` — I build pipelines that make deploys boring and rollbacks instant.",
    tags: [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "Nginx",
      "Linux",
      "Cloud (AWS / Vercel / Fly)",
      "Monitoring & Logging",
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    blurb:
      "Native-feeling apps from a shared codebase — stores, builds, and offline behavior all handled.",
    tags: [
      "React Native",
      "Expo",
      "App Store / Play",
      "Push Notifications",
      "Offline Sync",
      "OTA Updates",
    ],
  },
  {
    id: "automation",
    title: "Automation & Integrations",
    blurb:
      "Scripts, bots, and glue code that remove whole categories of manual work from a business.",
    tags: [
      "Python / Shell scripting",
      "Cron & Scheduling",
      "Webhooks",
      "Chat & Discord bots",
      "API Integrations",
      "Workflow Automation",
      "Data ETL",
    ],
  },
  {
    id: "ai",
    title: "AI / LLM Tooling",
    highlight: true,
    blurb:
      "AI features built to ship — not demos. Retrieval, evals, and agentic workflows designed around real constraints like cost and latency.",
    tags: [
      "LLM APIs",
      "RAG pipelines",
      "Embeddings",
      "Function Calling",
      "Agentic Workflows",
      "Prompt Design",
      "Evals & Guardrails",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  tagline: string;
  featured?: boolean;
  variant: "webapp" | "pipeline" | "automation" | "ai" | "mobile";
  problem: string;
  approach: string;
  outcome: string;
  challenge: string;
  tags: string[];
  live: string;
  repo: string;
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    id: "deployboard",
    title: "Deployboard — self-hosted release dashboard",
    category: "Full-Stack + DevOps",
    tagline:
      "A self-hosted dashboard that turns a manual, risky release process into one merge request with runbooks, changelogs, and health checks built in.",
    featured: true,
    variant: "pipeline",
    problem:
      "Releases were a weekly all-hands ritual: [X] hours of checklist-following, SSH-ing into servers, and hoping nothing broke. One bad deploy meant a scramble with no rollback plan.",
    approach:
      "Built the product as three containerized services (web dashboard, API, background worker) with PostgreSQL and Redis. Every service ships via a GitHub Actions pipeline that builds, tests, and rolls out with zero-downtime deploys; the dashboard surfaces pipeline state, runbook steps, and post-deploy health checks.",
    outcome:
      "Releases dropped from [X]h of manual work to a single merged PR. Rollbacks became instant, and release-related incidents fell by [X]%.",
    challenge:
      "Zero-downtime deploys for the worker service — solved with a draining mechanism that lets in-flight jobs finish before the new container takes over.",
    tags: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "GitHub Actions",
      "Nginx",
    ],
    live: "[LIVE_DEMO_URL]",
    repo: "[REPO_URL]",
    caseStudy: "[OPTIONAL_CASE_STUDY_URL]",
  },
  {
    id: "opsbot",
    title: "Opsbot — chat-driven ops automation",
    category: "Automation",
    tagline:
      "An ops layer that lets a support team run scheduled, monitored automation jobs straight from chat — no scripts, no spreadsheets.",
    variant: "automation",
    problem:
      "A support team burned [X] hours/week on repetitive data tasks and cross-system updates that were error-prone and had no audit trail.",
    approach:
      "Built a small worker service with a scheduler, webhook listeners, and chat bot interfaces so the team can trigger, schedule, and inspect jobs from Slack/Discord. Every job runs with retries, dry-run mode, audit logs, and failure notifications.",
    outcome:
      "Removed ~[X] hours of weekly manual work, and the error rate on those tasks went to zero because the steps became deterministic and repeatable.",
    challenge:
      "Making destructive jobs safe to trigger from chat — every command runs in a sandboxed job with explicit confirmations for anything that mutates production data.",
    tags: [
      "Python",
      "Node.js",
      "Cron",
      "Webhooks",
      "Bot Framework",
      "PostgreSQL",
    ],
    live: "[LIVE_DEMO_URL]",
    repo: "[REPO_URL]",
  },
  {
    id: "sourcebase",
    title: "Sourcebase — grounded AI knowledge assistant",
    category: "AI / LLM",
    tagline:
      "An AI assistant that answers questions about a company's docs with citations — RAG, function calling, and evals so it stays honest.",
    variant: "ai",
    problem:
      "Answers lived across [X] documents and tools; finding the right one took minutes of searching, and tribal knowledge went nowhere when people left.",
    approach:
      "Built a RAG pipeline over the corpus with embeddings and hybrid search, wired to function calling so the assistant can act (look up records, trigger workflows) rather than just chat. Instrumented an eval suite that scores answer quality on every deploy.",
    outcome:
      "Users get a correct, cited answer in seconds instead of [X] minutes of searching. The system answers within its knowledge boundary — and says so when it doesn't know.",
    challenge:
      "Keeping the model honest — a citation layer forces every answer to reference source documents, and a regression eval suite blocks deploys that degrade answer quality.",
    tags: ["LLM APIs", "RAG", "Embeddings", "Function Calling", "Evals"],
    live: "[LIVE_DEMO_URL]",
    repo: "[REPO_URL]",
  },
  {
    id: "trailsync",
    title: "Trailsync — offline-first hiking log",
    category: "Mobile",
    tagline:
      "A React Native app for logging hikes that works fully offline and syncs across devices with no data loss — shipped to both stores.",
    variant: "mobile",
    problem:
      "Trail logging happened on phones in the middle of nowhere — no signal, and the existing tools either lost data or required connectivity.",
    approach:
      "Built the app with React Native and Expo using a local-first data model that syncs to the backend when connectivity returns. Automated store builds and staged rollouts through a CI pipeline.",
    outcome:
      "Shipped to [App Store] and [Google Play] with a sync architecture that merges edits across [X] devices without losing a single log entry.",
    challenge:
      "Conflict-free offline sync — solved with per-record version vectors so concurrent edits merge deterministically instead of clobbering each other.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Offline Sync",
      "Push Notifications",
    ],
    live: "[STORE_LINK_OR_DEMO]",
    repo: "[REPO_URL]",
  },
];

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    id: "exp-1",
    role: "[Role — e.g. Senior Software Engineer]",
    company: "[Company]",
    period: "[Start year] — Present",
    current: true,
    bullets: [
      "[What did you build? Describe the system and its scope.]",
      "[Impact: e.g. cut deploy time by X%, reduced incidents, shipped feature.]",
      "[Leadership: mentoring, architecture decisions, setting up tooling.]",
    ],
  },
  {
    id: "exp-2",
    role: "[Role]",
    company: "[Company]",
    period: "[Year] — [Year]",
    bullets: [
      "[What did you build? Describe the system and its scope.]",
      "[Impact: quantifiable outcome where possible.]",
      "[Team: size, cross-functional collaboration, ownership.]",
    ],
  },
  {
    id: "exp-3",
    role: "[Role]",
    company: "[Company]",
    period: "[Year] — [Year]",
    bullets: [
      "[What did you build? Describe the system and its scope.]",
      "[Impact: quantifiable outcome where possible.]",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Design",
    body: "Clarify the problem before writing code — requirements, constraints, and the shape of a good outcome. Right-sized, not over-engineered.",
  },
  {
    step: "02",
    title: "Build",
    body: "Clean, tested, reviewed code. The kind you can hand to someone in six months and they won't want to rewrite.",
  },
  {
    step: "03",
    title: "Deploy",
    body: "Containerized, CI/CD-driven releases with zero-downtime deploys and instant rollbacks. Shipping becomes boring — on purpose.",
  },
  {
    step: "04",
    title: "Automate",
    body: "Eliminate the repetitive parts — builds, tests, releases, ops tasks — so humans only touch the work that needs judgment.",
  },
  {
    step: "05",
    title: "Monitor",
    body: "Logs, metrics, and alerting that tell you what's actually happening in production — before your users do.",
  },
];

export type Note = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  href: string;
};

export const notes: Note[] = [
  {
    id: "note-1",
    title: "[Note title — e.g. Making deploys boring]",
    excerpt:
      "[A real technical write-up about something you've shipped. Two or three sentences of actual substance beats a paragraph of filler.]",
    date: "[Month YYYY]",
    readTime: "[X] min read",
    href: "[POST_URL_OR_SLUG]",
  },
  {
    id: "note-2",
    title: "[Note title — e.g. Grounding LLMs without a PhD]",
    excerpt:
      "[Write about the approach that worked, the failure mode that surprised you, and what you'd do differently.]",
    date: "[Month YYYY]",
    readTime: "[X] min read",
    href: "[POST_URL_OR_SLUG]",
  },
  {
    id: "note-3",
    title: "[Note title — e.g. A CI/CD setup I'm proud of]",
    excerpt:
      "[Include the concrete trade-offs: what you automated, what you intentionally left manual, and why.]",
    date: "[Month YYYY]",
    readTime: "[X] min read",
    href: "[POST_URL_OR_SLUG]",
  },
];

export const siteConfig = {
  title: "Rushikesh Choudhari — Software Developer",
  description:
    "Full-stack developer building and shipping complete systems end-to-end — web, mobile, DevOps, and AI-powered features.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "[https://your-domain.com]",
};
