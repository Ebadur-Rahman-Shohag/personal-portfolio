# Personal Portfolio — Project Setup

Reference for the stack, tooling, and conventions used in this project.

## Stack

| Layer | Choice | Notes |
|-------|--------|--------|
| UI library | **React 19** | Functional components only |
| Language | **TypeScript** (strict) | `.ts` / `.tsx` only — no new `.js` / `.jsx` under `src/` |
| Bundler / dev server | **Vite 8** | `@vitejs/plugin-react` |
| Styling | **Tailwind CSS v4** | Via `@tailwindcss/vite` (no classic `tailwind.config.js`) |
| Component kit | **shadcn/ui** | Style: `base-nova`, Base UI primitives (`@base-ui/react`) |
| Icons | **Lucide React** | Configured in `components.json` |
| Class helpers | **`cn` + `class-variance-authority`** | Merging + variants (`cva`) |
| Animation utilities | **tw-animate-css** | Imported in `src/index.css` |
| Font (current) | **Inter Variable** (`@fontsource-variable/inter`) | Loaded in `src/index.css` |

### Planned conventions (Cursor rules)

These are the intended patterns for the app (install packages when you start using them):

| Concern | Approach |
|---------|----------|
| Routing | React Router **data mode** — `createBrowserRouter` + `RouterProvider` |
| Simple state | `useState` |
| Complex state | `useReducer` |
| Shared app state | React Context API (`createContext`) |
| Route / server data | React Router `loader` / `action` (not Context) |

> `react-router` is specified in project rules but is **not installed yet**. Add it when routing is introduced: `npm i react-router`.

---

## Quick start

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173/`.

### Scripts

| Command | What it does |
|---------|----------------|
| `npm run dev` | Start Vite dev server |
| `npm run typecheck` | TypeScript project references check (`tsc -b`) |
| `npm run build` | `tsc -b` then production Vite build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint over the repo |

---

## Tooling details

### TypeScript

- Config split: `tsconfig.json` → `tsconfig.app.json` (app) + `tsconfig.node.json` (Vite config)
- Strict mode enabled; path alias `@/*` → `./src/*`
- Env types: `src/vite-env.d.ts` (`vite/client`)
- Public env vars must use `import.meta.env.VITE_*`

### Vite

- Config: `vite.config.ts`
- Plugins: React + Tailwind v4
- Alias: `@` → `src/`

### ESLint

- Flat config: `eslint.config.js`
- Lints `**/*.{ts,tsx}` with `typescript-eslint` + React Hooks + React Refresh
- `src/components/ui/**` allows non-component exports (shadcn `buttonVariants` pattern)

### shadcn/ui

- Config: `components.json`
- CSS entry: `src/index.css`
- TSX components: enabled (`"tsx": true`)
- RSC: off (Vite SPA)
- Base color: `neutral`, CSS variables: on
- Aliases:
  - `@/components` → components
  - `@/components/ui` → UI primitives
  - `@/lib/utils` → `cn` helper
  - `@/hooks` → hooks

**Add a primitive:**

```bash
npx shadcn@latest add <component>
```

Primitives land in `src/components/ui/`. Build feature UI on top of them; don’t fork copies elsewhere.

### Global CSS entry (`src/index.css`)

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "@fontsource-variable/inter";
```

Prefer Tailwind utilities in components. Use design tokens / CSS variables from this file instead of one-off hex when possible. Merge conditional classes with `cn()` from `@/lib/utils`.

---

## Folder layout

Current and intended structure:

```text
personal-portfolio/
├── .cursor/rules/          # Cursor IDE coding rules
├── public/                 # Stable static files (favicon, robots.txt, …)
├── src/
│   ├── assets/             # Bundled images/media (import from code)
│   ├── components/
│   │   ├── ui/             # shadcn primitives only
│   │   └── …               # Feature UI (Hero, Navbar, ProjectCard, …)
│   ├── context/            # Context providers + hooks
│   ├── data/               # Typed portfolio content (projects, skills, site)
│   ├── hooks/              # Shared custom hooks
│   ├── lib/                # Pure helpers (`utils.ts` → cn)
│   ├── pages/              # Route-level pages (thin composition)
│   ├── routes/             # Route config, loaders, actions (or src/router.tsx)
│   ├── types/              # Shared domain types
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── components.json         # shadcn config
├── eslint.config.js
├── index.html
├── package.json
├── SETUP.md                # This file
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

Keep `main.tsx` / root thin: wire providers and the router; keep page markup in pages/sections.

---

## Coding conventions (summary)

Full detail lives in `.cursor/rules/`. High level:

- **DRY / KISS / YAGNI** — readable, small units; extract after duplication appears twice
- **Reusable components** — compose pages from shared sections; prefer shadcn before custom controls
- **TypeScript** — typed props, reducers, context values; no `any` unless unavoidable
- **Content as data** — projects, nav, copy in `src/data/*.ts`
- **Accessibility** — semantic HTML, keyboard/focus, meaningful `alt` / labels
- **Performance** — loaders over ad-hoc fetch effects; lazy images; no memo by default
- **Links** — internal: `Link` / `NavLink`; external: `target="_blank"` + `rel="noopener noreferrer"`
- **SEO** — clear document title / meta per public route when pages exist

### Cursor rules index

| File | Focus |
|------|--------|
| `software-engineering.mdc` | DRY, KISS, YAGNI, clarity |
| `project-conventions.mdc` | Stack, folders, imports |
| `typescript.mdc` | TS-only standards |
| `react-components.mdc` | Components & hooks |
| `react-router.mdc` | Data-mode routing |
| `state-and-context.mdc` | useState / useReducer / Context |
| `tailwind-css.mdc` | Utilities, `cn`, `cva`, shadcn |
| `accessibility.mdc` | a11y |
| `effects-and-performance.mdc` | useEffect & performance |
| `naming-and-structure.mdc` | Naming + `src/data/` |
| `forms-and-ui-states.mdc` | Forms, loading/empty/error |
| `seo-security-assets.mdc` | SEO, safe links, assets, shadcn workflow |

---

## Design reference

A Stitch design system export exists alongside this work (`stitch_engineer_portfolio_design_system/DESIGN.md` — “Engineered Clarity”: surfaces, violet accent, Geist / JetBrains Mono in the design doc).

Wire tokens from that design into `src/index.css` / Tailwind theme when implementing the real UI. Until then, shadcn’s CSS variables + Inter are the active defaults.

---

## Dependencies (installed)

**Runtime:** `react`, `react-dom`, `tailwindcss`, `@tailwindcss/vite`, `shadcn`, `@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react`, `@fontsource-variable/inter`, `tw-animate-css`

**Dev:** `typescript`, `typescript-eslint`, `vite`, `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`, `@types/node`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `@eslint/js`, `globals`

---

## Checklist for new work

1. Use TypeScript (`.ts` / `.tsx`) and `@/` imports  
2. Prefer existing shadcn UI + shared components  
3. Put content in `src/data/`; keep pages thin  
4. Follow `.cursor/rules/` for routing, state, a11y, and styling  
5. Run before finishing: `npm run typecheck` and `npm run lint`
