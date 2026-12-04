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
- Your photo in the About section (`src/app/page.tsx`, search "Your photo here")
- Real project images in place of the screen mocks (`ProjectCard`)
- Official tool logos: put SVGs in `public/logos/` and set `logo` in the `tools` array
- Dribbble / Behance links in `profile.socials`

## Animations

`src/components/motion.tsx`

- `AnimatedText` — split-text reveal (`effect="blur" | "fade-up" | "mask"`, `split="word" | "char"`).
  Wrap a word in `*asterisks*` to render it as the orange italic serif accent.
- `Stagger` / `StaggerItem` — staggered reveal for mixed content (the hero headline with pills)
- `Reveal` — scroll-in for blocks · `Counter` — count-up numbers
- All animations respect `prefers-reduced-motion`; split text keeps an `aria-label` for screen readers.

## Deploy

Import the repo on [vercel.com/new](https://vercel.com/new) — no config needed. Every push to `main` redeploys.
