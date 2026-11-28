import { AboutVisual } from "@/components/AboutVisual"
import { Container } from "@/components/Container"
import { about } from "@/data/about"

export function About() {
  return (
    <section
      id="about"
      className="w-full border-b border-surface-container bg-surface-container-low py-space-3xl lg:py-space-4xl"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-space-2xl lg:grid-cols-12 lg:gap-x-space-4xl">
          <div className="lg:col-span-5">
            <AboutVisual />
          </div>

          <div className="flex flex-col lg:col-span-7">
            <h2 className="text-headline-lg font-bold tracking-tight text-on-surface">
              {about.title}
            </h2>
            <div className="mt-space-sm mb-space-lg h-px w-full bg-surface-container" />
            <div className="space-y-space-md text-body-base leading-relaxed text-on-surface-variant">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
