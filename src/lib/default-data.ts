import type {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from "./types";

export const DEFAULT_PROFILE: ProfileData = {
  name: "Mayur Shinde",
  role: "Full-Stack & AI Engineer",
  tagline: "Engineering resilient Next.js platforms & production AI systems.",
  location: "Pune, India",
  experienceYears: "2+ Years",
  bio: "Full Stack & AI Developer with 2+ years of professional experience building scalable web applications, AI-powered workflows, and multi-tenant SaaS platforms using React.js, Next.js, TypeScript, and Node.js.",
  pitch:
    "At Aloha Technology in Pune, I build production web applications—improving application performance by 30%, implementing JWT/NextAuth/OAuth 2.0 RBAC, integrating Stripe/Twilio/Cloudinary, and cutting CI/CD release turnaround by 20%.",
  avatarUrl: "/images/mayur-hero.png",
  phone: "+91 8855964895",
  email: "mayurshinde4895@gmail.com",
  githubUrl: "https://github.com/mayur4895",
  linkedinUrl: "https://www.linkedin.com/in/webdevelopermayur4895",
  availability: "Open to AI Engineer & Full-Stack Roles",
};

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: "edu-1",
    degree: "MSc in Computer Application",
    institution: "Modern College, Pune",
    period: "Completed",
  },
  {
    id: "edu-2",
    degree: "BSc in Computer Science",
    institution: "TJ College, Khadki, Pune",
    period: "2021 – 2023",
    details: "CGPA: 8.65 • First Rank, Distinction",
  },
];

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "Aloha Technology Pvt. Ltd.",
    role: "Full-Stack Software Engineer",
    period: "Dec 2024 – Present",
    location: "Pune, India",
    summary:
      "Architected and scaled multi-tenant production web applications using Next.js, React, TypeScript, Node.js, PostgreSQL, and MongoDB.",
    highlights: [
      "Profiled slow REST/Next.js endpoints with query logs and EXPLAIN ANALYZE; eliminated N+1 Prisma loops via include/batched IN queries and added composite indexes + cursor pagination.",
      "Implemented JWT & OAuth 2.0 RBAC, plus idempotent Stripe/Twilio/Cloudinary webhook pipelines with raw-body HMAC signature verification.",
      "Automated GitHub Actions CI/CD workflows with dependency caching, parallel lint + tsc --noEmit + test gates, and Prisma migration checks.",
    ],
    metrics: ["+30% App Performance", "-20% CI/CD Turnaround", "Idempotent Webhooks"],
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-quantora",
    title: "Quantora",
    subtitle: "Multi-Tenant Algorithmic Trading SaaS",
    category: "FinTech • Distributed Systems",
    description:
      "A 24/7 algorithmic trading platform with an isolated market scanner worker, AES-256-GCM exchange key vault, and bounded-concurrency fan-out order execution.",
    architecture:
      "Market Feed → Isolated Scanner Worker (12h Dedup) → Signal Queue → Fan-Out Executor (AES-256-GCM + Promise.allSettled + Idempotency Key) → Prisma Ledger & TanStack Query UI",
    highlights: [
      "24/7 isolated scanner monitors multi-symbol candlestick data for supply/demand zone retests with 12-hour signal deduplication.",
      "Computes adaptive leverage from user risk % and stop-loss distance (1:3 SL/TP) and decrypts subscriber API keys strictly in memory.",
      "Dispatches multi-user trades via Promise.allSettled with bounded concurrency and deterministic idempotency keys (signalId:userId).",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "TanStack Query",
      "AES-256-GCM",
    ],
    metrics: "Zero duplicate orders • Bounded fan-out • 24/7 worker",
    liveUrl: "https://deltaflow-ai-three.vercel.app/",
    repoUrl: "https://github.com",
  },
  {
    id: "proj-naukripilot",
    title: "NaukriPilot AI",
    subtitle: "Autonomous Job-Search & Profile Optimization Platform",
    category: "AI Agents • Browser Automation",
    description:
      "Architected NaukriPilot AI, a full-stack autonomous job-search & profile optimization platform built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Query, Express 5, and Node.js SQLite.",
    architecture:
      "Chrome MV3 Bridge (chrome.cookies / chrome.scripting) → Playwright Dual Runtime → ATS Parser & Generator (pdfjs-dist, mammoth, tesseract.js, docx) → Gemini/OpenAI Scorer & SSE Telemetry",
    highlights: [
      "Built a dual automation runtime combining Playwright and a Chrome Manifest V3 Extension Bridge (chrome.cookies, chrome.scripting) to sync authenticated sessions, execute job scans/applications, and automate 3x/day Naukri resume rank bumps and project/education syncing.",
      "Engineered a multi-format resume parser and single-column ATS .pdf/.docx generator (pdfjs-dist, mammoth, tesseract.js OCR, docx) alongside configurable apply filters (> 5 LPA salary parsing, .NET/C# stack exclusions, MNC warm-up holding, and Gemini/OpenAI scoring).",
      "Secured dashboard access and stored credentials with RFC 6238 TOTP 2FA, HMAC-SHA256 1-hour expiring sessions, AES-256-GCM encryption, real-time SSE telemetry, and Docker containerization.",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "shadcn/ui",
      "TanStack Query",
      "Express 5",
      "SQLite",
      "Playwright",
      "Chrome MV3",
      "TOTP 2FA",
      "AES-256-GCM",
      "SSE",
      "Docker",
    ],
    metrics: "3x/day rank bumps • ATS PDF/DOCX • RFC 6238 TOTP 2FA",
    repoUrl: "https://github.com",
  },
];

