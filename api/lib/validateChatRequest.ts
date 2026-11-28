export type ChatRole = "user" | "assistant"

export type ChatMessage = {
  role: ChatRole
  content: string
}

export class ChatValidationError extends Error {
  status = 400 as const

  constructor(message: string) {
    super(message)
    this.name = "ChatValidationError"
  }
}

const MAX_MESSAGES = 10
/** Strict cap for the newest user turn (abuse protection). */
const MAX_USER_CONTENT_LENGTH = 1000
/**
 * Prior turns (especially assistant replies) are often longer than a short
 * prompt. Truncate instead of rejecting so multi-turn chat keeps working.
 */
const MAX_HISTORY_CONTENT_LENGTH = 4000

export function validateChatRequest(body: unknown): { messages: ChatMessage[] } {
  if (!body || typeof body !== "object") {
    throw new ChatValidationError("Request body must be a JSON object.")
  }

  const messagesValue = (body as { messages?: unknown }).messages
  if (!Array.isArray(messagesValue)) {
    throw new ChatValidationError("messages must be an array.")
  }

  if (messagesValue.length === 0) {
    throw new ChatValidationError("messages must not be empty.")
  }

  if (messagesValue.length > MAX_MESSAGES) {
    throw new ChatValidationError(`messages must contain at most ${MAX_MESSAGES} items.`)
  }

  const messages: ChatMessage[] = messagesValue.map((item, index) => {
    if (!item || typeof item !== "object") {
      throw new ChatValidationError(`messages[${index}] must be an object.`)
    }

    const role = (item as { role?: unknown }).role
    const content = (item as { content?: unknown }).content

    if (role !== "user" && role !== "assistant") {
      throw new ChatValidationError(
        `messages[${index}].role must be "user" or "assistant".`,
      )
    }

    if (typeof content !== "string") {
      throw new ChatValidationError(`messages[${index}].content must be a string.`)
    }

    const trimmed = content.trim()
    if (!trimmed) {
      throw new ChatValidationError(`messages[${index}].content must not be empty.`)
    }

    const isLatest = index === messagesValue.length - 1
    if (isLatest) {
      if (role !== "user") {
        throw new ChatValidationError("The last message must be from the user.")
      }
      if (trimmed.length > MAX_USER_CONTENT_LENGTH) {
        throw new ChatValidationError(
          `messages[${index}].content must be at most ${MAX_USER_CONTENT_LENGTH} characters.`,
        )
      }
      return { role, content: trimmed }
    }

    const bounded =
      trimmed.length > MAX_HISTORY_CONTENT_LENGTH
        ? `${trimmed.slice(0, MAX_HISTORY_CONTENT_LENGTH)}…`
        : trimmed

    return { role, content: bounded }
  })

  return { messages }
}
