import { useRef } from "react"
import { Container } from "@/components/Container"
import { SectionHeader } from "@/components/SectionHeader"
import { experience } from "@/data/experience"
import { useExperienceTimeline } from "@/hooks/useExperienceTimeline"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { cn } from "@/lib/utils"

export function Experience() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const timelineRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const markerRefs = useRef<(HTMLDivElement | null)[]>([])

  const { progress, activeIndex } = useExperienceTimeline({
    containerRef: timelineRef,
    trackRef,
    itemRefs: markerRefs,
    itemCount: experience.length,
    enabled: !prefersReducedMotion,
  })

  return (
    <section id="experience" className="w-full py-space-3xl lg:py-space-4xl">
      <Container>
        <SectionHeader
          eyebrow="EXPERIENCE"
          title="My professional journey"
          description="A track record of engineering scalable digital products and collaborating with cross-functional technical teams."
        />

        <div
          ref={timelineRef}
          className="relative space-y-space-2xl pl-6 md:pl-10"
        >
          <div
            ref={trackRef}
            className="absolute top-3 bottom-6 left-2.5 w-0.5 bg-surface-container-highest md:left-4"
          />
          <div
            className="absolute top-3 bottom-6 left-2.5 w-0.5 origin-top bg-primary md:left-4"
            style={{ transform: `scaleY(${progress})` }}
            aria-hidden
          />

          {experience.map((role, index) => {
            const isActive = index === activeIndex
            const isReached = index <= activeIndex

            return (
              <div key={role.id} className="relative">
                <div
                  ref={(node) => {
                    markerRefs.current[index] = node
                  }}
                  className={cn(
                    "absolute -left-6 top-1.5 flex h-5 w-5 items-center justify-center rounded-full transition-colors duration-200 md:-left-10",
                    isActive
                      ? "bg-primary ring-4 ring-primary/20"
                      : isReached
                        ? "bg-primary"
                        : "bg-surface-container-highest"
                  )}
                >
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors duration-200",
                      isActive
                        ? "bg-primary-foreground"
                        : isReached
                          ? "bg-primary-foreground"
                          : "bg-outline"
                    )}
                  />
                </div>

                <article
                  className={cn(
                    "rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm transition-[opacity,transform,box-shadow] duration-300 hover:shadow-md",
                    prefersReducedMotion || isReached
                      ? "translate-y-0 opacity-100"
                      : "translate-y-2 opacity-50"
                  )}
                >
                  <div className="flex flex-col justify-between gap-2 pb-space-xs sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-space-xs">
                      {role.isCurrent ? (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-label-mono-sm font-semibold text-primary">
                          Present / Current
                        </span>
                      ) : null}
                      <span className="text-caption text-muted-foreground">
                        {role.employmentType}
                      </span>
                    </div>
                    <span className="font-mono text-label-mono text-muted-foreground">
                      {role.dateRange}
                    </span>
                  </div>

                  <div className="pt-space-xs">
                    <h3 className="text-headline-sm text-on-surface">
                      {role.title}
                    </h3>
                    <p className="text-body-base font-medium text-primary">
                      {role.company} ·{" "}
                      <span className="font-normal text-muted-foreground">
                        {role.location}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-space-sm list-inside list-disc space-y-space-xs text-body-sm text-on-surface-variant">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-space-xs pt-space-md">
                    {role.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-surface-container px-2.5 py-1 font-mono text-label-mono-sm text-on-surface"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
