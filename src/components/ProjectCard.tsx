import { ArrowUpRight, Code2, ExternalLink } from "lucide-react"
import { Link } from "react-router"
import type { Project } from "@/types/portfolio"

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-surface-container bg-surface-container-lowest shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-outline-variant hover:shadow-md">
      <div className="h-44 w-full overflow-hidden bg-surface-container sm:h-48">
        <img
          src={project.image}
          alt=""
          className="size-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
        <div className="space-y-space-sm">
          <p className="font-mono text-label-mono-sm text-muted-foreground">
            {project.category}
          </p>
          <h3 className="text-headline-sm font-bold text-on-surface">
            {project.title}
          </h3>
          <p className="text-body-sm leading-relaxed text-on-surface-variant">
            {project.description}
          </p>
          <p className="pt-space-xs font-mono text-label-mono-sm text-muted-foreground">
            {project.technologies.join(" · ")}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-surface-container pt-space-md">
          <Link
            to={project.caseStudyHref}
            className="group inline-flex items-center gap-1 text-body-sm font-semibold text-primary hover:text-primary-container"
          >
            Case study
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </Link>
          <div className="flex items-center gap-space-sm">
            <a
              href={project.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-label-mono-sm font-medium text-on-surface transition-colors hover:text-primary"
            >
              <Code2 className="size-4" />
              GitHub
            </a>
            {project.liveDemoHref && project.liveDemoHref !== "#" ? (
              <a
                href={project.liveDemoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-label-mono-sm font-medium text-on-surface transition-colors hover:text-primary"
              >
                <ExternalLink className="size-4" />
                Live Demo
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
