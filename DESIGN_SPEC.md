# Portfolio Design Spec — Engineered Clarity

Full design reference derived from the Stitch design package:

`/home/sji-syl-ebadur/Downloads/stitch_engineer_portfolio_design_system/`

| Source file | Purpose |
|-------------|---------|
| `DESIGN.md` | Design system tokens, brand rules, component specs |
| `code.html` | Complete single-page HTML/Tailwind mockup (implementation source of truth for layout & content) |
| `screen.png` | Full-page visual reference screenshot |

This document explains the design end-to-end so implementation can proceed without re-reading the raw sources. **Do not treat this as finished product content** — several fields are placeholders.

---

## 1. Brand & design philosophy

**System name:** Engineered Clarity

**Personality:** Senior software engineer — precise, disciplined, architectural, intentional. Quiet confidence and technical mastery over visual noise. Every element should carry informational or interaction value; no decorative flourishes for their own sake.

**Design movement:** Modern Technical Minimalism fused with Swiss Typographic Precision.

| Principle | What it means in the UI |
|-----------|-------------------------|
| Generous structural space | Deliberate rhythm; focus on achievements, architecture narratives, and code artifacts |
| Architectural structure | Hairline dividers, grid alignment, crisp geometric surfaces |
| Refined materiality | White cards on a soft tinted canvas; electric violet only for interactive focal points |
| Tone | Professional, intelligent, articulate, trustworthy |

**Primary audience:** Tech leads, engineering directors, discerning product partners.

**Subject:** Ebadur Rahman — Software Engineer.

---

## 2. Color system

The design package defines colors in two slightly different ways. Prefer the **token set used by `code.html`** for implementation (Material-style semantic tokens). Keep the prose palette as a secondary reference for intent (especially accent `#6C63FF`).

### 2.1 Semantic tokens (from frontmatter / Tailwind config)

These are what the mock actually wires into Tailwind:

| Token | Hex | Role |
|-------|-----|------|
| `background` / `surface` / `surface-bright` | `#faf8ff` | Page canvas |
| `surface-dim` | `#d5d9ee` | Dimmed surface |
| `surface-container-lowest` | `#ffffff` | Card / elevated white |
| `surface-container-low` | `#f2f3ff` | Alternating section tint, soft panels |
| `surface-container` | `#eaedff` | Borders, chip borders, mid containers |
| `surface-container-high` | `#e3e7fc` | Project card media backgrounds |
| `surface-container-highest` / `surface-variant` | `#dde2f6` | Timeline rail, stronger surfaces |
| `on-surface` / `on-background` | `#161b2a` | Primary text |
| `on-surface-variant` | `#464555` | Body / supporting text |
| `secondary` | `#5c5e6a` | Meta, captions |
| `outline` | `#777587` | Placeholders / muted outline |
| `outline-variant` | `#c7c4d8` | Soft outline |
| `primary` | `#4d41df` | Primary CTA / accent |
| `on-primary` | `#ffffff` | Text on primary |
| `primary-container` | `#675df9` | Primary hover |
| `on-primary-container` | `#fffbff` | Text on primary container |
| `inverse-surface` | `#2b303f` | Dark overlay chips (e.g. photo badge) |
| `inverse-on-surface` | `#eef0ff` | Text on inverse |
| `inverse-primary` | `#c4c0ff` | Inverse primary |
| `tertiary` | `#4f45d3` | Tertiary accent |
| `tertiary-container` | `#6861ed` | Tertiary container / soft blobs |
| `error` | `#ba1a1a` | Error |
| `error-container` | `#ffdad6` | Error background |
| `on-error-container` | `#93000a` | Error text |
| `primary-fixed` | `#e3dfff` | Fixed primary tint |
| `primary-fixed-dim` | `#c4c0ff` | Dim fixed primary |
| `surface-tint` | `#4f44e2` | Surface tint |

### 2.2 Prose palette intent (DESIGN.md narrative)

Use as guidance when the mock feels ambiguous:

| Intent | Hex | Notes |
|--------|-----|-------|
| Canvas base | `#F8F9FC` | Soft technical white |
| Card surface | `#FFFFFF` | Content framing |
| Dark / terminal | `#171923` | High-contrast panels, footer blocks (spec); mock footer uses light surface instead |
| Primary text | `#171923` | Near-black ink |
| Secondary text | `#73788A` | Metadata |
| Muted text | `#A0A5B5` | Inactive / placeholders |
| Accent | `#6C63FF` | CTAs, focus, callouts |
| Accent hover | `#574EDB` | Deepened violet |
| Accent wash | `#F0EFFF` | Tags, hover washes |
| Divider | `#E8EAF2` | Hairlines |
| Success / live | `#10B981` | Availability pulse, success states |
| Warning (syntax) | `#F59E0B` | Code highlight amber |
| Form error (prose) | `#EF4444` | Input error |

