import type { ExperienceRole } from "@/types/portfolio"

export const experience: ExperienceRole[] = [
  {
    id: "current",
    title: "Senior / Full-Stack Software Engineer",
    company: "[Technology Company / Studio]",
    location: "[City / Remote]",
    employmentType: "Full-Time",
    dateRange: "[Start Date] – Present",
    isCurrent: true,
    bullets: [
      "Architected and scaled distributed backend services processing critical business events with 99.98% uptime.",
      "Engineered low-latency REST and GraphQL APIs, reducing median response times by indexing relational queries.",
      "Spearheaded component library refactoring with type-safe state models across multiple high-traffic client portals.",
      "Championed automated testing suites and CI pipeline validation, cutting regressions prior to deployment.",
    ],
    technologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "mid",
    title: "Software Engineer",
    company: "[Software Engineering Firm]",
    location: "[Location]",
    employmentType: "Full-Time",
    dateRange: "[Dates]",
    bullets: [
      "Collaborated on building microservices underpinning responsive web applications and analytics engines.",
      "Implemented comprehensive database schema migrations and multi-tenant isolation policies in document databases.",
      "Collaborated with design and product leads to ship responsive client applications matching pixel-perfect specs.",
    ],
    technologies: ["Next.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    id: "junior",
    title: "Junior Software Engineer",
    company: "[Tech Solutions / Startup]",
    location: "[Location]",
    employmentType: "Full-Time",
    dateRange: "[Dates]",
    bullets: [
      "Contributed to modular web client interfaces, dashboards, and shared reusable front-end design components.",
      "Assisted in setting up automated GitHub Actions workflows for continuous build testing and lint checking.",
      "Investigated bug triage reports and authored detailed documentation for newly onboarded team members.",
    ],
    technologies: ["JavaScript", "React", "Tailwind CSS", "Git"],
  },
]
