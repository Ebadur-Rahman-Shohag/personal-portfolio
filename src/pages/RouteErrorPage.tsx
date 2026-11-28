import { isRouteErrorResponse, Link, useRouteError } from "react-router"
import { Container } from "@/components/Container"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

export function RouteErrorPage() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  const title = isNotFound ? "Page not found" : "Something went wrong"
  const description = isNotFound
    ? "That URL isn’t part of this portfolio. Head back home to keep browsing."
    : "An unexpected error stopped this page from loading. Try returning home."

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <main className="flex flex-1 items-center py-space-3xl">
        <Container className="flex max-w-xl flex-col items-start gap-space-md">
          <p className="font-mono text-label-mono font-semibold tracking-wider text-primary uppercase">
            {isNotFound ? "404" : "Error"}
          </p>
          <h1 className="text-headline-lg font-bold tracking-tight text-on-surface">
            {title}
          </h1>
          <p className="text-body-base leading-relaxed text-on-surface-variant">
            {description}
          </p>
          <Link
            to="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-space-sm rounded-xl px-space-lg"
            )}
          >
            Back to home
          </Link>
          <p className="pt-space-lg text-caption text-muted-foreground">
            {site.name} · {site.role}
          </p>
        </Container>
      </main>
    </div>
  )
}
