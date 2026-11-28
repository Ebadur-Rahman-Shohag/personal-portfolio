import { Bot } from "lucide-react"
import { scrollToHash } from "@/lib/scroll"

export function AiAssistantFab() {
  return (
    <aside className="fixed right-6 bottom-6 z-40">
      <button
        type="button"
        aria-label="Open AI Assistant"
        onClick={() => scrollToHash("#ai-assistant-section")}
        className="group relative flex items-center gap-2.5 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-xl transition-all hover:scale-105 hover:bg-primary-container active:scale-95"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary-foreground" />
        </span>
        <Bot className="size-5" />
        <span className="hidden font-mono text-label-mono-sm font-medium sm:inline-block">
          Ask AI Assistant
        </span>
      </button>
    </aside>
  )
}
