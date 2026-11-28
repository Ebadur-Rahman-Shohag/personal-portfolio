import { Mail } from "lucide-react"
import type { ReactNode } from "react"
import { Container } from "@/components/Container"
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons"
import { site, socialLinks } from "@/data/site"

const socialIcons: Record<string, ReactNode> = {
  github: <GitHubIcon className="size-4" />,
  linkedin: <LinkedInIcon className="size-4" />,
  email: <Mail className="size-4" />,
}

export function Footer() {
  return (
    <footer className="mt-space-3xl w-full border-t border-surface-container bg-surface-container-low py-space-2xl">
      <Container>
        <div className="flex flex-col justify-between gap-space-lg pb-space-2xl sm:flex-row sm:items-end">
          <div className="flex min-w-0 flex-1 items-start gap-space-sm pr-space-lg">
            <img
              src={site.monogramUrl}
              alt=""
              className="mt-0.5 h-7 w-auto shrink-0 object-contain"
            />
            <div className="flex min-w-0 flex-col gap-space-sm">
              <span className="text-headline-sm font-bold text-on-surface">
                {site.name}
              </span>
              <p className="max-w-xl text-body-sm text-on-surface-variant text-pretty">
                {site.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-space-md">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                {...(link.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-space-xs text-body-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
              >
                {socialIcons[link.id]}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-surface-container pt-space-lg">
          <p className="text-caption font-medium text-muted-foreground">
            {site.copyright}
          </p>
        </div>
      </Container>
    </footer>
  )
}
