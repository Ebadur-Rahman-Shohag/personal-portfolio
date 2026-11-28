import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type TransitionEvent,
} from "react"
import { flushSync } from "react-dom"
import { Quote } from "lucide-react"
import { Container } from "@/components/Container"
import { SectionHeader } from "@/components/SectionHeader"
import { testimonials } from "@/data/testimonials"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import type { Testimonial } from "@/types/portfolio"
import { cn } from "@/lib/utils"

const ADVANCE_MS = 6000
const TRANSITION_MS = 800
const SNAP_FALLBACK_MS = TRANSITION_MS + 100
const MD_QUERY = "(min-width: 768px)"
const SLIDE_EASING = "cubic-bezier(0.25, 1, 0.5, 1)"

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="space-y-space-sm">
        <Quote className="size-7 text-primary" />
        <p className="text-body-base leading-relaxed text-on-surface-variant italic">
          “{item.quote}”
        </p>
      </div>
      <div className="mt-space-md flex items-center gap-space-sm border-t border-surface-container-low pt-space-md">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-mono text-[14px] font-bold text-primary">
          {item.initials}
        </div>
        <div>
          <p className="text-[16px] font-semibold text-on-surface">{item.name}</p>
          <p className="text-caption text-muted-foreground">{item.role}</p>
        </div>
      </div>
    </article>
  )
}

function TestimonialPage({
  items,
  width,
}: {
  items: Testimonial[]
  width: number
}) {
  return (
    <div
      className="grid shrink-0 grid-cols-1 gap-space-lg md:grid-cols-3"
      style={{
        width: width > 0 ? width : "100%",
        flex: width > 0 ? `0 0 ${width}px` : "0 0 100%",
      }}
    >
      {items.map((item) => (
        <TestimonialCard key={item.id} item={item} />
      ))}
    </div>
  )
}

function isTrackTransformEnd(propertyName: string) {
  return propertyName === "transform" || propertyName === "translate"
}

