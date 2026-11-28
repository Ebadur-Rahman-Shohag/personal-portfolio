import { useLayoutEffect } from "react"
import { Link, useLoaderData } from "react-router"
import { ArrowLeft, Code2, ExternalLink } from "lucide-react"
import { Container } from "@/components/Container"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"
import type { CaseStudyLoaderData } from "@/routes/caseStudyLoader"

export function CaseStudyPage() {
  const { project, caseStudy } = useLoaderData() as CaseStudyLoaderData

  useLayoutEffect(() => {
    const previousTitle = document.title
    document.title = `${project.title} — Case Study · ${site.name}`
    return () => {
      document.title = previousTitle
    }
  }, [project.title])

  const hasLiveDemo =
    Boolean(project.liveDemoHref) && project.liveDemoHref !== "#"

  return (
    <article className="w-full pb-space-3xl lg:pb-space-4xl">
      <Container className="pt-space-3xl lg:pt-space-4xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-label-mono-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          Back to all projects
        </Link>

        <header className="mt-space-xl flex max-w-3xl flex-col gap-space-md">
          <p className="font-mono text-label-mono-sm text-muted-foreground">
            {project.category}
          </p>
          <h1 className="text-headline-lg font-bold tracking-tight text-on-surface">
            {project.title}
          </h1>
          <p className="text-body-base leading-relaxed text-on-surface-variant">
            {caseStudy.overview}
          </p>

          <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
            <a
              href={project.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-xl gap-1.5"
              )}
            >
              <Code2 className="size-4" />
              GitHub
            </a>
            {hasLiveDemo ? (
              <a
                href={project.liveDemoHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-xl gap-1.5"
                )}
              >
                <ExternalLink className="size-4" />
                Live Demo
              </a>
            ) : null}
          </div>
        </header>
      </Container>

      <div className="mt-space-2xl w-full border-y border-surface-container bg-surface-container-high">
        <Container className="py-0">
          <div className="aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
            <img
              src={project.image}
              alt=""
              className="size-full object-cover"
            />
          </div>
        </Container>
      </div>

      <Container className="mt-space-2xl max-w-3xl space-y-space-2xl lg:mt-space-3xl">
        <CaseStudySection title="Problem">{caseStudy.problem}</CaseStudySection>
        <CaseStudySection title="Approach">{caseStudy.approach}</CaseStudySection>
        <CaseStudySection title="Role">{caseStudy.role}</CaseStudySection>

        <section className="space-y-space-sm">
          <h2 className="text-headline-sm font-bold tracking-tight text-on-surface">
            Highlights
          </h2>
          <ul className="list-disc space-y-space-xs pl-5 text-body-base leading-relaxed text-on-surface-variant">
            {caseStudy.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-space-sm border-t border-surface-container pt-space-2xl">
          <h2 className="text-headline-sm font-bold tracking-tight text-on-surface">
            Stack
          </h2>
          <p className="font-mono text-label-mono-sm text-muted-foreground">
            {caseStudy.technologies.join(" · ")}
          </p>
        </section>

        <div className="border-t border-surface-container pt-space-2xl">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-primary transition-colors hover:text-primary-container"
          >
            <ArrowLeft className="size-4" />
            Back to all projects
          </Link>
        </div>
      </Container>
    </article>
  )
}

function CaseStudySection({
  title,
  children,
}: {
  title: string
  children: string
}) {
  return (
    <section className="space-y-space-sm">
      <h2 className="text-headline-sm font-bold tracking-tight text-on-surface">
        {title}
      </h2>
      <p className="text-body-base leading-relaxed text-on-surface-variant">
        {children}
      </p>
    </section>
  )
}
