import { useEffect, useState, type RefObject } from "react"

const READ_LINE_RATIO = 0.4

type ExperienceTimelineState = {
  progress: number
  activeIndex: number
}

type UseExperienceTimelineOptions = {
  containerRef: RefObject<HTMLElement | null>
  trackRef: RefObject<HTMLElement | null>
  itemRefs: RefObject<(HTMLElement | null)[]>
  itemCount: number
  enabled?: boolean
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function measureTimeline(
  track: HTMLElement,
  items: (HTMLElement | null)[]
): ExperienceTimelineState {
  const readLine = window.innerHeight * READ_LINE_RATIO
  const trackRect = track.getBoundingClientRect()
  const trackTop = trackRect.top
  const trackHeight = trackRect.height

  if (trackHeight <= 0) {
    return { progress: 0, activeIndex: 0 }
  }

  const tipY = clamp(readLine, trackTop, trackTop + trackHeight)
  const progress = (tipY - trackTop) / trackHeight

  const markers = items
    .map((item) => {
      if (!item) return null
      const rect = item.getBoundingClientRect()
      return rect.top + rect.height / 2
    })
    .filter((center): center is number => center !== null)

  if (markers.length === 0) {
    return { progress, activeIndex: 0 }
  }

  let activeIndex = 0
  for (let index = 0; index < markers.length; index += 1) {
    if (markers[index] <= tipY) {
      activeIndex = index
    }
  }

  return { progress, activeIndex }
}

export function useExperienceTimeline({
  containerRef,
  trackRef,
  itemRefs,
  itemCount,
  enabled = true,
}: UseExperienceTimelineOptions): ExperienceTimelineState {
  const lastIndex = Math.max(itemCount - 1, 0)
  const [state, setState] = useState<ExperienceTimelineState>(() =>
    enabled
      ? { progress: 0, activeIndex: 0 }
      : { progress: 1, activeIndex: lastIndex }
  )

  useEffect(() => {
    if (!enabled) {
      setState({ progress: 1, activeIndex: lastIndex })
      return
    }

    let frameId = 0

    const update = () => {
      if (!containerRef.current || !trackRef.current || !itemRefs.current) return

      const next = measureTimeline(trackRef.current, itemRefs.current)
      setState((prev) =>
        prev.progress === next.progress && prev.activeIndex === next.activeIndex
          ? prev
          : next
      )
    }

    const onScrollOrResize = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        update()
      })
    }

    update()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onScrollOrResize)

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener("scroll", onScrollOrResize)
      window.removeEventListener("resize", onScrollOrResize)
    }
  }, [containerRef, trackRef, itemRefs, itemCount, enabled, lastIndex])

  return state
}
