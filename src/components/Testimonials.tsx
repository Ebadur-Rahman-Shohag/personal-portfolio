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
const FINE_HOVER_QUERY = "(hover: hover) and (pointer: fine)"
const SLIDE_EASING = "cubic-bezier(0.25, 1, 0.5, 1)"

function TestimonialCard({
  item,
  minHeight,
  isPageActive,
  cardRef,
  onExpandedChange,
  onCollapsedLayoutChange,
}: {
  item: Testimonial
  minHeight: number
  isPageActive: boolean
  cardRef: (element: HTMLElement | null) => void
  onExpandedChange?: (expanded: boolean) => void
  onCollapsedLayoutChange?: () => void
}) {
  const quoteRef = useRef<HTMLParagraphElement>(null)
  const onCollapsedLayoutChangeRef = useRef(onCollapsedLayoutChange)
  const onExpandedChangeRef = useRef(onExpandedChange)
  const [expanded, setExpanded] = useState(false)
  const [canExpand, setCanExpand] = useState(false)

  onCollapsedLayoutChangeRef.current = onCollapsedLayoutChange
  onExpandedChangeRef.current = onExpandedChange

  useLayoutEffect(() => {
    const quote = quoteRef.current
    if (!quote || expanded) return

    const measure = () => {
      const nextCanExpand = quote.scrollHeight > quote.clientHeight + 1
      setCanExpand((current) => {
        if (current !== nextCanExpand) {
          queueMicrotask(() => onCollapsedLayoutChangeRef.current?.())
        }
        return nextCanExpand
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(quote)
    return () => observer.disconnect()
  }, [item.quote, expanded])

  useEffect(() => {
    if (isPageActive || !expanded) return
    setExpanded(false)
    onExpandedChangeRef.current?.(false)
  }, [isPageActive, expanded])

  const toggleExpanded = () => {
    setExpanded((current) => {
      const next = !current
      onExpandedChange?.(next)
      return next
    })
  }

  return (
    <article
      ref={cardRef}
      className="flex w-full flex-col justify-between rounded-2xl bg-surface-container-lowest p-space-lg shadow-sm transition-shadow duration-200 hover:shadow-md"
      style={minHeight > 0 ? { minHeight } : undefined}
    >
      <div className="space-y-space-sm">
        <Quote className="size-7 text-primary" />
        <p
          ref={quoteRef}
          className={cn(
            "text-body-base leading-relaxed text-on-surface-variant italic",
            !expanded && "line-clamp-5"
          )}
        >
          “{item.quote}”
        </p>
        {canExpand || expanded ? (
          <button
            type="button"
            onClick={toggleExpanded}
            aria-expanded={expanded}
            className="text-caption font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        ) : null}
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
  isActive,
  onExpandedChange,
}: {
  items: Testimonial[]
  width: number
  isActive: boolean
  onExpandedChange?: (expanded: boolean) => void
}) {
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const pageExpandedCountRef = useRef(0)
  const [pageExpandedCount, setPageExpandedCount] = useState(0)
  const [equalMinHeight, setEqualMinHeight] = useState(0)
  const [isMeasuring, setIsMeasuring] = useState(true)
  const [layoutVersion, setLayoutVersion] = useState(0)

  pageExpandedCountRef.current = pageExpandedCount

  const appliedMinHeight =
    isMeasuring || equalMinHeight === 0 ? 0 : equalMinHeight

  const handleCollapsedLayoutChange = () => {
    if (pageExpandedCountRef.current > 0) return
    setLayoutVersion((current) => current + 1)
  }

  const handleCardExpandedChange = (expanded: boolean) => {
    setPageExpandedCount((current) => {
      const next = Math.max(0, current + (expanded ? 1 : -1))
      if (next === 0) {
        setIsMeasuring(true)
      }
      return next
    })
    onExpandedChange?.(expanded)
  }

  useLayoutEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, items.length)
  }, [items.length])

  useLayoutEffect(() => {
    if (pageExpandedCount > 0 || width <= 0) return
    setIsMeasuring(true)
  }, [items, width, layoutVersion, pageExpandedCount])

  useLayoutEffect(() => {
    if (!isMeasuring || pageExpandedCount > 0 || width <= 0) return

    const cards = cardRefs.current.filter(Boolean) as HTMLElement[]
    if (cards.length === 0) return

    let tallest = 0
    for (const card of cards) {
      tallest = Math.max(tallest, Math.ceil(card.getBoundingClientRect().height))
    }

    setEqualMinHeight(tallest)
    setIsMeasuring(false)
  }, [isMeasuring, items, width, pageExpandedCount])

  return (
    <div
      className="grid shrink-0 grid-cols-1 items-start gap-space-lg md:grid-cols-3"
      style={{
        width: width > 0 ? width : "100%",
        flex: width > 0 ? `0 0 ${width}px` : "0 0 100%",
      }}
    >
      {items.map((item, index) => (
        <TestimonialCard
          key={item.id}
          item={item}
          minHeight={appliedMinHeight}
          isPageActive={isActive}
          cardRef={(element) => {
            cardRefs.current[index] = element
          }}
          onExpandedChange={handleCardExpandedChange}
          onCollapsedLayoutChange={handleCollapsedLayoutChange}
        />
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
  const canHoverPause = useMediaQuery(FINE_HOVER_QUERY)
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
  const [expandedCount, setExpandedCount] = useState(0)

  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const slideIndexRef = useRef(slideIndex)
  const pageCountRef = useRef(pageCount)
  const canLoopRef = useRef(canLoop)
  const transitionEnableTokenRef = useRef(0)

  slideIndexRef.current = slideIndex
  pageCountRef.current = pageCount
  canLoopRef.current = canLoop

  const paused = (canHoverPause && hovered) || tabHidden || expandedCount > 0
  const effectiveIndex = Math.min(slideIndex, maxSlideIndex)
  const activePage =
    canLoop && effectiveIndex >= pageCount
      ? 0
      : Math.min(effectiveIndex, pageCount - 1)

  const resetAutoplayTimer = () => {
    setAutoplayNonce((current) => current + 1)
  }

  const enableTransitionSoon = () => {
    const token = transitionEnableTokenRef.current + 1
    transitionEnableTokenRef.current = token

    const enable = () => {
      if (transitionEnableTokenRef.current !== token) return
      setTransitionEnabled(true)
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(enable)
    })
    window.setTimeout(enable, 32)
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
    setHovered(false)
    if (canLoopRef.current && slideIndexRef.current >= pageCountRef.current) {
      snapToStart()
    } else {
      setTransitionEnabled(true)
    }
    resetAutoplayTimer()
  }

  const handleExpandedChange = (expanded: boolean) => {
    setExpandedCount((current) => Math.max(0, current + (expanded ? 1 : -1)))
    resetAutoplayTimer()
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport) return

    const update = () => {
      setViewportWidth(viewport.clientWidth)
      const trackElement = trackRef.current
      if (!trackElement) return
      let tallest = 0
      for (const child of trackElement.children) {
        tallest = Math.max(tallest, (child as HTMLElement).offsetHeight)
      }
      setMinHeight(tallest)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(viewport)
    if (track) observer.observe(track)
    return () => observer.disconnect()
  }, [pages, canLoop])

  useEffect(() => {
    if (!canHoverPause) setHovered(false)
  }, [canHoverPause])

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
        const token = transitionEnableTokenRef.current
        window.setTimeout(() => {
          if (transitionEnableTokenRef.current !== token) return
          if (slideIndexRef.current !== 0) return
          setTransitionEnabled(true)
          setSlideIndex(1)
        }, 48)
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
    setExpandedCount(0)
    setHovered(false)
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
            onMouseEnter={() => {
              if (canHoverPause) setHovered(true)
            }}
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
                  isActive={pageIndex === activePage && slideIndex < pageCount}
                  onExpandedChange={handleExpandedChange}
                />
              ))}
              {canLoop && pages[0] ? (
                <TestimonialPage
                  key="loop-clone"
                  items={pages[0]}
                  width={viewportWidth}
                  isActive={false}
                  onExpandedChange={handleExpandedChange}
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
