import { Monitor, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/useTheme"
import type { ThemePreference } from "@/lib/theme"

const NEXT_PREFERENCE: Record<ThemePreference, ThemePreference> = {
  light: "dark",
  dark: "system",
  system: "light",
}

function ThemeIcon({ preference }: { preference: ThemePreference }) {
  if (preference === "dark") return <Moon className="size-4" />
  if (preference === "system") return <Monitor className="size-4" />
  return <Sun className="size-4" />
}

export function ThemeToggle() {
  const { preference, cyclePreference } = useTheme()
  const next = NEXT_PREFERENCE[preference]

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={cyclePreference}
      aria-label={`Theme: ${preference}. Click to switch to ${next}.`}
    >
      <ThemeIcon preference={preference} />
    </Button>
  )
}
