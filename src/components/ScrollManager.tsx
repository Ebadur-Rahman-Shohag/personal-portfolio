import { useLayoutEffect } from "react"
import { useLocation } from "react-router"

/** Force an immediate jump — `behavior: "auto"` still honors CSS `scroll-behavior: smooth`. */
const INSTANT_SCROLL = { behavior: "instant" as ScrollBehavior }

const MAX_HASH_SCROLL_FRAMES = 30

/**
 * Owns scroll position on route entry:
 * - hash present → jump instantly to that section (no smooth flash)
 * - otherwise → reset to top
 *
 * In-page smooth scrolling stays in scrollToHash when the target is already in the DOM.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const id = hash.startsWith("#") ? hash.slice(1) : hash
      let frame = 0
      let rafId = 0

      const scrollToId = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ ...INSTANT_SCROLL, block: "start" })
          return
        }
        if (frame >= MAX_HASH_SCROLL_FRAMES) return
        frame += 1
        rafId = window.requestAnimationFrame(scrollToId)
      }

      scrollToId()
      return () => window.cancelAnimationFrame(rafId)
    }

    window.scrollTo({ top: 0, left: 0, ...INSTANT_SCROLL })
  }, [pathname, hash])

  return null
}
