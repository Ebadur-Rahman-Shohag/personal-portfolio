import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"
import { Container } from "@/components/Container"
import { ProjectCard } from "@/components/ProjectCard"
import { projects } from "@/data/projects"

export function ProjectsPage() {
  return (
    <section className="w-full py-space-3xl lg:py-space-4xl">
      <Container>
        <div className="mb-space-2xl flex flex-col items-start gap-space-sm">
          <Link
            to="/#projects"
            preventScrollReset
            className="inline-flex items-center gap-1.5 font-mono text-label-mono-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Back to selected work
          </Link>
          <h1 className="text-headline-lg font-bold tracking-tight text-on-surface">
            All projects
          </h1>
          <p className="max-w-xl text-body-base text-muted-foreground">
            The full catalog — featured work plus additional builds and
            experiments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-space-xl md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  )
}
