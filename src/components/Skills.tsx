import {
  Brain,
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
} from "lucide-react"
import { Container } from "@/components/Container"
import { SectionHeader } from "@/components/SectionHeader"
import { skills } from "@/data/skills"
import { cn } from "@/lib/utils"

const iconMap = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  databases: Database,
  tools: Wrench,
  ai: Brain,
} as const

export function Skills() {
  return (
    <section id="skills" className="w-full py-space-3xl lg:py-space-4xl">
      <Container>
        <SectionHeader
          eyebrow="TECHNICAL EXPERTISE"
          title="Technologies I work with"
          description="A disciplined stack honed for scalability, stability, and developer ergonomics across the modern stack."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {skills.map((category) => {
            const Icon = iconMap[category.icon]
            return (
              <article
                key={category.id}
                className="space-y-space-md rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex items-center gap-space-sm">
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-lg text-primary",
                      category.highlight
                        ? "bg-primary/10"
                        : "bg-surface-container-high"
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <h3 className="text-[18px] font-semibold text-on-surface">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={cn(
                        "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-base leading-4 tracking-wide transition-colors",
                        skill.emphasized
                          ? "bg-primary/10 font-medium text-primary hover:bg-primary/15"
                          : "bg-surface-container-low font-normal text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                      )}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
