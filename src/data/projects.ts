import commerceImage from "@/assets/projects/commerce.svg"
import designsystemImage from "@/assets/projects/designsystem.svg"
import devpulseImage from "@/assets/projects/devpulse.svg"
import neuraldocImage from "@/assets/projects/neuraldoc.svg"
import statusboardImage from "@/assets/projects/statusboard.svg"
import workflowImage from "@/assets/projects/workflow.svg"
import { projectSummaries } from "@/data/projectSummaries"
import type { Project } from "@/types/portfolio"

const projectImages: Record<string, string> = {
  workflow: workflowImage,
  neuraldoc: neuraldocImage,
  devpulse: devpulseImage,
  commerce: commerceImage,
  designsystem: designsystemImage,
  statusboard: statusboardImage,
}

export const projects: Project[] = projectSummaries.map((summary) => {
  const image = projectImages[summary.id]
  if (!image) {
    throw new Error(`Missing project image for id: ${summary.id}`)
  }
  return { ...summary, image }
})

export const featuredProjects = projects.filter((project) => project.featured)

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}