**Implementation note:** Resolve the `#4d41df` (token) vs `#6C63FF` (prose) accent discrepancy before shipping. Recommend locking one accent and deriving hover/wash from it.

---

## 3. Typography

### 3.1 Families

| Family | Use |
|--------|-----|
| **Geist** | All UI copy: display, headlines, body, captions |
| **JetBrains Mono** | Tech chips, status labels, section eyebrows, engineering metadata, code-like UI |

Current project uses Inter Variable — **swap to Geist + JetBrains Mono** to match the design.

### 3.2 Scale

| Token | Size / line / weight / tracking | Use |
|-------|----------------------------------|-----|
| `display-hero` | 56px / 64px / 700 / -0.03em | Hero name (desktop) |
| `display-hero-mobile` | 38px / 46px / 700 / -0.025em | Hero name (mobile) |
| `headline-lg` | 36px / 44px / 700 / -0.02em | Section titles |
| `headline-lg-mobile` | 28px / 36px / 700 / -0.015em | Section titles (mobile) |
| `headline-md` | 28px / 36px / 600 / -0.015em | Hero role subtitle |
| `headline-sm` | 22px / 30px / 600 / -0.01em | Card titles (often overridden smaller in mock) |
| `body-lg` | 18px / 28px / 400 / -0.005em | Lead paragraphs |
| `body-base` | 16px / 26px / 400 / 0 | Default body |
| `body-sm` | 14px / 22px / 400 / 0 | Dense copy, nav links |
| `label-mono` | 13px / 18px / 500 / 0.01em | Section eyebrows, dates |
| `label-mono-sm` | 11px / 16px / 500 / 0.02em | Chips, status, micro labels |
| `caption` | 12px / 16px / 500 / 0.01em | Fine print |

Body line-height target: at least ~1.6× for readable paragraphs.

### 3.3 Section label pattern

Almost every section uses:

1. Uppercase mono eyebrow in `primary` (e.g. `ABOUT ME`, `EXPERIENCE`)
2. Bold Geist headline
3. One supporting sentence in secondary/muted color

---

## 4. Layout & spacing

### 4.1 Container & grid

| Breakpoint | Columns | Gutters | Edge margins | Section vertical rhythm |
|------------|---------|---------|--------------|-------------------------|
| Desktop (≥1024px) | 12 | 2rem | 4rem (`margin-desktop`) | 64–96px (`space-3xl`–`space-4xl`) |
| Tablet (768–1023px) | 8 | 1.5rem | 2rem | Mid |
| Mobile (<768px) | 4 | 1rem | 1.5rem | ~48px (`space-2xl`) |

**Max content width:** `1200px`, centered.

**Base grid:** 8pt with 4pt sub-grid.

### 4.2 Spacing tokens

| Token | Value |
|-------|-------|
| `space-xs` | 0.25rem |
| `space-sm` | 0.5rem |
| `space-md` | 1rem |
| `space-lg` | 1.5rem |
| `space-xl` | 2rem |
| `space-2xl` | 3rem |
| `space-3xl` | 4rem |
| `space-4xl` | 6rem |
| `gutter-sm` | 1rem |
| `gutter` | 1.5rem |
| `gutter-lg` | 2rem |
| `margin` | 1.5rem |
| `margin-tablet` | 2rem |
| `margin-desktop` | 4rem |

**Card padding:** 32px desktop / 20px mobile (spec); mock often uses `p-space-lg` (24px) or `p-space-xl` (32px).

### 4.3 Radius tokens

| Token | DESIGN.md | code.html Tailwind | Recommended for cards/buttons |
|-------|-----------|--------------------|-------------------------------|
| sm | 0.25rem | — | Micro |
| DEFAULT | 0.5rem | 0.25rem (mismatch) | Buttons / inputs → **0.5rem** per prose |
| md | 0.75rem | — | — |
| lg | 1rem | 0.5rem (mismatch) | Cards → **1rem** / `rounded-2xl` (~16px) as in mock |
| xl | 1.5rem | 0.75rem (mismatch) | Dialogs |
| full | 9999px | 9999px | Pills |

**Practical rule from the mock:** primary cards use ~16px (`rounded-2xl`); buttons/inputs ~12px (`rounded-xl`); nav pill cluster and status chips use `rounded-full`.