export function Testimonials() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const isDesktop = useMediaQuery(MD_QUERY)
  const pageSize = isDesktop ? 3 : 1
  const pageCount = Math.max(1, Math.ceil(testimonials.length / pageSize))
  const canLoop = pageCount > 1 && !prefersReducedMotion
  const maxSlideIndex = canLoop ? pageCount : pageCount - 1

  const pages = useMemo(() => {
    const chunks: Testimonial[][] = []
    for (let index = 0; index < pageCount; index += 1) {
      const start = index * pageSize
      chunks.push(testimonials.slice(start, start + pageSize))
    }
    return chunks
  }, [pageCount, pageSize])

  const [slideIndex, setSlideIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const [autoplayNonce, setAutoplayNonce] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [minHeight, setMinHeight] = useState(0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)

  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const slideIndexRef = useRef(slideIndex)
  const pageCountRef = useRef(pageCount)
  const canLoopRef = useRef(canLoop)

  slideIndexRef.current = slideIndex
  pageCountRef.current = pageCount
  canLoopRef.current = canLoop

  const paused = hovered || tabHidden
  const effectiveIndex = Math.min(slideIndex, maxSlideIndex)
  const activePage =
    canLoop && effectiveIndex >= pageCount
      ? 0
      : Math.min(effectiveIndex, pageCount - 1)

  const resetAutoplayTimer = () => {
    setAutoplayNonce((current) => current + 1)
  }

  const enableTransitionSoon = () => {
    requestAnimationFrame(() => {
      setTransitionEnabled(true)
    })
    window.setTimeout(() => {
      setTransitionEnabled(true)
    }, 0)
  }

  const snapToStart = () => {
    setTransitionEnabled(false)
    flushSync(() => {
      setSlideIndex(0)
    })
    void trackRef.current?.offsetWidth
    enableTransitionSoon()
  }

  const healSlider = () => {
    setTransitionEnabled(true)
    if (canLoopRef.current && slideIndexRef.current >= pageCountRef.current) {
      snapToStart()
    }
    resetAutoplayTimer()
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const update = () => {
      setViewportWidth(viewport.clientWidth)
      const track = trackRef.current
      if (!track) return
      let tallest = 0
      for (const child of track.children) {
        tallest = Math.max(tallest, (child as HTMLElement).offsetHeight)
      }
      setMinHeight(tallest)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [pages, canLoop])

  useEffect(() => {
    const onVisibilityChange = () => {
      const hidden = document.visibilityState === "hidden"
      setTabHidden(hidden)
      if (!hidden) {
        healSlider()
      }
    }

    setTabHidden(document.visibilityState === "hidden")
    document.addEventListener("visibilitychange", onVisibilityChange)
    window.addEventListener("focus", healSlider)
    window.addEventListener("pageshow", healSlider)

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      window.removeEventListener("focus", healSlider)
      window.removeEventListener("pageshow", healSlider)
    }
  }, [])

  useEffect(() => {
    if (paused || pageCount <= 1) return

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === "hidden") return

      if (prefersReducedMotion) {
        setSlideIndex((current) => (current + 1) % pageCount)
        return
      }

      if (slideIndexRef.current >= pageCount) {
        snapToStart()
        return
      }

      setSlideIndex((current) => current + 1)
    }, ADVANCE_MS)

    return () => window.clearInterval(intervalId)
  }, [pageCount, paused, prefersReducedMotion, autoplayNonce])

  useEffect(() => {
    if (!canLoop || slideIndex !== pageCount) return

    const timeoutId = window.setTimeout(() => {
      if (slideIndexRef.current === pageCount) {
        snapToStart()
      }
    }, SNAP_FALLBACK_MS)

    return () => window.clearTimeout(timeoutId)
  }, [canLoop, pageCount, slideIndex])

  useEffect(() => {
    setTransitionEnabled(false)
    setSlideIndex(0)
    setAutoplayNonce((current) => current + 1)
    enableTransitionSoon()
  }, [pageSize, pageCount])

  const goToPage = (index: number) => {
    if (canLoop && slideIndexRef.current === pageCount && index === 0) {
      snapToStart()
      resetAutoplayTimer()
      return
    }
    setTransitionEnabled(true)
    setSlideIndex(index)
    resetAutoplayTimer()
  }

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== trackRef.current) return
    if (!isTrackTransformEnd(event.propertyName)) return
    if (!canLoop || slideIndexRef.current !== pageCount) return

    snapToStart()
  }

  const shouldAnimate =
    transitionEnabled && !prefersReducedMotion && viewportWidth > 0

  return (
    <section className="w-full py-space-3xl lg:py-space-4xl">
      <Container>
        <SectionHeader
          eyebrow="KIND WORDS"
          title="What people say about working with me"
          description="Perspectives from engineering leads, product partners, and mentors on code discipline and execution."
        />

        <div>
          <div
            ref={viewportRef}
            className="overflow-hidden"
            style={minHeight ? { minHeight } : undefined}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div
              ref={trackRef}
              className="flex"
              style={{
                transform:
                  viewportWidth > 0
                    ? `translate3d(-${effectiveIndex * viewportWidth}px, 0, 0)`
                    : undefined,
                transition: shouldAnimate
                  ? `transform ${TRANSITION_MS}ms ${SLIDE_EASING}`
                  : "none",
                willChange: shouldAnimate ? "transform" : "auto",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {pages.map((pageItems, pageIndex) => (
                <TestimonialPage
                  key={pageIndex}
                  items={pageItems}
                  width={viewportWidth}
                />
              ))}
              {canLoop && pages[0] ? (
                <TestimonialPage
                  key="loop-clone"
                  items={pages[0]}
                  width={viewportWidth}
                />
              ) : null}
            </div>
          </div>

          {pageCount > 1 ? (
            <div className="mt-space-lg flex items-center justify-center gap-2">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show testimonials page ${index + 1}`}
                  aria-current={index === activePage ? "true" : undefined}
                  onClick={() => goToPage(index)}
                  className={cn(
                    "size-2 rounded-full transition-colors",
                    index === activePage
                      ? "bg-primary"
                      : "bg-surface-container-highest hover:bg-outline"
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
