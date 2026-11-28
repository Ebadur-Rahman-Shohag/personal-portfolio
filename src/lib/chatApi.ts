export type ChatApiMessage = {
  role: "user" | "assistant"
  content: string
}

export class ChatApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ChatApiError"
    this.status = status
  }
}

function messageForStatus(status: number, fallback: string): string {
  if (status === 429) return "Too many requests — wait a moment."
  if (status >= 500) return "Couldn’t reach the assistant. Try again."
  return fallback || "Couldn’t reach the assistant. Try again."
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: unknown }
    if (typeof data.error === "string" && data.error.trim()) {
      return data.error.trim()
    }
  } catch {
    // ignore JSON parse failures
  }
  return messageForStatus(response.status, response.statusText)
}

export async function* streamChat(
  messages: ChatApiMessage[],
  options?: { signal?: AbortSignal },
): AsyncGenerator<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal: options?.signal,
  })

  if (!response.ok) {
    const message = await readErrorMessage(response)
    throw new ChatApiError(messageForStatus(response.status, message), response.status)
  }

  if (!response.body) {
    throw new ChatApiError("Couldn’t reach the assistant. Try again.", 502)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ""

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const parts = buffer.split("\n")
    buffer = parts.pop() ?? ""

    for (const line of parts) {
      const trimmed = line.trim()
      if (!trimmed.startsWith("data:")) continue

      const payload = trimmed.slice(5).trim()
      if (!payload) continue
      if (payload === "[DONE]") return

      try {
        const delta = JSON.parse(payload) as unknown
        if (typeof delta === "string" && delta) {
          yield delta
        }
      } catch {
        // ignore malformed chunks
      }
    }
  }
}
