import type { SkillCategory } from "../types/portfolio.ts"

export const skills: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "languages",
    skills: [
      { name: "JavaScript", emphasized: true },
      { name: "TypeScript", emphasized: true },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "frontend",
    skills: [
      { name: "React", emphasized: true },
      { name: "Next.js", emphasized: true },
      { name: "Tailwind CSS", emphasized: true },
      { name: "State Management", emphasized: true },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "backend",
    skills: [
      { name: "Node.js", emphasized: true },
      { name: "Express.js", emphasized: true },
      { name: "REST APIs", emphasized: true },
      { name: "GraphQL" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "databases",
    skills: [
      { name: "PostgreSQL", emphasized: true },
      { name: "MongoDB", emphasized: true },
      { name: "Supabase", emphasized: true },
      { name: "Redis" },
    ],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    icon: "tools",
    skills: [
      { name: "Git / GitHub", emphasized: true },
      { name: "Docker", emphasized: true },
      { name: "AWS" },
      { name: "Linux" },
      { name: "Cursor IDE", emphasized: true },
    ],
  },
  {
    id: "ai",
    title: "AI & Frontier",
    icon: "ai",
    highlight: true,
    skills: [
      { name: "Generative AI", emphasized: true },
      { name: "LLMs", emphasized: true },
      { name: "RAG", emphasized: true },
      { name: "AI Agents" },
      { name: "MCP" },
    ],
  },
]
