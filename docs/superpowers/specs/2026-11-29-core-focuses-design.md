# Core Focuses Copy Alignment

**Date:** 2026-11-29  
**Status:** Approved for implementation after user review

## Goal

Replace junior-mismatched hero focuses (“Distributed Systems”, “Performance Tuning”) with topics that match this portfolio’s full-stack + LLM product story, and keep site copy consistent.

## Scope

**In scope:** Copy in `src/data/site.ts` only (`coreFocuses`, `tagline`, `contactIntro`).

**Out of scope:** Hero layout/UI, experience section rewrite, project/skill data changes.

## Content

| Field | New value |
|-------|-----------|
| `coreFocuses` | `["Full-Stack Products", "LLM Applications", "Clean Architecture"]` |
| `tagline` | `Software engineer — full-stack products, LLM apps, and clean architecture.` |
| `contactIntro` | `I work on full-stack products, LLM-powered apps, and clean, maintainable architecture. If that sounds useful, email me or send a note with the form.` |

Keep “LLM Applications” as the middle focus tag. No component or styling changes — Hero already maps `site.coreFocuses`.

## Verification

- Hero “Core focuses” shows the three new tags.
- Tagline / contact intro no longer mention distributed systems or performance tuning.
