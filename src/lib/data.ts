/**
 * All site content lives in this one file so it can be personalized in a
 * single place. Anything marked `[PLACEHOLDER]` is data I don't have — swap
 * it with your real details before going live.
 */

const location = "Pune, India";

export const profile = {
  name: "Rushikesh Choudhari",
  role: "Software Developer — Full-Stack, DevOps & AI Systems",
  email: "rushikeshchoudhari0374@gmail.com",
  location,
  tagline:
    "A 2025 B.Tech (CS) graduate who builds complete systems end-to-end — from polished frontends and APIs down to DevOps pipelines and AI-powered features.",
  bio: [
    "I'm a 2025 B.Tech (Computer Science) graduate who has spent the last few years learning like a professional — building real products end-to-end rather than just following tutorials. The depth I have today comes from deliberate practice across the full stack: frontend, APIs, databases, infrastructure, and AI tooling.",
    "What drives me is ownership: taking a problem from a rough idea to a deployed, monitored, automated system that quietly does its job. I've built a trading journal web app with authentication, trade tracking, P&L, and emotion logging; a production website for a school; trading automation tooling; and DevOps pipelines — learning to ship clean, maintainable software along the way.",
    "I care about the details that make software feel engineered rather than thrown together: clean interfaces, deliberate architecture, observable systems, and the boring-but-vital work of making deploys safe and fast.",
  ],
  currently: [
    { label: "Focus", value: "Full-stack products, DevOps, AI tooling" },
    { label: "Status", value: "Open to roles & freelance" },
    { label: "Based in", value: location },
    { label: "Reply time", value: "Within 24h" },
  ],
  social: {
    github: "https://github.com/devrushikesh",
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
    id: "trading-journal",
    title: "Trading Journal — track trades, P&L & psychology",
    category: "Full-Stack Web App",
    tagline:
      "A full-stack trading journal where traders log every trade, see their profit/loss, and capture the emotions and psychology behind each decision — with a calendar view to review their history.",
    featured: true,
    variant: "webapp",
    problem:
      "Traders often lose money because they don't review their decisions. Most tracking happens in spreadsheets — no structure, no emotion logging, no easy way to spot repeat mistakes.",
    approach:
      "Built with Next.js and PostgreSQL. Features include sign-up/sign-in, trade logging with profit/loss tracking, fields to record the emotion and psychological state at the time of each trade, and a calendar UI to browse past trades.",
    outcome:
      "A single place to log, review, and learn from every trade — making it easy to spot emotional patterns and repeating mistakes that manual spreadsheets hide.",
    challenge:
      "Designing the data model so a single trade could hold both numbers (entry, exit, P&L) and subjective state (emotions, psychology) without getting messy.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Authentication", "Calendar UI", "Charts"],
    live: "[LIVE_DEMO_URL]",
    repo: "[REPO_URL]",
  },
  {
    id: "little-light-school",
    title: "Little Light English School — school website",
    category: "Web",
    tagline:
      "A live website for Little Light English School — an informative, accessible online presence for the school, deployed to Firebase.",
    variant: "webapp",
    problem:
      "The school had no online presence, making it hard for prospective parents to find information about the school.",
    approach:
      "Designed and built the website with clean, accessible UI, then deployed it to Firebase Hosting so it's live and reachable.",
    outcome:
      "The school now has a live website at little-little-english-school.web.app, giving it a professional, discoverable presence.",
    challenge:
      "Keeping the site lightweight and fast while making it look polished and school-appropriate.",
    tags: ["Web", "Firebase Hosting", "HTML/CSS", "UI Design"],
    live: "https://little-little-english-school.web.app/",
    repo: "[REPO_URL]",
  },
  {
    id: "trading-automation",
    title: "Trading Automation — scripts & bots",
    category: "Automation",
    tagline:
      "Automation tooling around trading — scripts that remove repetitive manual work from market analysis and trade management.",
    variant: "automation",
    problem:
      "Manual, repetitive tasks around trading eat time and introduce errors — watching charts, computing stats, and managing data by hand.",
    approach:
      "Built scripts and small automation tools to collect, process, and analyze market data, and to automate routine trading-related tasks.",
    outcome:
      "Routine trading workflows now run automatically, freeing up time and removing human error from the repetitive parts.",
    challenge:
      "Handling live market data reliably and making the automation robust enough to run unattended.",
    tags: ["Python", "Scripting", "Data Analysis", "Automation"],
    live: "[LIVE_DEMO_URL]",
    repo: "[REPO_URL]",
  },
  {
    id: "devops-projects",
    title: "DevOps — containers, CI/CD & deployments",
    category: "DevOps",
    tagline:
      "Infrastructure and pipeline work — containerized apps, CI/CD, and deployment setups that make shipping safe and repeatable.",
    variant: "pipeline",
    problem:
      "Deploying by hand is slow and fragile. Projects needed repeatable builds, tests, and releases.",
    approach:
      "Set up containerized environments, CI/CD pipelines, and automated deployment flows for the projects I've worked on — treating infrastructure as code.",
    outcome:
      "Deploys became repeatable and boring: build, test, ship — with the ability to roll back quickly when something goes wrong.",
    challenge:
      "Getting pipelines and containers right the first time — small config mistakes cause big failures, so I learned to verify every step.",
    tags: ["Docker", "CI/CD", "GitHub Actions", "Linux", "Nginx"],
    live: "[LIVE_DEMO_URL]",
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
    role: "Independent Developer",
    company: "Self-driven & freelance projects",
    period: "2024 — Present",
    current: true,
    bullets: [
      "Building real products end-to-end on my own — full-stack apps, automation tooling, and DevOps setups.",
      "Shipped a live school website for Little Light English School, deployed on Firebase.",
      "Developed a full-stack trading journal (Next.js + PostgreSQL) and trading automation scripts, working from requirements to deployment without a team.",
    ],
  },
  {
    id: "exp-2",
    role: "B.Tech — Computer Science",
    company: "MIT College of Railway Engineering and Research, Barshi",
    period: "2021 — 2025",
    bullets: [
      "Graduated with a B.Tech in Computer Science (2025 passout).",
      "Learned to code deeply on my own — building projects across frontend, backend, DevOps, and AI tooling that go far beyond coursework.",
      "Took ownership of complete systems: from idea and design through build, deploy, and automation.",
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
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rushikeshchoudhari.dev",
};
