# Kind Words Content Replacement

**Date:** 2026-11-29  
**Status:** Approved for implementation after user review

## Goal

Replace placeholder Kind Words testimonials with real SJ Innovation recognition quotes (lightly cleaned), keeping the existing card UI and carousel behavior unchanged.

## Decisions

| Topic | Choice |
|-------|--------|
| Selection | Engineering/client recognitions only — exclude 21st Anniversary group shout-out |
| Quote style | Lightly cleaned (typos fixed, greetings/sign-offs trimmed, meaning preserved) |
| Card metadata | Quote + name + role only (no badge, date, project tag, or certificate) |
| Approach | Content-only swap in `src/data/testimonials.ts` |

## Scope

**In scope:** Replace all entries in `src/data/testimonials.ts` with the nine items below.

**Out of scope:** `Testimonial` type changes, `Testimonials.tsx` UI/carousel, section header copy, certificate images, badges/dates.

## Data shape (unchanged)

```ts
type Testimonial = {
  id: string
  quote: string
  name: string
  role: string
  initials: string
}
```

## Content (newest first)

1. **nium-ai-oversight** — Nium Chowdhury · `Sr. Software Project Coordinator L1 · SJ Innovation` · NC  
   Thanks for how you handled the AI Oversight project. Delivered on time with quality throughout — and everything stayed aligned with what the client expected. You anticipated gaps instead of waiting for them to surface. That made coordination smoother, and the client feedback reflects it.

2. **george-quontic** — George Baroi · `Client Relations Manager · SJ Innovation` · GB  
   Thank you for going above and beyond for the Quontic project and assisting Michael in the meetings today.

3. **shahed-quontic** — Shahed Islam · `CEO · SJ Innovation` · SI  
   As a team for Quontic Bank, this team has done an excellent job. Your commitment to joining calls and solving client problems is amazing, and the domain knowledge you bring will take SJ a long way.

4. **nium-rockstar** — Nium Chowdhury · `Sr. Software Project Coordinator L1 · SJ Innovation` · NC  
   Great work on the Quontic Bank project. The demo call went really well and reflected the effort put into QuickPricer and the guideline rules engine. From debugging the rate sheet parser to pushing Encompass field mapping near completion, you took ownership of the tough spots without needing constant follow-up. That kind of initiative keeps client confidence high.

5. **mahmudur-quontic** — Mahmudur Bhuiyan · `Jr. Software Engineer L3 · SJ Innovation` · MB  
   Your contribution to Quontic Bank has been outstanding — deep understanding of business logic, architecture, and edge cases. The Quick Pricer knowledge-transfer session was especially clear. You lead by example, take ownership, and have built strong client trust through professionalism and communication.

6. **amol-client-hero** — Amol Bhandari · `Assistant Manager (Technical) · SJ Innovation` · AB  
   I really appreciate your hard work and the detailed demo for the Quontic Bank client. The session was well-structured, and explaining the logic behind each feature made it easy to follow. Keep emphasizing the sync between implementation and business logic — that adds a lot of value to client demos.

7. **nium-early** — Nium Chowdhury · `Sr. Software Project Coordinator L1 · SJ Innovation` · NC  
   Even though you just joined the project, you already show amazing enthusiasm every day. You deliver on time with great quality, and on client calls you speak with strong confidence — that helps the client trust us even more.

8. **nium-top-performer** — Nium Chowdhury · `Sr. Software Project Coordinator L1 · SJ Innovation` · NC  
   Blown away by the work on the client projects (Flexpoint, BFF, Quontic Bank) this week. Creativity, dedication, and high-quality results brought real value to the team.

9. **shubam-reteam** — Shubam Pednekar · `Module Lead L1 · SJ Innovation` · SP  
   Commending the fantastic frontend work on ReteamNow. Attention to detail and dedication have truly made a difference.

## Excluded

- Mohammad Foysal — Above & Beyond (21st Anniversary Appreciation) — group decoration shout-out, not engineering/client work.

## Verification

- Kind Words carousel shows exactly 9 cards (3 pages on desktop at page size 3; 9 pages on mobile).
- No placeholder names like `[Colleague / Lead Engineer]` remain.
- Card layout still shows quote, initials avatar, name, and role only.
