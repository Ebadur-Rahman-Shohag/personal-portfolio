export type ProjectSummary = {
  id: string
  title: string
  category: string
  description: string
  technologies: string[]
  featured: boolean
  caseStudyHref: string
  githubHref: string
  liveDemoHref?: string
}

export const projectSummaries: ProjectSummary[] = [
  {
    id: "workflow",
    title: "Enterprise Resource & Workflow Platform",
    category: "Business Applications",
    description:
      "Orchestration dashboard for multi-role approvals. Focused on optimistic updates and a clear permissions model across teams.",
    technologies: ["Next.js", "PostgreSQL", "Supabase", "Tailwind"],
    featured: true,
    caseStudyHref: "/projects/workflow",
    githubHref: "https://github.com",
  },
  {
    id: "neuraldoc",
    title: "NeuralDoc · Knowledge Retrieval",
    category: "AI-Powered Application",
    description:
      "RAG app for indexing PDFs and internal wikis. Hybrid search with chunk reranking so answers stay grounded in source docs.",
    technologies: ["Python / FastAPI", "LangChain", "OpenAI API", "Vector DB"],
    featured: true,
    caseStudyHref: "/projects/neuraldoc",
    githubHref: "https://github.com",
  },
  {
    id: "devpulse",
    title: "DevPulse · Metrics & Observability",
    category: "Developer Tools",
    description:
      "Lightweight telemetry daemon and viewer for container clusters. Binary WebSockets for low-overhead, sub-second alerts.",
    technologies: ["Node.js", "WebSockets", "TypeScript", "Docker"],
    featured: true,
    caseStudyHref: "/projects/devpulse",
    githubHref: "https://github.com",
  },
  {
    id: "commerce",
    title: "CommerceEngine · Headless Checkout",
    category: "Full-Stack Web App",
    description:
      "Modular cart and payment pipeline with Redis locks for stock reservation during flash checkout sessions.",
    technologies: ["React", "Stripe API", "Redis", "Express"],
    featured: true,
    caseStudyHref: "/projects/commerce",
    githubHref: "https://github.com",
  },
  {
    id: "designsystem",
    title: "Atlas · Internal Design System",
    category: "Design Systems",
    description:
      "Shared React component library and tokens used across product surfaces. Focused on accessibility and consistent density.",
    technologies: ["React", "TypeScript", "Storybook", "Tailwind"],
    featured: false,
    caseStudyHref: "/projects/designsystem",
    githubHref: "https://github.com",
  },
  {
    id: "statusboard",
    title: "Signalboard · Incident Status Pages",
    category: "Infrastructure",
    description:
      "Public and internal status boards with component health, incident timeline, and subscriber notifications.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
    featured: false,
    caseStudyHref: "/projects/statusboard",
    githubHref: "https://github.com",
  },
]
