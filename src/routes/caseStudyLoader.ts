import { data, type LoaderFunctionArgs } from "react-router"
import { getCaseStudyById } from "@/data/caseStudies"
import { getProjectById } from "@/data/projects"
import type { CaseStudy, Project } from "@/types/portfolio"

export type CaseStudyLoaderData = {
  project: Project
  caseStudy: CaseStudy
}

export async function caseStudyLoader({
  params,
}: LoaderFunctionArgs): Promise<CaseStudyLoaderData> {
  const id = params.id
  if (!id) {
    throw data("Not Found", { status: 404 })
  }

  const project = getProjectById(id)
  const caseStudy = getCaseStudyById(id)

  if (!project || !caseStudy) {
    throw data("Not Found", { status: 404 })
  }

  return { project, caseStudy }
}