---

## 5. Elevation & depth

| Level | Treatment |
|-------|-----------|
| 0 — Canvas | Flat tinted background, no shadow |
| 1 — Cards | White + `1px` hairline border + soft dual shadow: `0 1px 3px rgba(23,25,35,0.03), 0 4px 12px rgba(23,25,35,0.025)` |
| 2 — Hover | Slight lift (`translateY(-2px)` in spec; mock mostly intensifies shadow) + stronger shadow with faint violet: `0 4px 6px -1px rgba(23,25,35,0.04), 0 12px 24px -4px rgba(108,99,255,0.06)` |
| 3 — Sticky / floating | White ~90–95% opacity, `backdrop-blur(12px)`, `0 10px 30px -5px rgba(23,25,35,0.08)`, hairline bottom border |

Hero also uses large soft primary/tertiary blurred orbs (`blur-3xl`, low opacity) behind content — atmosphere, not the main visual idea.

---

## 6. Component patterns

### 6.1 Buttons

| Variant | Style |
|---------|-------|
| **Primary** | Solid primary fill, white text, medium weight. Hover → primary-container / deepened violet; slight lift + violet glow. Focus: white + primary double ring. Padding ~10×20 (base) / 8×16 (sm). |
| **Secondary / outline** | White surface, hairline border, dark text. Hover → muted border + light canvas fill. |
| **Ghost** | Transparent, secondary text. Hover → accent wash + primary text. |

Mock CTAs often add a Material arrow icon (`arrow_forward`, `send`, `download`).

### 6.2 Chips & badges

- **Tech stack:** JetBrains Mono ~11–12px, dark text, soft container bg, optional hairline border, padding ~4×10.
- **Highlighted chip:** Primary wash + primary text (e.g. “AI Systems”).
- **Availability:** Pill with pulsing `#10B981` 6–8px dot + mono status copy.

### 6.3 Cards

White (`surface-container-lowest`), ~16px radius, hairline border, soft shadow. Hover: stronger shadow. Project cards: media band on top, body, footer row with case-study + GitHub/Live links; external icons may rotate 45° on hover (spec).

### 6.4 Inputs

White/low-container fill, hairline border, ~8–12px radius, Geist body. Placeholder muted. Focus: primary border + `0 0 0 3px` primary/15% ring. Error: red border/text.

### 6.5 Code / architecture callouts (spec)

Dark terminal `#171923`, ~12px radius, JetBrains Mono light text, syntax colors violet / emerald / amber. Optional macOS dots + copy button. Project cards approximate this with light “fake UI” previews instead of full dark terminals.

### 6.6 Navigation header

- Sticky, height **64px**
- Backdrop blur over translucent surface
- Left: monogram + name
- Center (lg+): pill cluster nav (`Home`, `About`, `Experience`, `Projects`, `Skills`, `Contact`) with active state as white pill + primary text
- Right: primary “Let’s Talk” CTA
- Mobile: center nav hidden in mock (no hamburger implemented in HTML — needs a mobile menu decision)

### 6.7 Icons

Mock uses **Material Symbols Outlined**. Project stack is configured for **Lucide React**. Map Material icon names to Lucide equivalents during implementation (e.g. `arrow_forward` → `ArrowRight`, `smart_toy` → `Bot`, etc.).

---

## 7. Page information architecture

Single-page scrolling portfolio. Anchor IDs used in the mock:

| Section | Anchor | Purpose |
|---------|--------|---------|
| Header | — | Global nav + CTA |
| Hero | (top / `#`) | Identity + primary CTAs |
| About | `#about` | Bio + four strengths |
| Experience | `#experience` | Career timeline |
| Projects | `#projects` | Selected work (2×2) |
| Skills | `#skills` | Tech categories |
| Milestones | (none) | Achievements |
| Testimonials | (none) | Kind words |
| AI Assistant | `#ai-assistant-section` | Interactive Q&A |
| Contact | `#contact` | Form + details |
| Footer | — | Nav, connect, legal |

Also referenced but not fully built as sections: `#resume`.

---

## 8. Section-by-section detail

### 8.1 Hero

**Layout:** 12-col; copy `col-span-7`, portrait `col-span-5`. Soft violet blur orbs in background. Bottom border under section.

