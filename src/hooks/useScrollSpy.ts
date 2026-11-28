import { useEffect, useState } from "react"

type UseScrollSpyOptions = {
  pathname?: string
  hash?: string
}

export function useScrollSpy(
  sectionIds: readonly string[],
  offset = 96,
  options: UseScrollSpyOptions = {}
) {
  const { pathname = "/", hash = "" } = options
  const idsKey = sectionIds.join("|")
  const hashId = hash.startsWith("#") ? hash.slice(1) : hash

  const [activeId, setActiveId] = useState(() => {
    if (pathname === "/projects") return "projects"
    if (hashId && sectionIds.includes(hashId)) return hashId
    return sectionIds[0] ?? "home"
  })

  useEffect(() => {
    if (pathname === "/projects") {
      setActiveId("projects")
      return
    }

    if (pathname !== "/") return

    const ids = idsKey.split("|").filter(Boolean)

    const onScroll = () => {
      if (window.scrollY < 120) {
        setActiveId("home")
        return
      }

      const scrollPosition = window.scrollY + offset
      let current = ids[0] ?? "home"

      for (const id of ids) {
        if (id === "home") continue
        const element = document.getElementById(id)
        if (!element) continue
        if (element.offsetTop <= scrollPosition) {
          current = id
        }
      }

      setActiveId(current)
    }

    if (hashId && ids.includes(hashId)) {
      setActiveId(hashId)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [idsKey, offset, pathname, hashId])

  return activeId
}
