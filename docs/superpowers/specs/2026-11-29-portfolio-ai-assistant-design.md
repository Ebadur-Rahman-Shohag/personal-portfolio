# Portfolio AI Assistant (Functional)

**Date:** 2026-11-29  
**Status:** Ready for implementation / implemented

## Goal

Replace the keyword demo in INTERACTIVE INTELLIGENCE with a real, streaming Gemini chat grounded in portfolio content, hosted on Vercel with the API key kept server-side.

## Decisions

| Topic | Choice |
|-------|--------|
| Capability | Real LLM answers from portfolio knowledge (not FAQ-only, not full tool agent) |
| Hosting | Vercel (static Vite app + serverless `/api/chat`) |
| Model provider | Google Gemini |
| Architecture | Context pack + system prompt + streaming (no RAG for v1) |
| UI | Keep existing `AiAssistant` / FAB layout; swap reply path only |

## Current state

- `AiAssistant.tsx` renders a chat panel with suggested prompts and a typing delay.
- `src/lib/aiDemo.ts` returns canned keyword replies — not a model.
- Design spec marked AI as demo-only; contact already uses EmailJS from the browser.
- No `/api` routes, no LLM SDK, no server secrets for chat today.

## Architecture

```text
Browser (AiAssistant UI)
    │  POST /api/chat  { messages[] }
    ▼
Vercel Serverless Function
    │  validate → trim history → system + knowledge pack → Gemini stream
    │  light per-IP rate limit
    ▼
Google Gemini API  (GEMINI_API_KEY in Vercel env only)
    │
    ▼
Stream tokens → UI appends to assistant bubble
```

**Boundaries**

- Frontend: UI, local thread state, streaming consume, errors.
- Server: secrets, prompt policy, knowledge pack, Gemini call, rate limits.
- Knowledge: projection of `src/data/*`, not live DOM scraping.

**Local vs production**

- Local: `vercel dev` (or equivalent) so `/api/chat` works beside the Vite app.
- Production: Vite static build on Vercel + `/api/chat` function.

## Knowledge pack & prompt policy

**Pack contents** (built server-side from existing data modules):

- Identity & contact (`site.ts`)
- About / focus
- Experience roles
- Projects + short case-study summaries
- Skills
- Availability / how to hire

Editors keep updating `src/data/*`; the pack is a compact projection for the model.

**System rules**

- Act as Ebadur’s portfolio assistant.
- Answer only from the knowledge pack.
- If unknown: say so and point to contact form / email.
- Do not invent employers, dates, or metrics.
- Prefer concise answers; bullets for lists.
- Politely decline off-topic / harmful requests.

**History**

- Client sends at most the last 10 messages (5 user/assistant pairs).
- Canned welcome + sample Q&A stay visible in the UI as seed, but are **never** included in `/api/chat` payloads. The first real user message starts the API history.

## API contract & streaming

**Endpoint:** `POST /api/chat`

**Request**

```json
{
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

- Client may send only `user` / `assistant` roles.
- Server prepends system prompt + knowledge pack.
- Reject empty content, oversized payloads, or excess history.

**Response:** Server-Sent Events (SSE) text stream. Client appends each chunk into the current assistant bubble until the stream ends.

**Env (server only — never `VITE_`)**

- `GEMINI_API_KEY` (required)
- `GEMINI_MODEL` (optional; default `gemini-3.8-flash`)

**Guards**

- POST only
- Max content length per message: 1 000 characters
- Max messages per request: 10
- Per-IP rate limit: ~10 requests / minute (in-memory on the function is acceptable for v1)
- Errors: `400` bad input, `429` rate limit, `500`/`502` upstream failure

## Frontend

**Unchanged:** section layout, suggested prompts UI, FAB, bubble styling, scroll-to-bottom.

**Changed:**

- Replace `getDemoReply` + fake timeout with `POST /api/chat` + stream consume.
- Helper copy: stop claiming “Answers appear instantly”; reflect streaming / assistant behavior.
- State: `idle` → `streaming` → `idle` | `error`.
- On send: append user message + empty assistant placeholder; fill as chunks arrive.
- Disable input/send while streaming.
- Suggested prompts share the same `ask()` path.
- Small client helper (e.g. `src/lib/chatApi.ts`) for request + stream + typed errors.
- Delete `src/lib/aiDemo.ts` once the live path is wired (suggested prompts move to a small constant module or into the component).

**Stop button:** optional nice-to-have; not required for v1.

## Errors, abuse, deploy

**User-visible**

- Network / 500: short recoverable message (“Couldn’t reach the assistant. Try again.”).
- 429: ask the visitor to wait briefly.
- Failed/empty stream: do not leave a blank bubble; show the error line.

**Cost / abuse (light v1)**

- Per-IP rate limit, length/history caps, key never shipped to the client.

**Deploy**

- Vercel project env for `GEMINI_API_KEY` (+ optional model).
- Document server-only keys in `.env.example` (no `VITE_` prefix for Gemini).
- Contact EmailJS path remains untouched.

## Verification

- Suggested prompt → streamed, grounded answer.
- Unknown / off-topic → honest gap + contact nudge.
- Missing key / Gemini down → graceful error; UI recovers.
- `npm run typecheck` / lint pass; contact form still works.

## Out of scope (v1)

- RAG / vector DB
- Chat persistence / auth
- Tool calling, browsing, file uploads
- Analytics dashboard
- Full multi-agent orchestration

## Suggested implementation shape (for later plan)

| Piece | Location (indicative) |
|-------|------------------------|
| Chat API | `api/chat.ts` (or `api/chat/index.ts`) Vercel serverless |
| Knowledge pack | shared module readable by the API (from `src/data/*` or a thin projector) |
| Client stream helper | `src/lib/chatApi.ts` |
| UI wiring | `src/components/AiAssistant.tsx` |
| Env docs | `.env.example` |

Exact file layout and libraries (e.g. `@google/generative-ai` vs Vercel AI SDK) are deferred to the implementation plan.