export const DEFAULT_SKILLS: SkillItem[] = [
  // Frontend
  { id: "sk-1", name: "Next.js 15/16 (App Router & RSC)", category: "Frontend", level: "Production", context: "Server Actions, Streaming Suspense, Caching" },
  { id: "sk-2", name: "React 19", category: "Frontend", level: "Production", context: "Fiber, useTransition, useOptimistic" },
  { id: "sk-3", name: "TypeScript", category: "Frontend", level: "Production", context: "Discriminated Unions, Generics, Zod" },
  { id: "sk-4", name: "Tailwind CSS & shadcn/ui", category: "Frontend", level: "Production", context: "Design systems & responsive UI" },
  { id: "sk-5", name: "TanStack Query", category: "Frontend", level: "Production", context: "Server-state caching & optimistic UI" },
  { id: "sk-6", name: "GSAP & Three.js", category: "Frontend", level: "Interactive", context: "ScrollTrigger choreography & WebGL" },

  // Backend & DBs
  { id: "sk-7", name: "Node.js (libuv, Workers, Streams)", category: "Backend & DBs", level: "Production", context: "SSE streaming, rate limiting, backpressure" },
  { id: "sk-8", name: "PostgreSQL & pgvector", category: "Backend & DBs", level: "Production", context: "HNSW, tsvector, Window Functions, EXPLAIN" },
  { id: "sk-9", name: "Prisma & Drizzle ORM", category: "Backend & DBs", level: "Production", context: "N+1 elimination, migrations, CTEs" },
  { id: "sk-10", name: "MongoDB & SQLite WAL", category: "Backend & DBs", level: "Production", context: "Projections, concurrent worker reads" },
  { id: "sk-11", name: "Redis", category: "Backend & DBs", level: "Production", context: "Token Bucket / Sliding Window & caching" },

  // AI Engineering
  { id: "sk-12", name: "Claude & OpenAI APIs", category: "AI Engineering", level: "Production", context: "SSE streaming, Prompt Caching, Model Routing" },
  { id: "sk-13", name: "RAG & Hybrid Search (RRF)", category: "AI Engineering", level: "Production", context: "Chunking, pgvector + BM25, Cross-Encoder" },
  { id: "sk-14", name: "Zod Structured Outputs", category: "AI Engineering", level: "Production", context: "Constrained decoding & bounded repair" },
  { id: "sk-15", name: "AI Agents & Evals", category: "AI Engineering", level: "Production", context: "ReAct, LangGraph, LLM-as-Judge, Guardrails" },

  // Security & DevOps
  { id: "sk-16", name: "OAuth 2.0 PKCE & JWT RBAC", category: "Security & DevOps", level: "Production", context: "HttpOnly cookies, OWASP Top 10 defense" },
  { id: "sk-17", name: "AES-256-GCM & RFC 6238 TOTP", category: "Security & DevOps", level: "Production", context: "Encrypted key vaults & 2FA replay protection" },
  { id: "sk-18", name: "Playwright & Chrome MV3", category: "Security & DevOps", level: "Production", context: "Session cookie bridge & headless workers" },
  { id: "sk-19", name: "Docker & GitHub Actions", category: "Security & DevOps", level: "Production", context: "Multi-stage builds & automated CI/CD gates" },
];
