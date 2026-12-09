# Nadim Mahmud Parvez — Portfolio

Personal portfolio of a Product Designer (UX/UI). Homepage built from the Figma "Direction A — Grid Editorial" design.

**Stack:** Next.js (App Router) · Tailwind CSS v4 · Motion · Lenis · Geist + Instrument Serif

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit content

All text lives in **`src/data/site.ts`** — profile, stats, projects, experience, skills, tools, education.
Change it there; no need to touch the components.

## Still to add

- `public/Nadim_Mahmud_Parvez_CV.pdf` — the "Download CV" buttons link here

- Real project images: set `image` on a project in `src/data/site.ts` (ActionAid done; files in `public/projects/`)
- Tool logos are in `public/logos/` (from the Figma "Logos" frame) — add a file and an entry in `tools` to show more
- Dribbble / Behance links in `profile.socials`

## Work index

- `/work` lists `allProjects` from `src/data/site.ts` with category filters and a Grid / List switch
  (list view shows a sticky hover preview). `featured: true` projects also appear on the homepage.

## Case studies

- `/work/actionaid-erp` — content in `src/data/case-actionaid.ts`, interactive parts in `src/components/case/`
- `/work/actionaid-payroll` — content in `src/data/case-payroll.ts` (persona switcher, affinity board, payroll pipeline, allocation slider, draggable IA map)
- `/work/somriddhi` — content in `src/data/case-somriddhi.ts`, interactive parts in `src/components/case/somriddhi/` (panel merge, role switcher, "before you pay" checklist, login toggle, OTP demo, AI review, phone with tabs)
- `/work/ghuri` — concept; content in `src/data/case-ghuri.ts`, interactive parts in `src/components/case/ghuri/` (AI trip planner, booking flow phone, wallet picker, radius scale, shot strip)
- `/work/digigo` — content in `src/data/case-digigo.ts`, interactive parts in `src/components/case/digigo/` (handover map, KPI chain, QA spotter, attendance and expense pickers)
- `/work/hrx` — content in `src/data/case-hrx.ts`, interactive parts in `src/components/case/hrx/` (compare slider, nav merge, squint test, type/spacing/colour toggles, system meters, theme toggle)
  (Before/After switch, live check-in demo, dashboard tabs, decisions accordion, scroll progress bar).
- Link a project card to its page with `href` in `projects` (`src/data/site.ts`).

## Design system

Live docs at **`/design-system`** (colors, type scale, spacing, radius, shadow, components, rules).

Tokens live in `src/app/globals.css` (`@theme`) and use the **same names as the Figma variables and text styles**
(collections `Portfolio / Color` and `Portfolio / Dimension`):

| Figma | Code |
|---|---|
| `color/accent` | `text-accent`, `bg-accent`, `var(--color-accent)` |
| `spacing/section` | `py-section`, `var(--spacing-section)` |
| `radius/xl` | `rounded-xl` |
| `Heading/H2` | `text-h2` |
| `Shadow/Card` | `shadow-card` |

Avoid naming a font-size token the same as a colour token (e.g. `text-chip`) — Tailwind can't tell them apart.

## Animations

`src/components/motion.tsx`

- `AnimatedText` — split-text reveal (`effect="blur" | "fade-up" | "mask"`, `split="word" | "char"`).
  Wrap a word in `*asterisks*` to render it as the orange italic serif accent.
- `Stagger` / `StaggerItem` — staggered reveal for mixed content (the hero headline with pills)
- `Reveal` — scroll-in for blocks · `Counter` — count-up numbers
- All animations respect `prefers-reduced-motion`; split text keeps an `aria-label` for screen readers.

## Deploy

Import the repo on [vercel.com/new](https://vercel.com/new) — no config needed. Every push to `main` redeploys.
