import { useEffect, useState, type ReactNode } from "react"
import { ThemeContext } from "@/context/theme-context"
import {
  PREFERENCE_ORDER,
  applyResolvedTheme,
  getSystemTheme,
  persistPreference,
  readStoredPreference,
  resolveTheme,
  type ResolvedTheme,
  type ThemePreference,
} from "@/lib/theme"

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    readStoredPreference()
  )
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() =>
    getSystemTheme()
  )

  const resolvedTheme = resolveTheme(preference, systemTheme)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => {
      setSystemTheme(mediaQuery.matches ? "dark" : "light")
    }

    mediaQuery.addEventListener("change", onChange)
    return () => mediaQuery.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    applyResolvedTheme(resolvedTheme)
    persistPreference(preference)
  }, [preference, resolvedTheme])

  const setPreference = (next: ThemePreference) => {
    setPreferenceState(next)
  }

  const cyclePreference = () => {
    setPreferenceState((current) => {
      const index = PREFERENCE_ORDER.indexOf(current)
      return PREFERENCE_ORDER[(index + 1) % PREFERENCE_ORDER.length]
    })
  }

  return (
    <ThemeContext
      value={{ preference, resolvedTheme, setPreference, cyclePreference }}
    >
      {children}
    </ThemeContext>
  )
}
