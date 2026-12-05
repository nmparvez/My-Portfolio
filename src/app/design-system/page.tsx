import type { Metadata } from "next";
import { projects } from "@/data/site";
import { AnimatedText, Counter, RotatingWords } from "@/components/motion";
import { Button, Chip, SectionHead, SectionLabel } from "@/components/ui";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Design System — Nadim Mahmud Parvez",
  description: "Tokens, type scale and components behind this portfolio. Mirrors the Figma variables and text styles.",
};

const colors = [
  { name: "bg", hex: "#F7F7F4", use: "Page background" },
  { name: "surface", hex: "#FFFFFF", use: "Cards, buttons (secondary)" },
  { name: "ink", hex: "#111111", use: "Primary text, primary button" },
  { name: "muted", hex: "#6B6B6B", use: "Secondary text" },
  { name: "line", hex: "#D9D9D4", use: "Borders, dashed rails" },
  { name: "chip", hex: "#ECECE7", use: "Tags, small labels" },
  { name: "soft", hex: "#F3F3EF", use: "Soft chips" },
  { name: "accent", hex: "#FF5A1F", use: "Serif accent, numbers, stickers" },
  { name: "accent-subtle", hex: "#FFF1EA", use: "Accent chip background" },
  { name: "success", hex: "#15803D", use: "Success text" },
  { name: "success-subtle", hex: "#E9F7EE", use: "Success chip background" },
  { name: "online", hex: "#22C55E", use: "Availability dot" },
];

const type = [
  { token: "text-display-xl", figma: "Display/Contact", spec: "Geist Medium · 88 / 1.05 · −5%", sample: "Let's build", cls: "text-display-xl font-medium" },
  { token: "text-display", figma: "Display/Hero", spec: "Geist Medium · 76 / 1.1 · −4%", sample: "Hi, I'm Nadim", cls: "text-display font-medium" },
  { token: "text-h2", figma: "Heading/H2", spec: "Geist Medium · 56 / 1.05 · −4%", sample: "Selected work", cls: "text-h2 font-medium" },
  { token: "text-stat", figma: "Stat/Number", spec: "Geist Medium · 56 / 1 · −4%", sample: "18K+", cls: "text-stat font-medium" },
  { token: "text-pill", figma: "UI/Pill", spec: "Geist Medium · 44 / 1.1 · −3%", sample: "Product Designer", cls: "text-pill font-medium" },
  { token: "text-serif", figma: "Heading/Serif", spec: "Instrument Serif · 36 / 1.1", sample: "Workflow & IA", cls: "text-serif font-serif" },
  { token: "*accent*", figma: "Accent/Serif Italic", spec: "Instrument Serif Italic · 1.14em", sample: "simple", cls: "text-h2 font-serif italic text-accent" },
  { token: "text-h3", figma: "Heading/H3", spec: "Geist Medium · 24 / 1.25 · −2%", sample: "ActionAid ERP Suite", cls: "text-h3 font-medium" },
  { token: "text-h4", figma: "Heading/H4", spec: "Geist Medium · 18 / 1.3", sample: "Rajshahi, Bangladesh", cls: "text-h4 font-medium" },
  { token: "text-body-lg", figma: "Body/Large", spec: "Geist Regular · 19 / 1.55", sample: "I design HRMS, ERP and B2B platforms.", cls: "text-body-lg" },
  { token: "text-lead", figma: "Body/Lead", spec: "Geist Regular · 18 / 1.55", sample: "Section intro copy.", cls: "text-lead" },
  { token: "text-body", figma: "Body/Base", spec: "Geist Regular · 16 / 1.6", sample: "Long-form body text.", cls: "text-body" },
  { token: "text-body-sm", figma: "Body/Small", spec: "Geist Regular · 15 / 1.55", sample: "Card descriptions and meta.", cls: "text-body-sm" },
  { token: "text-button", figma: "UI/Button", spec: "Geist Medium · 15", sample: "View selected work", cls: "text-button font-medium" },
  { token: "text-small", figma: "UI/Small", spec: "Geist Regular · 14", sample: "Footer and fine print", cls: "text-small" },
  { token: "text-tag", figma: "UI/Chip", spec: "Geist Regular · 13", sample: "Information architecture", cls: "text-tag" },
  { token: "text-label", figma: "Label/Mono", spec: "Geist Mono · 13 · +4%", sample: "[03] SELECTED WORK", cls: "text-label font-mono" },
  { token: "text-caption", figma: "Caption/Mono", spec: "Geist Mono · 12 · +4%", sample: "BASED IN", cls: "text-caption font-mono" },
  { token: "text-micro", figma: "Caption/Mono XS", spec: "Geist Mono · 11 · +6%", sample: "CLIENT · ERP SUITE", cls: "text-micro font-mono" },
];