**Content hierarchy:**
1. Availability pill — green pulse + “Available for engineering roles & consulting”
2. “Hello, I'm”
3. Display name: **Ebadur Rahman**
4. Role in primary: **Software Engineer**
5. Lead paragraph (body-lg)
6. Architecture callout row (icon + short expertise line)
7. CTAs: “Explore My Work” (primary), “Let’s Connect” (outline), “Download Resume” (ghost + download icon)
8. “Signals” social row: GitHub, LinkedIn, Email
9. Portrait card: square photo, dark “env: production ready” badge, tech chips (TypeScript, Next.js, PostgreSQL, AI Systems)
10. Footer strip: scroll hint + “Core focuses” chips (Distributed Systems, LLM Applications, Performance Tuning)

### 8.2 About

**Layout:** 5 / 7 columns.

- Left: eyebrow, “A little about me.”, short lead, Download Resume link
- Right: two body paragraphs + 2×2 strength grid (dot + title + short description):
  - Software Development
  - Full-Stack Engineering
  - Problem Solving
  - Modern Technologies

Section background: `surface-container-low`.

### 8.3 Experience

**Layout:** Vertical timeline with left rail + node markers.

- Current role: primary filled node + ring; “Present / Current” badge
- Past roles: muted nodes
- Each card: employment type, date range (mono), title, company · location, bullet achievements, tech chips

**Placeholder content in mock:** company names, dates, locations (`[Technology Company / Studio]`, `[Dates]`, etc.).

Three roles shown:
1. Senior / Full-Stack Software Engineer (current)
2. Software Engineer
3. Junior Software Engineer

### 8.4 Projects (Selected Work)

**Layout:** Header + link “Discuss custom development”; **2×2 card grid**.

| Project | Category | Stack (as shown) |
|---------|----------|------------------|
| Enterprise Resource & Workflow Platform | Business Applications | Next.js, PostgreSQL, Supabase, Tailwind |
| NeuralDoc · Intelligent Knowledge Retrieval | AI-Powered Application | Python/FastAPI, LangChain, OpenAI API, Vector DB |
| DevPulse · Real-Time Metrics & Observability | Developer Tools | Node.js, WebSockets, TypeScript, Docker |
| CommerceEngine · Headless Checkout System | Full-Stack Web App | React, Stripe API, Redis, Express |

Each card: illustrative preview band (fake UI), title, description, tech chips, footer with View Case Study / GitHub / Live Demo. Bottom CTA: “View All Archived Projects & Repositories”.

### 8.5 Skills (Technical Expertise)

**Layout:** 1 / 2 / 3 column grid of category cards.

| Category | Example skills |
|----------|----------------|
| Languages | JavaScript, TypeScript, HTML5, CSS3 |
| Frontend | React, Next.js, Tailwind CSS, State Management |
| Backend | Node.js, Express.js, REST APIs, GraphQL |
| Databases | PostgreSQL, MongoDB, Supabase, Redis |
| Tools & DevOps | Git/GitHub, Docker, AWS, Linux, Cursor IDE |
| AI & Frontier | Generative AI, LLMs, RAG, AI Agents, MCP |

Primary-colored dots mark stronger/emphasized skills; AI category uses primary wash chips for headline skills.

### 8.6 Milestones

Three equal cards: certification, hackathon, open-source/speaker. Mostly **placeholder** titles, years, credential IDs. Icons: verified, trophy, menu_book.

### 8.7 Testimonials (“Kind Words”)

Three quote cards: italic quote, avatar initials circle, placeholder name + role. Perspectives framed as Lead Engineer, Product Manager, Engineering Director.

### 8.8 AI Portfolio Assistant

Centered chat panel:
- Header: bot icon, “Portfolio AI Assistant”, online pulse, “Model v2.4”
- Thread with sample user/assistant messages
- Suggested prompt chips
- Input + send
- Floating fixed FAB bottom-right: “Ask AI Assistant” (scrolls to section)

Mock logic: keyword-based canned replies (technology, experience, projects, contact). Real implementation would need an API / agent later.

### 8.9 Contact

**Layout:** 5 / 7 columns.

- Left: headline “Let’s build something meaningful together.”, pitch, email card, location card (Bangladesh · UTC+6, marked editable), availability pulse, GitHub/LinkedIn text links
- Right: “Send a Message” form — Full Name*, Email*, Subject (optional), Message*, Send button, success feedback

### 8.10 Footer

Light `surface-container-low` (not the dark terminal footer described in prose). Columns: brand + availability, Navigation, Connect, Back to top. Bottom bar: © line + `v2.4.0 · London / Remote`.

**Inconsistency to resolve:** contact says Bangladesh; footer says London / Remote.

---

## 9. Motion & interaction

Intentional motions present in the mock:

