type NavigateFn = (to: { pathname: string; hash?: string }) => void

type ScrollToHashOptions = {
  navigate?: NavigateFn
}

function setHash(hash: string) {
  const next = hash ? `#${hash}` : ""
  if (window.location.hash === next) return
  const url = `${window.location.pathname}${window.location.search}${next}`
  window.history.replaceState(null, "", url)
}

export function scrollToHash(href: string, options: ScrollToHashOptions = {}) {
  const { navigate } = options

  if (!href || href === "#") {
    if (window.location.pathname !== "/") {
      if (navigate) {
        navigate({ pathname: "/" })
      } else {
        window.location.assign("/")
      }
      return
    }
    setHash("")
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }

  const id = href.startsWith("#") ? href.slice(1) : href
  const target = document.getElementById(id)

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" })
    setHash(id)
    return
  }

  // Section lives on the home page — leave archive (or other routes)
  if (window.location.pathname !== "/") {
    if (navigate) {
      navigate({ pathname: "/", hash: id })
    } else {
      window.location.assign(`/#${id}`)
    }
  }
}
