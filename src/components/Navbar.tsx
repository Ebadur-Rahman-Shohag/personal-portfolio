import { useState } from "react"
import { ArrowRight, Menu } from "lucide-react"
import { useLocation, useNavigate } from "react-router"
import { AvailabilityDot } from "@/components/AvailabilityDot"
import { Container } from "@/components/Container"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navLinks, site } from "@/data/site"
import { useScrollSpy } from "@/hooks/useScrollSpy"
import { scrollToHash } from "@/lib/scroll"
import { cn } from "@/lib/utils"

const sectionIds = navLinks.map((link) => link.id)

export function Navbar() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  const activeId = useScrollSpy(sectionIds, 96, { pathname, hash })
  const [open, setOpen] = useState(false)

  const handleNavigate = (href: string) => {
    scrollToHash(href, {
      navigate: (to) => {
        const hash = to.hash ? `#${to.hash.replace(/^#/, "")}` : undefined
        navigate(
          { pathname: to.pathname, hash },
          // Keep scroll until ScrollManager jumps — avoids a top flash
          // before home sections mount on cross-route hash navigations.
          { preventScrollReset: Boolean(hash) }
        )
      },
    })
    setOpen(false)
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-surface-container bg-surface/90 shadow-sm backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <button
          type="button"
          className="group flex items-center gap-space-sm"
          onClick={() => handleNavigate("#")}
        >
          <img
            src={site.monogramUrl}
            alt=""
            className="h-8 w-auto object-contain"
          />
          <span className="text-headline-sm font-bold tracking-tight text-on-surface transition-colors group-hover:text-primary">
            {site.name}
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-full bg-surface-container-low px-2 py-1 shadow-sm lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigate(link.href)}
                className={cn(
                  "rounded-full px-3 py-1 text-body-sm font-medium transition-all",
                  isActive
                    ? "bg-surface-container-lowest px-3.5 font-semibold text-primary shadow-sm"
                    : "text-on-surface hover:text-primary"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-space-sm">
          <ThemeToggle />

          <Button
            className="hidden rounded-xl px-4 py-2 sm:inline-flex"
            onClick={() => handleNavigate("#contact")}
          >
            Let&apos;s Talk
            <ArrowRight className="size-4" />
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle>{site.name}</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-2 px-4 pb-4">
                <div className="mb-2 flex items-center gap-2 rounded-xl border border-surface-container bg-surface-container-low px-3 py-2">
                  <AvailabilityDot />
                  <span className="font-mono text-label-mono-sm text-on-surface">
                    {site.availabilityShort}
                  </span>
                </div>
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavigate(link.href)}
                    className={cn(
                      "rounded-xl px-3 py-2.5 text-left text-body-sm font-medium transition-colors",
                      activeId === link.id
                        ? "bg-primary/10 text-primary"
                        : "text-on-surface hover:bg-surface-container-low"
                    )}
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  className="mt-2 rounded-xl"
                  onClick={() => handleNavigate("#contact")}
                >
                  Let&apos;s Talk
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
