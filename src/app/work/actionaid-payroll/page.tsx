import type { Metadata } from "next";
import Image from "next/image";
import {
  designSystem, goals, impact, meta, overview, painPoints, personas, pipeline, principles, research, screens,
} from "@/data/case-payroll";
import { profile } from "@/data/site";
import { AnimatedText, Counter, Reveal } from "@/components/motion";
import { Button, SectionHead, SectionLabel } from "@/components/ui";
import ScrollProgress from "@/components/case/ScrollProgress";
import DashboardTabs from "@/components/case/DashboardTabs";
import PersonaSwitcher from "@/components/case/PersonaSwitcher";
import AffinityBoard from "@/components/case/AffinityBoard";
import PayrollPipeline from "@/components/case/PayrollPipeline";
import AllocationSlider from "@/components/case/AllocationSlider";
import PanImage from "@/components/case/PanImage";
import { caseIcons } from "@/components/case/icons";

const GREEN_ACCENT = "font-serif italic text-[#0A8475] text-[1.14em] tracking-normal";

export const metadata: Metadata = {
  title: "ActionAid Payroll Management System · Case study · Nadim Mahmud Parvez",
  description: meta.intro,
  alternates: { canonical: "/work/actionaid-payroll" },
  openGraph: {
    title: "ActionAid Payroll Management System — case study",
    description: meta.intro,
    url: "/work/actionaid-payroll",
    type: "article",
    images: [{ url: "/og/actionaid-payroll.jpg", width: 1200, height: 627, alt: "ActionAid Payroll Management System — case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/actionaid-payroll.jpg"] },
};

const SECTION = "dash-b px-6 py-20 sm:px-10 lg:px-16 lg:py-section";
const GREEN = "#0A8475";

export default function PayrollCaseStudy() {
  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 lg:px-20">
          <a href="/" className="text-[22px] font-semibold tracking-[-0.03em]">{profile.logo}</a>
          <a href="/work" className="group flex items-center gap-2 font-mono text-label text-muted hover:text-ink">
            <span className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden>←</span> ALL WORK
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="dash-l dash-r">
          {/* Hero */}
          <section className="dash-b flex flex-col gap-10 px-6 pb-16 pt-14 sm:px-10 lg:px-16 lg:pt-24">
            <Reveal y={8}>
              <span className="inline-flex rounded-sm bg-chip px-3 py-1.5 font-mono text-micro sm:text-caption">{meta.tag}</span>
            </Reveal>
            <AnimatedText
              as="h1"
              trigger="load"
              text={meta.title}
              effect="blur"
              stagger={0.07}
              className="max-w-[1050px] text-[44px] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[64px] lg:text-display"
              accentClassName="font-serif italic text-[#0A8475] text-[1.14em] tracking-normal"
            />
            <AnimatedText as="p" trigger="load" delay={0.6} stagger={0.012} text={meta.intro} className="max-w-[740px] text-lead text-muted sm:text-body-lg" />
            <Reveal delay={0.8}>
              <dl className="grid grid-cols-2 lg:grid-cols-4">
                {meta.facts.map((f) => (
                  <div key={f.label} className="dash-t flex flex-col gap-1.5 py-5 pr-4">
                    <dt className="font-mono text-caption text-muted">{f.label}</dt>
                    <dd className="text-h4 font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.9} y={40} className="group relative aspect-[2328/1190] overflow-hidden rounded-xl bg-[#E9ECE9]">
              <Image src={meta.cover} alt="ActionAid Payroll Management System — dashboard on a laptop" fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]" />
            </Reveal>
          </section>

          {/* Overview */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[01] OVERVIEW" title="One platform instead of *ten* spreadsheets." />
            <div className="grid gap-5 md:grid-cols-3">
              {overview.map((o, i) => {
                const Icon = caseIcons[o.icon];
                return (
                  <Reveal key={o.label} delay={i * 0.08}>
                    <article className="group flex h-full flex-col gap-5 rounded-xl border border-line bg-surface p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
                      <span className="flex size-14 items-center justify-center rounded-lg bg-[#E3F4EF] text-[#0A8475] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden>
                        {Icon && <Icon size={26} strokeWidth={1.75} />}
                      </span>
                      <span className="font-mono text-caption text-muted">{o.label}</span>
                      <p className="text-h3 font-medium">{o.body}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Challenge — tilted notes */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT}
              label="[02] THE CHALLENGE"
              title="Six ways payroll was *breaking*."
              sub="Each one rooted in real operational friction. Hover a card to straighten it out — that's what the redesign had to do."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {painPoints.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <Reveal key={p.title} delay={(i % 3) * 0.08}>
                    <article
                      className="group flex h-full flex-col gap-4 rounded-lg p-7 shadow-[0_10px_24px_rgba(0,0,0,0.06)] transition-transform duration-500 ease-out-expo hover:rotate-0 hover:scale-[1.02]"
                      style={{ backgroundColor: p.tint, transform: `rotate(${p.tilt}deg)` }}
                    >
                      <div className="flex items-start justify-between">
                        <span className="flex size-12 items-center justify-center rounded-full bg-surface text-ink transition-transform duration-500 group-hover:rotate-[360deg]" aria-hidden>
                          {Icon && <Icon size={22} strokeWidth={1.75} />}
                        </span>
                        <span className="font-mono text-label text-muted">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="text-h3 font-medium">{p.title}</h3>
                      <p className="text-body-sm text-muted">{p.body}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Goals */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[03] GOALS" title="Business and users, *aligned*." sub="Two parallel tracks of goals guided every design decision." />
            <div className="relative grid gap-6 md:grid-cols-2">
              {[
                { title: "BUSINESS GOALS", items: goals.business, bg: "bg-surface" },
                { title: "USER GOALS", items: goals.user, bg: "bg-[#E3F4EF]" },
              ].map((col, ci) => (
                <Reveal key={col.title} delay={ci * 0.1} className={`flex flex-col gap-2 rounded-xl border border-line p-7 ${col.bg}`}>
                  <span className="pb-3 font-mono text-caption text-muted">{col.title}</span>
                  {col.items.map((g, i) => (
                    <div key={g} className="group dash-t flex items-center gap-4 py-4">
                      <span className="flex size-7 items-center justify-center rounded-full border border-[#0A8475] font-mono text-micro text-[#0A8475] transition-colors duration-300 group-hover:bg-[#0A8475] group-hover:text-white">{i + 1}</span>
                      <span className="text-h4 font-medium">{g}</span>
                    </div>
                  ))}
                </Reveal>
              ))}
              <span aria-hidden className="absolute left-1/2 top-1/2 hidden size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink font-mono text-label text-white md:flex">=</span>
            </div>
          </section>

          {/* Users */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[04] USERS" title="Five people, one *payroll*." sub="Pick a role to see what they own, what they want and what used to get in the way." />
            <PersonaSwitcher personas={personas} />
          </section>

          {/* Research */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[05] RESEARCH" title="What the interviews *said*." sub="Findings from stakeholder interviews and current-state analysis, clustered into four themes." />
            <AffinityBoard groups={research} />
          </section>

          {/* IA */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[06] INFORMATION ARCHITECTURE" title="One dashboard, seven *workspaces*." sub="Each workspace matches a role's mental model. The map below shows the dashboard branch — drag to explore it." />
            <PanImage src="/projects/actionaid-payroll/ia.webp" alt="Information architecture: sign in, dashboard and its branches — run payroll, generate reports, state cards, payroll trend and action centre" width={1400} height={801} />
          </section>

          {/* Pipeline */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[07] THE FLOW" title="Seven steps, zero *surprises*." sub="One structured pipeline from generation to reporting — accountable at every step. Go on, run a payroll." />
            <PayrollPipeline steps={pipeline} />
          </section>

          {/* Principles */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[08] PRINCIPLES" title="Six *promises* to the user." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <Reveal key={p.title} delay={(i % 3) * 0.06}>
                    <article tabIndex={0} className="group relative h-[220px] [perspective:1000px] focus:outline-none">
                      <div className="relative h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] motion-reduce:transition-none">
                        <div className="absolute inset-0 flex flex-col justify-between rounded-xl border border-line bg-surface p-7 [backface-visibility:hidden]">
                          <span className="flex size-14 items-center justify-center rounded-lg bg-[#E3F4EF] text-[#0A8475]" aria-hidden>{Icon && <Icon size={26} strokeWidth={1.75} />}</span>
                          <div className="flex items-end justify-between">
                            <h3 className="text-h3 font-medium">{p.title}</h3>
                            <span className="font-mono text-micro text-muted">HOVER ↻</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-center gap-3 rounded-xl bg-[#0A8475] p-7 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <span className="font-mono text-caption text-white/70">0{i + 1} · {p.title.toUpperCase()}</span>
                          <p className="text-h3 font-medium">{p.body}</p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Design system */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[09] DESIGN SYSTEM" title="Everything sings the same *note*." sub="A tightly scoped system — colour, type, spacing and components." />
            <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
              <Reveal className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-7">
                <span className="font-mono text-caption text-muted">COLOUR · SPACING</span>
                <div className="flex items-center gap-4">
                  <span className="size-20 rounded-lg shadow-card" style={{ backgroundColor: designSystem.primary }} aria-hidden />
                  <div>
                    <p className="text-h4 font-medium">Primary</p>
                    <p className="font-mono text-label text-muted">{designSystem.primary}</p>
                  </div>
                </div>
                <div className="flex items-end gap-2" aria-label="Spacing scale from 4 to 68">
                  {designSystem.spacing.map((s) => (
                    <div key={s} className="group flex flex-col items-center gap-2">
                      <span className="w-4 rounded-sm bg-[#0A8475]/20 transition-colors duration-300 group-hover:bg-[#0A8475] sm:w-5" style={{ height: s * 1.4 }} />
                      <span className="font-mono text-micro text-muted">{s}</span>
                    </div>
                  ))}
                </div>
                <span className="pt-2 font-mono text-caption text-muted">BADGES</span>
                <div className="flex flex-wrap gap-2">
                  {designSystem.badges.map((b) => (
                    <span key={b.label} className="rounded-full px-3 py-1 text-[12px] font-medium transition-transform duration-300 hover:-translate-y-0.5" style={{ backgroundColor: b.bg, color: b.fg }}>{b.label}</span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.1} className="flex flex-col rounded-xl border border-line bg-surface p-7">
                <span className="pb-3 font-mono text-caption text-muted">TYPOGRAPHY · INTER</span>
                {designSystem.type.map((t) => (
                  <div key={t.name} className="group dash-t flex items-baseline justify-between gap-4 py-3">
                    <span className="truncate transition-colors duration-300 group-hover:text-[#0A8475]" style={{ fontSize: Math.min(t.size, 40), fontWeight: t.weight, lineHeight: 1.15, fontFamily: "Inter, var(--font-geist-sans), sans-serif" }}>{t.name}</span>
                    <span className="shrink-0 font-mono text-micro text-muted">{t.spec}</span>
                  </div>
                ))}
              </Reveal>
            </div>
          </section>

          {/* Screens */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[10] SCREENS" title="Calm screens for *busy* teams." sub="Click through the five core workspaces." />
            <DashboardTabs tabs={screens} altPrefix="ActionAid payroll" accent={GREEN} />
          </section>

          {/* Allocation playground */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[11] TRY IT" title="Split a salary across *projects*." sub="NGO salaries are charged to donor projects. Move the sliders — the validation catches anything above 100%." />
            <AllocationSlider />
          </section>

          {/* Impact */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={GREEN_ACCENT} label="[12] IMPACT" title="What the redesign *changes*." sub="Expected outcomes for the finance and HR teams at ActionAid Bangladesh." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {impact.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <article className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-[#0A8475] hover:bg-[#E3F4EF]">
                    <Counter value={m.value} suffix="%" className="text-[56px] font-medium leading-none tracking-[-0.04em] text-[#0A8475]" />
                    <h3 className="text-h4 font-medium">{m.label}</h3>
                    <p className="text-body-sm text-muted">{m.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Next */}
          <section className="flex flex-col items-center gap-8 px-6 py-24 text-center sm:px-10 lg:py-section">
            <SectionLabel>THANK YOU FOR VIEWING</SectionLabel>
            <AnimatedText as="h2" text="Next up: how ActionAid tracks *attendance*." effect="blur" accentClassName={GREEN_ACCENT} className="max-w-[900px] text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-h2" />
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/work/actionaid-erp">Read the attendX case study</Button>
              <Button href="/work" variant="secondary">All work</Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
