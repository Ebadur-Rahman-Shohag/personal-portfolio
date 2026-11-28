# Playwright full-app test report

**Date:** 2026-11-12  
**Base URL:** `http://localhost:5173/`  
**Scope:** Home (`/`), Projects archive (`/projects`), unknown routes, desktop + mobile (390×844)

## Summary

Core navigation and most interactive surfaces work (nav hashes, `/projects`, contact demo submit, AI suggested prompts, credential lightbox, mobile sheet, testimonials dots, AI FAB). Several functional and content defects remain, especially around resume download, Live Demo links, hash scroll offset under the fixed header, and broken/placeholder outbound links.

---

## High

### 1. “Live Demo” links jump to the top of the page

- **Where:** Project cards on home and `/projects` (`liveDemoHref: "#"` in `src/data/projects.ts`)
- **Repro:** Open `#projects` → click any **Live Demo** link
- **Observed:** URL becomes `/#`, `scrollY` resets to `0`; user leaves the projects section
- **Expected:** Open a real demo URL, or omit/disable the control until a URL exists

### 2. “Download Resume” does not download a resume

- **Where:** Hero CTA → `scrollToHash("#resume")`; `#resume` is an `sr-only` placeholder on `HomePage`
- **Repro:** Click **Download Resume**
- **Observed:** Smooth-scrolls to a hidden “Resume anchor placeholder”; no file download
- **Expected:** Download a PDF/DOC (or open a hosted resume URL)

### 3. Unknown routes show the default React Router error UI

- **Where:** `/does-not-exist` (no route `errorElement`)
- **Observed:** “Unexpected Application Error!” / “404 Not Found” with the stock Remix/RR developer message
- **Expected:** Branded 404 with a link back home

---

## Medium

### 4. Hash navigation ignores the fixed navbar

- **Where:** `scrollToHash` / `ScrollManager` use `scrollIntoView({ block: "start" })`; no `scroll-margin` / `scroll-padding` in CSS
- **Repro:** From `/projects`, click **About** (or use FAB → AI section)
- **Observed:** Target section top ≈ `0` while header height ≈ `65px` — headings sit under the fixed bar
- **Expected:** Offset by header height (e.g. `scroll-margin-top` on sections or padded scroll)

### 5. Hero social links do not match profile URLs in site data

- **Where:** `src/components/Hero.tsx` hardcodes `https://github.com` and `https://linkedin.com`
- **Expected:** Use `socialLinks` / handles from `src/data/site.ts` (`github.com/ebadur`, `linkedin.com/in/ebadur`) — footer already does

### 6. Project GitHub links are generic and open in the same tab

- **Where:** `src/data/projects.ts` → `githubHref: "https://github.com"`; `ProjectCard` has no `target="_blank"` / `rel="noopener noreferrer"`
- **Observed:** All project GitHub CTAs go to GitHub’s homepage in the same tab
- **Expected:** Per-project repo URLs (or hide until ready) + safe external-link attributes

### 7. Navbar monogram image fails to load

- **Where:** `site.monogramUrl` (remote `lh3.googleusercontent.com/aida/...`)
- **Observed:** Network `net::ERR_BLOCKED_BY_ORB`; image `naturalWidth` / `naturalHeight` = `0`
- **Expected:** Local asset under `src/assets/` or a stable public URL that loads reliably

---

## Low / content

### 8. Placeholder copy still visible in production UI

- Experience: `[Start Date]`, `[Technology Company / Studio]`, `[Dates]`, etc.
- Milestones: `[Year]`, `[Cloud & Architecture Certification Placeholder]`, …
- Testimonials: `[Colleague / Lead Engineer]`, `[QA Lead / Dummy]`, …

### 9. Contact form is client-only demo

- Submit shows “Message Sent” / “Message queued successfully” after a timeout, then resets; no backend or mailto handoff of form fields

### 10. Document title is the same on every route

- `/` and `/projects` both use `Ebadur Rahman — Software Engineer` (no page-specific title)

---

## What passed

| Area | Result |
|------|--------|
| Home sections render (Hero → Contact + Footer + FAB) | Pass |
| Desktop nav hash links (`#about`, `#projects`, `#contact`, Let’s Talk) | Pass (offset issue #4) |
| `/projects` + **Back to selected work** → `#projects` | Pass |
| Cross-route nav (`/projects` → About) | Pass (offset issue #4) |
| Contact form fill + demo submit (fields clear) | Pass |
| AI suggested prompt reply | Pass |
| Credential lightbox open / close | Pass |
| Testimonials pagination (desktop + mobile page counts) | Pass |
| Mobile **Open menu** sheet with links + Let’s Talk | Pass |
| AI FAB scrolls to `#ai-assistant-section` | Pass (offset issue #4) |

---

## Suggested fix order

1. Resume download (real file or remove CTA)  
2. Replace or remove `href="#"` Live Demo links  
3. Hash scroll offset for fixed header  
4. Align Hero / project outbound URLs + `target`/`rel`  
5. Custom `errorElement` 404  
6. Local monogram asset  
7. Replace placeholder content and per-route titles  