1. Availability / online **pulse** / ping on green dots
2. Scroll hint **bounce** on downward arrow
3. Button **active scale** (`active:scale-[0.98]`) and hover color transitions
4. Card **shadow intensify** on hover
5. AI FAB **scale** on hover/active
6. Suggested AI reply delay (~700ms) + typing indicator
7. Contact submit → Sending → green success → reset (~5s)

Spec also calls for external-link icon **45° rotate** on project card hover (150ms ease-out).

Ship at least 2–3 intentional motions; avoid decorative noise.

---

## 10. Content & data inventory

### Locked / semi-locked identity

| Field | Value in mock |
|-------|----------------|
| Name | Ebadur Rahman |
| Role | Software Engineer |
| Email | contact@ebadurrahman.dev |
| Location (contact) | Bangladesh (Available worldwide / UTC+6) |
| Location (footer) | London / Remote — **conflicts** |
| Social | github.com / linkedin.com placeholders; footer shows `github.com/ebadur`, `linkedin.com/in/ebadur` |
| Logo | Remote Google-hosted ER monogram URL |
| Portrait | Remote Google-hosted portrait URL |

### Placeholder / to replace before launch

- Experience companies, dates, locations, possibly bullets
- Milestone titles, years, credentials
- Testimonial names, titles, companies (and optionally photos)
- Real project screenshots vs fake UI previews
- Resume download target (`#resume` is a stub)
- Real AI backend (mock is client-side keyword replies)
- Mobile navigation pattern
- Accent hex final choice
- Footer location / version string

---

## 11. Mapping to this React project

Existing stack (from `SETUP.md`):

| Layer | Project today | Design expects |
|-------|---------------|----------------|
| React 19 + Vite + TS | Yes | Yes |
| Tailwind v4 | Yes | Yes (mock used CDN v3-style config) |
| Fonts | Inter Variable | Geist + JetBrains Mono |
| Icons | Lucide | Material Symbols (map to Lucide) |
| UI kit | shadcn/ui (Base UI) | Custom Tailwind patterns; reuse Button/Input/Card where they fit |
| Routing | Planned React Router data mode | Single-page anchors today; routing optional for case studies later |

### Suggested implementation shape (when coding starts)

- Tokens → CSS variables in `src/index.css` (Tailwind v4 `@theme`)
- Sections → `src/components/` (Navbar, Hero, About, Experience, ProjectCard, Skills, …)
- Page composition → `src/pages/` thin home page
- Shared copy/data → `src/lib/` or `src/data/` so placeholders are easy to edit
- Keep entry/root thin; do not dump full page markup in `App`

---

## 12. Open decisions — resolved for v1

1. **Accent color:** `#4d41df` token system (and related Material-style surfaces).
2. **Location copy:** Bangladesh (Available worldwide / UTC+6); footer uses Bangladesh / Remote.
3. **Mobile nav:** hamburger + sheet drawer.
4. **Fonts:** Geist Variable + JetBrains Mono via `@fontsource` packages.
5. **Case studies:** same-page anchors in v1 (router shell ready for later routes).
6. **AI assistant:** demo-only keyword replies (no backend).
7. **Contact form:** frontend-only success state (no email API).
8. **Assets:** remote Google-hosted monogram + portrait URLs (local download returned 403).
9. **Radius tokens:** follow visual mock (`rounded-2xl` cards, `rounded-xl` controls).
10. **Footer:** light surface footer matching `code.html` mock.

---

## 13. Acceptance checklist (visual + structural)

When implementing, the first viewport and full page should match:

- [ ] Soft tinted canvas, not flat pure white only
- [ ] Sticky blurred header with logo, pill nav (desktop), primary CTA
- [ ] Hero: availability, name, role, bio, CTAs, socials, framed portrait + chips
- [ ] Alternating section surface tints
- [ ] Timeline experience with active primary node
- [ ] 2×2 project cards with preview bands and footer actions
- [ ] 6 skill category cards
- [ ] Milestones + testimonials grids
- [ ] AI chat panel + floating launcher
- [ ] Contact split layout + form
- [ ] Footer with nav / connect / back to top
- [ ] Geist + JetBrains Mono hierarchy
- [ ] Violet used mainly for interaction/focus, not purple wash overload
- [ ] Responsive: stacks cleanly below `lg` / `md`
- [ ] Keyboard-focusable controls with visible focus rings

---

## 14. Source of truth priority

When sources disagree:

1. **Visual:** `screen.png` for overall composition
2. **Structure & copy:** `code.html`
3. **Token names & prose rules:** `DESIGN.md`
4. **This file:** consolidated explanation for the React build

---

*Generated as a pre-implementation reference. Update this doc when open decisions are resolved.*
