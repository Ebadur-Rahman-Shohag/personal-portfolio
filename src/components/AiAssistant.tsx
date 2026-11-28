import { useRef, useState } from "react"
import type { FormEvent } from "react"
import { Bot, Send } from "lucide-react"
import { AssistantMarkdown } from "@/components/AssistantMarkdown"
import { Container } from "@/components/Container"
import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { suggestedPrompts } from "@/data/suggestedPrompts"
import { ChatApiError, streamChat, type ChatApiMessage } from "@/lib/chatApi"

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
  list?: string[]
}

const initialMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I'm Ebadur's portfolio assistant. Feel free to ask about his full-stack experience, architecture approach, projects, or available opportunities.",
  },
  {
    id: "sample-user",
    role: "user",
    content: "What are Ebadur's primary engineering strengths?",
  },
  {
    id: "sample-assistant",
    role: "assistant",
    content: "Ebadur excels at:",
    list: [
      "End-to-end full-stack development with TypeScript, React, and Node.js.",
      "Designing scalable APIs and performant PostgreSQL database layers.",
      "Architecting AI-powered pipelines (RAG, embeddings, context protocols).",
      "Writing clean, deterministic, and self-documenting code.",
    ],
  },
]

const MAX_API_MESSAGES = 10

export function AiAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [apiMessages, setApiMessages] = useState<ChatApiMessage[]>([])
  const [input, setInput] = useState("")
  const [isStreaming, setIsStreaming] = useState(false)
  const threadRef = useRef<HTMLDivElement>(null)
  const messageIdRef = useRef(0)

  const nextMessageId = (prefix: string) => {
    messageIdRef.current += 1
    return `${prefix}-${messageIdRef.current}`
  }

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (threadRef.current) {
        threadRef.current.scrollTop = threadRef.current.scrollHeight
      }
    })
  }

  const ask = async (question: string) => {
    const trimmed = question.trim()
    if (!trimmed || isStreaming) return

    const userMessage: ChatMessage = {
      id: nextMessageId("user"),
      role: "user",
      content: trimmed,
    }
    const assistantId = nextMessageId("assistant")
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
    }

    const nextApiMessages = [
      ...apiMessages,
      { role: "user" as const, content: trimmed },
    ].slice(-MAX_API_MESSAGES)

    setInput("")
    setIsStreaming(true)
    setApiMessages(nextApiMessages)
    setMessages((prev) => [...prev, userMessage, assistantMessage])
    scrollToBottom()

    let assembled = ""

    try {
      for await (const delta of streamChat(nextApiMessages)) {
        assembled += delta
        const snapshot = assembled
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? { ...message, content: snapshot }
              : message,
          ),
        )
        scrollToBottom()
      }

      if (!assembled.trim()) {
        const fallback = "Couldn’t reach the assistant. Try again."
        assembled = fallback
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? { ...message, content: fallback }
              : message,
          ),
        )
      }

      setApiMessages((prev) =>
        [
          ...prev,
          { role: "assistant" as const, content: assembled },
        ].slice(-MAX_API_MESSAGES),
      )
    } catch (error) {
      const message =
        error instanceof ChatApiError
          ? error.message
          : "Couldn’t reach the assistant. Try again."

      setApiMessages(apiMessages)
      setMessages((prev) =>
        prev.map((item) =>
          item.id === assistantId ? { ...item, content: message } : item,
        ),
      )
    } finally {
      setIsStreaming(false)
      scrollToBottom()
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    void ask(input)
  }

  return (
    <section
      id="ai-assistant-section"
      className="w-full bg-surface-container-low py-space-3xl"
    >
      <Container>
        <SectionHeader
          align="center"
          className="mb-space-xl"
          eyebrow="INTERACTIVE INTELLIGENCE"
          title="Curious about my work? Ask my AI assistant."
          description="Trained on my engineering background, tech stack preferences, past projects, and code philosophies."
        />

        <div className="mx-auto flex max-w-3xl flex-col overflow-hidden rounded-2xl border border-surface-container bg-surface-container-lowest shadow-md">
          <div className="flex items-center gap-space-sm border-b border-surface-container bg-surface-container p-space-md">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Bot className="size-5" />
            </div>
            <h3 className="text-[16px] font-semibold text-on-surface">
              Portfolio AI Assistant
            </h3>
          </div>

          <div
            ref={threadRef}
            className="max-h-[380px] space-y-space-md overflow-y-auto p-space-lg"
          >
            {messages.map((message) =>
              message.role === "user" ? (
                <div
                  key={message.id}
                  className="flex items-start justify-end gap-space-sm"
                >
                  <div className="max-w-lg rounded-2xl rounded-tr-none bg-primary p-space-md text-body-sm text-primary-foreground shadow-sm">
                    {message.content}
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex items-start gap-space-sm">
                  <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Bot className="size-4" />
                  </div>
                  <div className="max-w-lg space-y-1 rounded-2xl rounded-tl-none border border-surface-container bg-surface-container-low p-space-md text-body-sm text-on-surface">
                    {message.content ? (
                      message.list ? (
                        <>
                          <p className="font-medium">{message.content}</p>
                          <ul className="list-inside list-disc space-y-0.5 font-mono text-label-mono-sm text-on-surface-variant">
                            {message.list.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <AssistantMarkdown content={message.content} />
                      )
                    ) : isStreaming ? (
                      <span
                        className="inline-flex items-center gap-1"
                        aria-label="Assistant is typing"
                      >
                        <span className="size-1.5 animate-bounce rounded-full bg-on-surface-variant [animation-delay:0ms]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-on-surface-variant [animation-delay:150ms]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-on-surface-variant [animation-delay:300ms]" />
                      </span>
                    ) : null}
                  </div>
                </div>
              ),
            )}
          </div>

          <div className="border-t border-surface-container-low bg-surface-container-lowest px-space-md pt-space-xs pb-space-sm">
            <p className="mb-2 font-mono text-label-mono-sm font-medium text-muted-foreground">
              Suggested prompts:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isStreaming}
                  onClick={() => void ask(prompt)}
                  className="rounded-full border border-surface-container bg-surface-container px-3 py-1 text-left font-mono text-label-mono-sm text-on-surface transition-colors hover:bg-surface-container-high disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-surface-container bg-surface-container-low p-space-md">
            <form className="flex items-center gap-space-sm" onSubmit={handleSubmit}>
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask anything about Ebadur's engineering background..."
                disabled={isStreaming}
                className="h-auto rounded-xl border-surface-container bg-surface-container-lowest px-space-md py-2.5 shadow-sm"
              />
              <Button
                type="submit"
                size="icon"
                disabled={isStreaming || !input.trim()}
                className="size-auto shrink-0 rounded-xl px-4 py-2.5"
                aria-label="Send query"
              >
                <Send className="size-4" />
              </Button>
            </form>
            <div className="flex items-center justify-between px-1 pt-2">
              <span className="text-caption text-muted-foreground">
                Press Enter to send • Replies stream live from the assistant
              </span>
              {isStreaming ? (
                <span className="flex items-center gap-1 text-caption text-primary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  Assistant typing...
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
