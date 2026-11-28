import { ArrowDown, ArrowRight, Download, Mail } from "lucide-react"
import { Container } from "@/components/Container"
import { HeroSystemDiagram } from "@/components/HeroSystemDiagram"
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons"
import { Button } from "@/components/ui/button"
import { site } from "@/data/site"
import { socialLinks } from "@/data/site"
import { scrollToHash } from "@/lib/scroll"

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-surface-container-low py-space-3xl lg:py-space-4xl">
      <Container>
        <div className="grid grid-cols-1 items-center gap-space-2xl lg:grid-cols-12 lg:gap-x-space-4xl lg:gap-y-space-2xl">
          <div className="flex flex-col items-start space-y-space-md lg:col-span-6">
            <div className="space-y-space-xs">
              <p className="text-body-base font-medium text-muted-foreground">
                {site.heroGreeting}
              </p>
              <h1 className="text-display-hero-mobile font-bold tracking-tighter text-on-surface md:text-display-hero">
                {site.name}
              </h1>
              <p className="text-headline-md font-semibold tracking-tight text-primary">
                {site.role}
              </p>
            </div>

            <p className="max-w-xl pt-space-xs text-body-lg leading-relaxed text-on-surface-variant">
              {site.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <Button
                className="rounded-xl px-space-lg py-3 font-semibold"
                size="lg"
                onClick={() => scrollToHash("#projects")}
              >
                Explore My Work
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-xl border-surface-container bg-surface-container-lowest px-space-lg py-3"
                size="lg"
                onClick={() => {
                  window.open(socialLinks.find((social) => social.id === "resume")?.href, "_blank")
                }}
              >
                <Download className="size-4" />
                Download Resume
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-space-xs">
              <a
                href={`${socialLinks.find((social) => social.id === "github")?.href}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="rounded-lg p-2 text-on-surface transition-all hover:bg-surface-container hover:text-primary"
              >
                <GitHubIcon className="size-5" />
              </a>
              <a
                href={`${socialLinks.find((social) => social.id === "linkedin")?.href}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="rounded-lg p-2 text-on-surface transition-all hover:bg-surface-container hover:text-primary"
              >
                <LinkedInIcon className="size-5" />
              </a>
              <a
                href={`${socialLinks.find((social) => social.id === "email")?.href}`}
                aria-label={`Email ${site.name}`}
                className="rounded-lg p-2 text-on-surface transition-all hover:bg-surface-container hover:text-primary"
              >
                <Mail className="size-5" />
              </a>
            </div>
          </div>

          <div className="relative mt-space-lg flex w-full items-center justify-center lg:col-span-5 lg:col-start-8 lg:mt-0 lg:justify-end">
            <HeroSystemDiagram />
          </div>
        </div>

        <div className="mt-space-2xl flex flex-col items-center justify-between gap-space-md border-t border-surface-container pt-space-md sm:flex-row">
          <div className="flex items-center gap-space-xs font-mono text-label-mono-sm font-medium text-on-surface">
            <ArrowDown className="size-4 animate-bounce text-primary" />
            <span>{site.scrollHint}</span>
          </div>
          <div className="hidden flex-wrap items-center gap-2 sm:flex">
            <span className="font-mono text-label-mono-sm font-medium text-on-surface">
              Core focuses:
            </span>
            {site.coreFocuses.map((focus) => (
              <span
                key={focus}
                className="rounded border border-surface-container bg-surface-container px-2.5 py-1 text-caption font-medium text-on-surface"
              >
                {focus}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
