import commerceImage from "@/assets/projects/commerce.svg"
import designsystemImage from "@/assets/projects/designsystem.svg"
import devpulseImage from "@/assets/projects/devpulse.svg"
import neuraldocImage from "@/assets/projects/neuraldoc.svg"
import statusboardImage from "@/assets/projects/statusboard.svg"
import workflowImage from "@/assets/projects/workflow.svg"
import type { Project } from "@/types/portfolio"

export const projects: Project[] = [
  {
    id: "workflow",
    title: "Enterprise Resource & Workflow Platform",
    category: "Business Applications",
    description:
      "Orchestration dashboard for multi-role approvals. Focused on optimistic updates and a clear permissions model across teams.",
    technologies: ["Next.js", "PostgreSQL", "Supabase", "Tailwind"],
    image: workflowImage,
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
    image: neuraldocImage,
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
    image: devpulseImage,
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
    image: commerceImage,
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
    image: designsystemImage,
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
    image: statusboardImage,
    featured: false,
    caseStudyHref: "/projects/statusboard",
    githubHref: "https://github.com",
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}
