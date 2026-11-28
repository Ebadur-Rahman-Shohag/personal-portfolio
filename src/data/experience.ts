import type { ExperienceRole } from "../types/portfolio.ts"

export const experience: ExperienceRole[] = [
  {
    id: "junior-software-engineer",
    title: "Junior Software Engineer",
    company: "SJ Innovation LLC",
    location: "Sylhet, Bangladesh · On-site",
    employmentType: "Full-Time",
    dateRange: "Jun 2026 – Present",
    isCurrent: true,
    bullets: [
      "Building and maintaining full-stack features across client-facing web apps — UI, APIs, and data layers.",
      "Working with React/Next.js on the frontend and Node.js services and databases on the backend.",
      "Collaborating with design and product to ship polished flows and keep day-to-day delivery moving.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
    ],
  },

  {
    id: "frontend-developer",
    title: "Frontend Developer",
    company: "SJ Innovation LLC",
    location: "Sylhet, Bangladesh · On-site",
    employmentType: "Contract",
    dateRange: "Sep 2025 – Jun 2026",
    bullets: [
      "Developed responsive frontend interfaces and reusable UI pieces for production client projects.",
      "Translated designs into accessible, maintainable React components and page layouts.",
      "Partnered with the team to iterate on features, fix bugs, and keep delivery moving across sprints.",
    ],
    technologies: ["React.js", "Next.js", "JavaScript", "CSS", "Git"],
  },
  {
    id: "intern-frontend-developer",
    title: "Intern Frontend Developer",
    company: "SJ Innovation LLC",
    location: "Sylhet, Bangladesh · On-site",
    employmentType: "Internship",
    dateRange: "May 2025 – Sep 2025",
    bullets: [
      "Supported frontend development on live projects while learning the team's stack and workflows.",
      "Implemented UI updates and small features under guidance from senior engineers.",
      "Practiced version control, code review, and collaborative delivery in a production environment.",
    ],
    technologies: ["React.js", "JavaScript", "HTML", "CSS", "Git"],
  },
]
