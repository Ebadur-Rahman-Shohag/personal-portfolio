import { ArrowRight } from "lucide-react"
import { Link } from "react-router"
import { Container } from "@/components/Container"
import { ProjectCard } from "@/components/ProjectCard"
import { featuredProjects } from "@/data/projects"

export function Projects() {
  return (
    <section
      id="projects"
      className="w-full border-b border-surface-container bg-surface-container-low py-space-3xl"
    >
      <Container>
        <div className="mb-space-2xl flex flex-col items-start gap-space-xs">
          <span className="font-mono text-label-mono font-semibold tracking-wider text-primary uppercase">
            SELECTED WORK
          </span>
          <h2 className="text-headline-lg font-bold tracking-tight text-on-surface">
            Projects I&apos;ve worked on
          </h2>
          <p className="max-w-xl text-body-base text-muted-foreground">
            Selected builds across workflows, retrieval, observability, and
            checkout systems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-space-xl md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-space-2xl flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-primary transition-colors hover:text-primary-container"
          >
            View all projects
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