const spacing = [["xs", 4], ["sm", 8], ["md", 16], ["lg", 24], ["xl", 32], ["2xl", 40], ["3xl", 56], ["4xl", 64], ["5xl", 80], ["section", 110]] as const;
const radius = [["sm", 6], ["md", 10], ["lg", 16], ["xl", 20], ["full", 999]] as const;

const componentDocs = [
  {
    name: "Button",
    file: "components/ui.tsx",
    props: "href · variant: primary | secondary · external",
    use: "Primary for the one main action per section; secondary for supporting actions (CV, LinkedIn).",
    a11y: "Rendered as <a>. External links get target=_blank + rel=noopener. Arrow is aria-hidden.",
  },
  {
    name: "Chip",
    file: "components/ui.tsx",
    props: "tone: outline | soft | success | accent · dot",
    use: "Tags, skills, status. Never as a button.",
    a11y: "Static text; colour is never the only signal (label text always present).",
  },
  {
    name: "SectionHead",
    file: "components/ui.tsx",
    props: "label · title (wrap accent in *asterisks*) · sub",
    use: "Every section opens with it. One accent word per heading, max.",
    a11y: "Title is an <h2>; split words are aria-hidden and the full title is the aria-label.",
  },
  {
    name: "ProjectCard",
    file: "components/ProjectCard.tsx",
    props: "project: { title, desc, year, tags, tint, href? }",
    use: "Selected work grid. Replace the screen mock with a real image when available.",
    a11y: "Whole card is one link; title is an <h3>.",
  },
  {
    name: "AnimatedText",
    file: "components/motion.tsx",
    props: "text · effect: blur | fade-up | mask · split: word | char · trigger: load | scroll · stagger · delay",
    use: "Headlines only. Use blur for hero/contact, mask for section titles.",
    a11y: "aria-label holds the plain text; respects prefers-reduced-motion (fades only).",
  },
  {
    name: "Stagger / StaggerItem",
    file: "components/motion.tsx",
    props: "trigger · stagger · delay · label",
    use: "Mixed content that should enter in sequence (hero headline with pills, tool tiles).",
    a11y: "Pass label for headings so screen readers get one clean sentence.",
  },
  {
    name: "RotatingWords",
    file: "components/motion.tsx",
    props: "words · interval (2600ms) · startDelay (1800ms)",
    use: "Hero role pill only. Slot is sized to the longest word so the layout never shifts.",
    a11y: "Decorative (aria-hidden); the parent carries the static role. Stops under reduced motion.",
  },
  {
    name: "Reveal / Counter",
    file: "components/motion.tsx",
    props: "Reveal: delay · y — Counter: value · suffix",
    use: "Reveal for blocks entering on scroll; Counter for the stats row.",
    a11y: "Counter exposes the final value via aria-label.",
  },
];

