# Portfolio AI Assistant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace keyword demo replies with streaming Gemini chat grounded in portfolio data, via Vercel `/api/chat`.

**Architecture:** Browser posts message history to a Vercel function; the function validates/rate-limits, attaches a system prompt + knowledge pack built from `src/data/*`, streams Gemini tokens as SSE; `AiAssistant` appends chunks into the assistant bubble.

**Tech Stack:** Vite + React, Vercel serverless `api/chat.ts`, `@google/generative-ai`, model default `gemini-3.8-flash`, SSE streaming.

## Global Constraints

- Never put Gemini secrets in `VITE_*` — use `GEMINI_API_KEY` server-only
- Max 1000 chars/message, max 10 messages/request, ~10 req/min/IP
- Seed/sample UI messages never sent to the API
- Keep AiAssistant/FAB visual layout; contact EmailJS untouched
- Do not import Vite asset modules into the API path

---

### Task 1: Project summaries + knowledge pack

**Files:**
- Create: `src/data/projectSummaries.ts`
- Create: `src/data/assistantKnowledge.ts`
- Modify: `src/data/projects.ts`

- [x] Extract text-only `projectSummaries` and rebuild `projects` with images
- [x] Add `buildAssistantKnowledgePack()` with relative imports (no asset imports)
- [x] Verify `npm run typecheck`

---

### Task 2: Vercel chat API

**Files:**
- Create: `api/chat.ts`, `api/lib/rateLimit.ts`, `api/lib/validateChatRequest.ts`, `api/lib/systemPrompt.ts`
- Create: `vercel.json`
- Modify: `vite.config.ts`, `package.json`
- Dependency: `@google/generative-ai`

- [x] Validate request (roles, length, count)
- [x] In-memory per-IP rate limit (10/min)
- [x] Gemini streaming SSE (`data: <json>\n\n`, end `[DONE]`)
- [x] `vercel.json` SPA rewrite excluding `/api`
- [x] Vite proxy `/api` → `127.0.0.1:3000`; script `dev:full`

---

### Task 3: Client streaming UI

**Files:**
- Create: `src/lib/chatApi.ts`, `src/data/suggestedPrompts.ts`
- Modify: `src/components/AiAssistant.tsx`, `.env.example`
- Delete: `src/lib/aiDemo.ts`

- [x] `streamChat` SSE consumer + `ChatApiError`
- [x] Wire AiAssistant with separate `apiMessages` (no seed in API payload)
- [x] Disable input while streaming; update helper copy
- [x] Document `GEMINI_API_KEY` / `GEMINI_MODEL` in `.env.example`

---

### Task 4: Verify + deploy notes

- [x] Save this plan document
- [x] `npm run typecheck` on changed surfaces
- [x] Manual: handler stream test with `GEMINI_API_KEY` (grounded project answer + `[DONE]`)
- [ ] Deploy: set `GEMINI_API_KEY` in Vercel Project Settings and smoke-test `/api/chat`

**Deploy checklist**

1. Add `GEMINI_API_KEY` (and optional `GEMINI_MODEL`) in Vercel → Project Settings → Environment Variables
2. Redeploy
3. Open the portfolio AI section and send a suggested prompt
4. Confirm streaming grounded answers and graceful errors when the key is missing
