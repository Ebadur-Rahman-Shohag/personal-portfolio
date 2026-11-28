import { GoogleGenerativeAI } from "@google/generative-ai"
import type { IncomingMessage, ServerResponse } from "node:http"
import { rateLimit } from "./lib/rateLimit.ts"
import { buildSystemPrompt } from "./lib/systemPrompt.ts"
import {
  ChatValidationError,
  validateChatRequest,
  type ChatMessage,
} from "./lib/validateChatRequest.ts"

export const config = {
  maxDuration: 60,
}

const DEFAULT_MODEL = "gemini-flash-lite-latest"

type VercelNodeRequest = IncomingMessage & {
  method?: string
  body?: unknown
}

type FlushableResponse = ServerResponse & {
  flush?: () => void
  flushHeaders?: () => void
}

function getSystemPrompt(): string {
  return buildSystemPrompt()
}

function headerValue(
  headers: IncomingMessage["headers"],
  name: string,
): string | undefined {
  const value = headers[name]
  if (Array.isArray(value)) return value[0]
  return value
}

function clientIp(req: VercelNodeRequest): string {
  const forwarded = headerValue(req.headers, "x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  return headerValue(req.headers, "x-real-ip")?.trim() || "unknown"
}

function sendJson(res: ServerResponse, status: number, message: string): void {
  const body = JSON.stringify({ error: message })
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  })
  res.end(body)
}

function startSse(res: FlushableResponse): void {
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
  })
  res.flushHeaders?.()
  // Comment frame so the client leaves "waiting for headers" immediately.
  res.write(": connected\n\n")
  res.flush?.()
}

function sendSse(res: FlushableResponse, data: string): void {
  res.write(`data: ${data}\n\n`)
  res.flush?.()
}

function toGeminiHistory(messages: ChatMessage[]) {
  return messages.map((message) => ({
    role: message.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: message.content }],
  }))
}

function readBody(req: VercelNodeRequest): unknown {
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) as unknown
    } catch {
      return undefined
    }
  }
  return req.body
}

export default async function handler(
  req: VercelNodeRequest,
  res: FlushableResponse,
): Promise<void> {
  if (req.method !== "POST") {
    sendJson(res, 405, "Method not allowed.")
    return
  }

  const ip = clientIp(req)
  if (!rateLimit(ip)) {
    sendJson(res, 429, "Too many requests — wait a moment.")
    return
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    sendJson(res, 500, "Assistant is not configured.")
    return
  }

  let messages: ChatMessage[]
  try {
    ;({ messages } = validateChatRequest(readBody(req)))
  } catch (error) {
    if (error instanceof ChatValidationError) {
      sendJson(res, error.status, error.message)
      return
    }
    sendJson(res, 400, "Invalid chat request.")
    return
  }

  const lastMessage = messages[messages.length - 1]
  if (!lastMessage || lastMessage.role !== "user") {
    sendJson(res, 400, "The last message must be from the user.")
    return
  }

  // Open the SSE stream before calling Gemini so the UI can leave the
  // "waiting for headers" state and show a live pending indicator.
  startSse(res)

  const modelName = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL
  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({
    model: modelName,
    systemInstruction: getSystemPrompt(),
    generationConfig: {
      maxOutputTokens: 512,
      temperature: 0.4,
    },
  })

  const history = toGeminiHistory(messages.slice(0, -1))
  const chat = model.startChat({ history })

  try {
    const result = await chat.sendMessageStream(lastMessage.content)
    for await (const chunk of result.stream) {
      const text = chunk.text()
      if (text) {
        sendSse(res, JSON.stringify(text))
      }
    }
    sendSse(res, "[DONE]")
  } catch (error) {
    const detail =
      error instanceof Error ? error.message : "Unknown assistant error."
    const isBusy = /high demand|503|unavailable/i.test(detail)
    sendSse(
      res,
      JSON.stringify(
        isBusy
          ? "The model is busy right now. Please try again in a moment."
          : "Couldn't reach the assistant. Try again.",
      ),
    )
    sendSse(res, "[DONE]")
  }

  res.end()
}