export default function DesignSystem() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
      <div className="dash-l dash-r">
        <header className="dash-b flex flex-col gap-6 px-6 py-20 sm:px-10 lg:px-16 lg:py-section">
          <a href="/" className="w-fit font-mono text-label text-muted hover:text-accent">← BACK TO HOME</a>
          <AnimatedText as="h1" trigger="load" text="Design *system*." effect="blur" className="text-[48px] font-medium leading-[1.05] tracking-[-0.05em] sm:text-display-xl" />
          <p className="max-w-[640px] text-body-lg text-muted">
            The tokens and components behind this site. Every name here matches a Figma variable or text style
            (collections <span className="font-mono text-label text-ink">Portfolio / Color</span> and{" "}
            <span className="font-mono text-label text-ink">Portfolio / Dimension</span>), so design and code stay in sync.
          </p>
        </header>

        <Block label="01 — COLOR" title="Color">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {colors.map((c) => (
              <div key={c.name} className="overflow-hidden rounded-lg border border-line bg-surface">
                <div className="h-24 border-b border-line" style={{ backgroundColor: c.hex }} />
                <div className="flex flex-col gap-1 p-4">
                  <span className="text-h4 font-medium">{c.name}</span>
                  <span className="font-mono text-caption text-muted">color/{c.name} · {c.hex}</span>
                  <span className="text-small text-muted">{c.use}</span>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block label="02 — TYPOGRAPHY" title="Type scale">
          <div className="flex flex-col">
            {type.map((t) => (
              <div key={t.token} className="dash-t grid items-baseline gap-3 py-6 lg:grid-cols-[260px_1fr]">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-label">{t.token}</span>
                  <span className="text-small text-muted">{t.figma}</span>
                  <span className="font-mono text-micro text-muted">{t.spec}</span>
                </div>
                <span className={`${t.cls} truncate`}>{t.sample}</span>
              </div>
            ))}
          </div>
        </Block>

        <Block label="03 — SPACING, RADIUS & SHADOW" title="Dimensions">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-3">
              <SectionLabel>SPACING · spacing/*</SectionLabel>
              {spacing.map(([k, v]) => (
                <div key={k} className="flex items-center gap-4">
                  <span className="w-20 font-mono text-caption text-muted">{k} · {v}</span>
                  <span className="h-3 rounded-sm bg-accent" style={{ width: v * 3 }} />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <SectionLabel>RADIUS · radius/*</SectionLabel>
                <div className="flex flex-wrap gap-4">
                  {radius.map(([k, v]) => (
                    <div key={k} className="flex flex-col items-center gap-2">
                      <span className="size-20 border border-line bg-surface" style={{ borderRadius: v }} />
                      <span className="font-mono text-caption text-muted">{k} · {v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <SectionLabel>SHADOW · Shadow/Card</SectionLabel>
                <div className="flex h-28 w-56 items-center justify-center rounded-md bg-surface shadow-card font-mono text-caption text-muted">
                  shadow-card
                </div>
              </div>
            </div>
          </div>
        </Block>

        <Block label="04 — COMPONENTS" title="Components">
          <div className="flex flex-col gap-14">
            <Specimen name="Button">
              <Button href="#">Primary action</Button>
              <Button href="#" variant="secondary">Secondary</Button>
            </Specimen>
            <Specimen name="Chip">
              <Chip>Outline</Chip>
              <Chip tone="soft">Soft</Chip>
              <Chip tone="success" dot>Current</Chip>
              <Chip tone="accent">Currently pursuing</Chip>
            </Specimen>
            <Specimen name="SectionHead">
              <SectionHead label="[00] EXAMPLE" title="One *accent* word per heading." />
            </Specimen>
            <Specimen name="ProjectCard">
              <div className="w-full max-w-[560px]"><ProjectCard project={projects[0]} /></div>
            </Specimen>
            <Specimen name="Motion — AnimatedText (blur · fade-up · mask)">
              <div className="flex flex-col gap-4">
                <AnimatedText as="p" text="Blur in, word by word." effect="blur" className="text-h3 font-medium" />
                <AnimatedText as="p" text="Fade up, word by word." effect="fade-up" className="text-h3 font-medium" />
                <AnimatedText as="p" text="Mask reveal from below." effect="mask" className="text-h3 font-medium" />
              </div>
            </Specimen>
            <Specimen name="Motion — RotatingWords · Counter">
              <span className="rounded-full bg-ink px-6 py-3 text-h3 text-white">
                <RotatingWords words={["Product Designer", "UX Designer", "UI Designer"]} startDelay={800} />
              </span>
              <Counter value={18} suffix="K+" className="text-stat font-medium" />
            </Specimen>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left">
                <thead>
                  <tr className="font-mono text-caption text-muted">
                    <th className="py-3 pr-6 font-normal">COMPONENT</th>
                    <th className="py-3 pr-6 font-normal">PROPS</th>
                    <th className="py-3 pr-6 font-normal">WHEN TO USE</th>
                    <th className="py-3 font-normal">ACCESSIBILITY</th>
                  </tr>
                </thead>
                <tbody>
                  {componentDocs.map((c) => (
                    <tr key={c.name} className="dash-t align-top text-body-sm">
                      <td className="py-5 pr-6">
                        <p className="text-h4 font-medium">{c.name}</p>
                        <p className="font-mono text-micro text-muted">{c.file}</p>
                      </td>
                      <td className="py-5 pr-6 font-mono text-caption">{c.props}</td>
                      <td className="py-5 pr-6 text-muted">{c.use}</td>
                      <td className="py-5 text-muted">{c.a11y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Block>

        <Block label="05 — PRINCIPLES" title="Rules of restraint" last>
          <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {[
              "One signature animation per section.",
              "Max one serif/italic accent word per heading.",
              "One accent colour across the whole site.",
              "Blur only on headings — never on body text.",
              "One marquee/tool strip on the page.",
              "At most one dark block per page.",
              "Every animation respects prefers-reduced-motion.",
              "No fake logos, skill-% bars or invented metrics.",
            ].map((r, i) => (
              <li key={r} className="dash-t flex gap-4 pt-4 text-body">
                <span className="font-mono text-label text-accent">{String(i + 1).padStart(2, "0")}</span>
                {r}
              </li>
            ))}
          </ol>
        </Block>
      </div>
    </main>
  );
}

function Block({ label, title, children, last }: { label: string; title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <section className={`${last ? "" : "dash-b"} flex flex-col gap-10 px-6 py-20 sm:px-10 lg:px-16 lg:py-section`}>
      <div className="flex flex-col gap-3">
        <SectionLabel>{label}</SectionLabel>
        <h2 className="text-[40px] font-medium sm:text-h2">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Specimen({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <span className="font-mono text-caption text-muted">{name.toUpperCase()}</span>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-surface p-8">{children}</div>
    </div>
  );
}
