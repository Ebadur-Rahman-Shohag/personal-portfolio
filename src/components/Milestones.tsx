import { useRef, useState } from "react"
import { BookOpen, Trophy, BadgeCheck } from "lucide-react"
import { Container } from "@/components/Container"
import { CredentialLightbox } from "@/components/CredentialLightbox"
import { SectionHeader } from "@/components/SectionHeader"
import { milestones } from "@/data/milestones"

const iconMap = {
  verified: BadgeCheck,
  trophy: Trophy,
  book: BookOpen,
} as const

type ActiveCredential = {
  src: string
  title: string
}

export function Milestones() {
  const [activeCredential, setActiveCredential] =
    useState<ActiveCredential | null>(null)
  const preloadedCredentialsRef = useRef(new Set<string>())

  const preloadCredential = (src?: string) => {
    if (!src || preloadedCredentialsRef.current.has(src)) return
    const image = new Image()
    image.src = src
    preloadedCredentialsRef.current.add(src)
  }

  return (
    <section className="w-full bg-surface-container-low py-space-3xl">
      <Container>
        <SectionHeader
          eyebrow="MILESTONES"
          title="Recognition and achievements"
          description="Professional and personal recognition, awards, and milestones."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {milestones.map((milestone) => {
            const Icon = iconMap[milestone.icon]
            return (
              <article
                key={milestone.id}
                className="flex flex-col justify-between rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm transition-all hover:shadow-md"
              >
                <div className="space-y-space-sm">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="font-mono text-label-mono">
                      {milestone.year}
                    </span>
                    <Icon className="size-5 text-primary" />
                  </div>
                  <h3 className="text-headline-sm font-semibold text-on-surface">
                    {milestone.title}
                  </h3>
                  <p className="text-body-sm font-medium text-primary">
                    {milestone.issuer}
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    {milestone.description}
                  </p>
                </div>
                {milestone.credentialImage ? (
                  <div className="pt-space-md">
                    <button
                      type="button"
                      onMouseEnter={() =>
                        preloadCredential(milestone.credentialImage)
                      }
                      onFocus={() => preloadCredential(milestone.credentialImage)}
                      onClick={() => {
                        const src = milestone.credentialImage
                        if (!src) return
                        setActiveCredential({ src, title: milestone.title })
                      }}
                      className="font-mono text-label-mono-sm font-semibold text-primary transition-colors hover:text-primary-container"
                    >
                      View credential
                    </button>
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
      </Container>

      {activeCredential ? (
        <CredentialLightbox
          src={activeCredential.src}
          title={activeCredential.title}
          onClose={() => setActiveCredential(null)}
        />
      ) : null}
    </section>
  )
}
