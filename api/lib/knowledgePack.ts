import { about } from "../../src/data/about.js"
import { caseStudies } from "../../src/data/caseStudies.js"
import { experience } from "../../src/data/experience.js"
import { projectSummaries } from "../../src/data/projectSummaries.js"
import { site } from "../../src/data/site.js"
import { skills } from "../../src/data/skills.js"

export function buildAssistantKnowledgePack(): string {
  const identity = [
    `# Portfolio knowledge: ${site.name}`,
    `Role: ${site.role}`,
    `Email: ${site.email}`,
    `Location: ${site.location}`,
    `Tagline: ${site.tagline}`,
    `Availability: ${site.availabilityContact}`,
    `GitHub: ${site.githubHandle}`,
    `LinkedIn: ${site.linkedinHandle}`,
    `How to hire: Email ${site.email} or use the contact form on this portfolio.`,
  ].join("\n")

  const aboutSection = [
    "## About",
    ...about.paragraphs,
    `Core focuses: ${site.coreFocuses.join(", ")}`,
  ].join("\n")

  const experienceSection = [
    "## Experience",
    ...experience.map((role) => {
      const lines = [
        `### ${role.title} — ${role.company}`,
        `${role.dateRange} · ${role.employmentType} · ${role.location}`,
        ...role.bullets.map((bullet) => `- ${bullet}`),
        `Technologies: ${role.technologies.join(", ")}`,
      ]
      return lines.join("\n")
    }),
  ].join("\n\n")

  const projectsSection = [
    "## Projects",
    ...projectSummaries.map((project) => {
      const study = caseStudies.find((item) => item.projectId === project.id)
      const lines = [
        `### ${project.title}`,
        `Category: ${project.category}`,
        project.description,
        `Technologies: ${project.technologies.join(", ")}`,
      ]
      if (study) {
        lines.push(
          `Overview: ${study.overview}`,
          `Role: ${study.role}`,
          `Highlights: ${study.highlights.join("; ")}`,
        )
      }
      return lines.join("\n")
    }),
  ].join("\n\n")

  const skillsSection = [
    "## Skills",
    ...skills.map((category) => {
      const names = category.skills.map((skill) => skill.name).join(", ")
      return `- ${category.title}: ${names}`
    }),
  ].join("\n")

  return [identity, aboutSection, experienceSection, projectsSection, skillsSection].join(
    "\n\n",
  )
}
