import type { CaseStudy } from "../types/portfolio.ts"

export const caseStudies: CaseStudy[] = [
  {
    projectId: "workflow",
    overview:
      "An orchestration dashboard for multi-role approvals — optimistic updates, clear permissions, and a UI teams can trust under load.",
    problem:
      "Approval work was scattered across spreadsheets, chat threads, and ad-hoc forms. Roles overlapped, status was hard to audit, and slow round-trips made the UI feel unreliable when several people acted on the same request.",
    approach:
      "Model requests as a state machine with role-scoped transitions. Ship optimistic UI for common actions, reconcile against server truth, and surface permission denials inline instead of silent failures. Persist workflow history so reviewers can reconstruct who changed what and when.",
    role:
      "Owned the Next.js app shell, approval board interactions, and the permissions model that maps roles to allowed transitions. Collaborated on schema and Supabase policies for multi-tenant isolation.",
    highlights: [
      "Optimistic updates with rollback on conflict",
      "Role-based transition guards enforced in UI and API",
      "Audit-friendly history of approvals and rejections",
      "PostgreSQL + Supabase for shared state across teams",
    ],
    technologies: ["Next.js", "PostgreSQL", "Supabase", "Tailwind"],
  },
  {
    projectId: "neuraldoc",
    overview:
      "A RAG application that indexes PDFs and internal wikis, then answers with hybrid search and chunk reranking grounded in source documents.",
    problem:
      "Internal knowledge lived in PDFs and wikis that search could not answer well. Keyword lookup missed context; naive LLM prompts hallucinated when sources were incomplete or poorly chunked.",
    approach:
      "Ingest documents into a vector store with sensible chunking, combine dense and sparse retrieval, then rerank candidates before generation. Cite source chunks in the response so readers can verify claims against the original material.",
    role:
      "Designed the FastAPI retrieval pipeline, LangChain orchestration, and the grounding/citation path. Tuned chunk size and reranking so answers stayed useful without inventing facts.",
    highlights: [
      "Hybrid search over PDF and wiki corpora",
      "Chunk reranking before answer generation",
      "Responses tied back to source passages",
      "FastAPI service boundary for indexing and query",
    ],
    technologies: ["Python / FastAPI", "LangChain", "OpenAI API", "Vector DB"],
  },
  {
    projectId: "devpulse",
    overview:
      "A lightweight telemetry daemon and viewer for container clusters — binary WebSockets for low-overhead, sub-second alerts.",
    problem:
      "Cluster metrics arrived late or through heavyweight agents. Operators needed near-real-time signals without drowning the network or the UI in noisy polling.",
    approach:
      "Run a small daemon beside containers, stream binary metric frames over WebSockets, and render a focused viewer for alerts and trends. Prefer push over poll so latency stays low when something degrades.",
    role:
      "Built the Node/TypeScript daemon protocol, WebSocket framing, and the TypeScript viewer. Dockerized the agent so it could ship with the same image used in local and staging clusters.",
    highlights: [
      "Binary WebSocket frames for compact telemetry",
      "Sub-second alert path for critical thresholds",
      "Docker-friendly daemon packaging",
      "Viewer tuned for operators, not dashboards of everything",
    ],
    technologies: ["Node.js", "WebSockets", "TypeScript", "Docker"],
  },
  {
    projectId: "commerce",
    overview:
      "A modular cart and payment pipeline with Redis locks so stock stays reserved correctly during flash checkout sessions.",
    problem:
      "Flash sales oversold inventory when concurrent checkouts raced. Cart and payment steps were tightly coupled, which made retries and partial failures hard to reason about.",
    approach:
      "Split cart, reservation, and payment into clear stages. Use Redis locks around stock reservation with short TTLs, release on failure, and keep Stripe as the payment authority. Design the Express API so each stage can retry without double-charging.",
    role:
      "Implemented the React checkout UI, Express reservation endpoints, and Redis lock helpers. Coordinated Stripe payment intents with reservation lifecycle so stock and payment stayed consistent.",
    highlights: [
      "Redis locks for flash-sale stock reservation",
      "Staged cart → reserve → pay pipeline",
      "Stripe-backed payment intents with safe retries",
      "Modular Express handlers for each checkout stage",
    ],
    technologies: ["React", "Stripe API", "Redis", "Express"],
  },
  {
    projectId: "designsystem",
    overview:
      "A shared React component library and design tokens used across product surfaces — accessibility and consistent density first.",
    problem:
      "Product UIs drifted: spacing, type, and interaction patterns differed by team. Accessibility fixes were reapplied per app instead of landing once in a shared kit.",
    approach:
      "Extract tokens and primitives into a Storybook-documented library. Standardize density and focus behavior, then adopt components incrementally so apps converge without a big-bang rewrite.",
    role:
      "Authored core React/TypeScript components, Tailwind token wiring, and Storybook coverage for the highest-traffic patterns. Partnered with product teams on adoption and a11y regressions.",
    highlights: [
      "Shared tokens for color, type, and spacing",
      "Accessible primitives with consistent focus styles",
      "Storybook as the contract for consumers",
      "Incremental adoption across product surfaces",
    ],
    technologies: ["React", "TypeScript", "Storybook", "Tailwind"],
  },
  {
    projectId: "statusboard",
    overview:
      "Public and internal status boards with component health, an incident timeline, and subscriber notifications.",
    problem:
      "Incidents were communicated inconsistently — Slack threads for some audiences, outdated status pages for others. Subscribers lacked a single timeline of what broke and what recovered.",
    approach:
      "Model components and incidents in PostgreSQL, render public and internal boards from the same source of truth, and notify subscribers when status changes. Keep the timeline append-only so history stays trustworthy.",
    role:
      "Built the Next.js boards, Node APIs for incident updates, and Redis-backed notification fan-out. Focused the UI on health, timeline clarity, and low-noise updates.",
    highlights: [
      "Shared data model for public and internal views",
      "Append-only incident timeline",
      "Subscriber notifications on status changes",
      "PostgreSQL persistence with Redis for fan-out",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
  },
]

export function getCaseStudyById(projectId: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.projectId === projectId)
}
