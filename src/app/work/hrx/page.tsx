import type { Metadata } from "next";
import Image from "next/image";
import { colors, decisions, meta, newNav, next, oldNav, problems, screens, spacing, system, typeAfter, typeBefore } from "@/data/case-hrx";
import { profile } from "@/data/site";
import { AnimatedText, Reveal } from "@/components/motion";
import { Button, SectionHead, SectionLabel } from "@/components/ui";
import ScrollProgress from "@/components/case/ScrollProgress";
import DashboardTabs from "@/components/case/DashboardTabs";
import { caseIcons } from "@/components/case/icons";
import CompareSlider from "@/components/case/hrx/CompareSlider";
import NavMerge from "@/components/case/hrx/NavMerge";
import SquintTest from "@/components/case/hrx/SquintTest";
import ThemeToggle from "@/components/case/hrx/ThemeToggle";
import { ColorCompare, SpacingCompare, SystemMeters, TypeCompare } from "@/components/case/hrx/SystemCompare";

export const metadata: Metadata = {
  title: "HRX dashboard redesign · Case study · Nadim Mahmud Parvez",
  description: meta.intro,
};

const SECTION = "dash-b px-6 py-20 sm:px-10 lg:px-16 lg:py-section";
const BLUE = "#1B71AE";
const NAVY = "#0F172A";
const ACCENT = "font-serif italic text-[#1B71AE] text-[1.14em] tracking-normal";

export default function HrxCaseStudy() {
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
            <AnimatedText as="h1" trigger="load" text={meta.title} effect="blur" stagger={0.07} className="max-w-[1050px] text-[44px] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[64px] lg:text-display" accentClassName={ACCENT} />
            <AnimatedText as="p" trigger="load" delay={0.6} stagger={0.012} text={meta.intro} className="max-w-[780px] text-lead text-muted sm:text-body-lg" />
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
            <Reveal delay={0.9} y={40} className="group relative aspect-[1612/1166] overflow-hidden rounded-xl bg-[#D9D9D9]">
              <Image src={meta.cover} alt="HRX dashboard split in two: the redesigned light version on the left, the old dark version on the right" fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]" />
              <span className="absolute bottom-4 left-4 rounded-full bg-[#1B71AE] px-3 py-1 font-mono text-micro text-white">AFTER</span>
              <span className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 font-mono text-micro text-white">BEFORE</span>
            </Reveal>
          </section>

          {/* Problems */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[01] WHAT I INHERITED" title="Six problems, none of them *content*." sub="The dashboard had every feature HR needed. The trouble was underneath: how it was organised, typed, spaced and coloured." />
            <Reveal className="flex flex-col gap-3">
              <CompareSlider before={meta.before} after={meta.after} beforeAlt="The old HRX dashboard: dark navy, three navigation bars" afterAlt="The redesigned HRX dashboard: light, one sidebar" />
              <span className="font-mono text-caption text-muted">DRAG THE HANDLE · BEFORE ← → AFTER</span>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {problems.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <Reveal key={p.title} delay={(i % 3) * 0.06}>
                    <article className="group flex h-full flex-col gap-4 rounded-xl p-7 text-white transition-transform duration-500 ease-out-expo hover:-translate-y-1.5" style={{ backgroundColor: i % 2 ? "#1E293B" : NAVY }}>
                      <div className="flex items-start justify-between">
                        <span className="flex size-12 items-center justify-center rounded-lg bg-white/10 text-[#00C6AE] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" aria-hidden>{Icon && <Icon size={22} strokeWidth={1.75} />}</span>
                        <span className="font-mono text-micro text-white/40">0{i + 1}</span>
                      </div>
                      <h3 className="text-h3 font-medium">{p.title}</h3>
                      <p className="text-body-sm text-white/65">{p.body}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Navigation */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[02] NAVIGATION" title="Three ways to get lost, *one* way to find it." sub="The old dashboard had an icon rail, a pill bar and tabs, all changing the page. I mapped every module and grouped them by job into one sidebar. Press the button." />
            <NavMerge oldNav={oldNav} newNav={newNav} />
          </section>

          {/* Hierarchy */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[03] HIERARCHY" title="If you squint, can you still *read* it?" sub="A quick test designers use: blur the screen and see what survives. On the old dashboard almost every text layer was pure white, so nothing led. Try it." />
            <SquintTest before={meta.before} after={meta.after} />
          </section>

          {/* Type, spacing, colour */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead accentClassName={ACCENT} label="[04] THE FOUNDATION" title="Type, spacing, colour: *rebuilt* from zero." sub="Measured from the Figma file, old screens against new. Flip each card between before and after." />
            <div className="grid gap-6 lg:grid-cols-3">
              <Reveal><TypeCompare before={typeBefore} after={typeAfter} /></Reveal>
              <Reveal delay={0.08}><SpacingCompare data={spacing} /></Reveal>
              <Reveal delay={0.16}><ColorCompare before={colors.before} after={colors.after} whiteShare={colors.textShareBefore} /></Reveal>
            </div>
          </section>

          {/* System */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[05] DESIGN SYSTEM" title="From screens to a *system*." sub="There was no design system, so every screen drifted. V2 runs on shared text styles, colour styles and components: sidebar, nav bar, tabs, buttons, pagination." />
            <SystemMeters items={system} />
          </section>

          {/* Decisions */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[06] KEY DECISIONS" title="Six calls behind the *new* dashboard." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {decisions.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <Reveal key={p.title} delay={(i % 3) * 0.06}>
                    <article tabIndex={0} className="group relative h-[230px] [perspective:1000px] focus:outline-none">
                      <div className="relative h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] motion-reduce:transition-none">
                        <div className="absolute inset-0 flex flex-col justify-between rounded-xl border border-line bg-surface p-7 [backface-visibility:hidden]">
                          <span className="flex size-14 items-center justify-center rounded-lg bg-[#E8F1F8]" style={{ color: BLUE }} aria-hidden>{Icon && <Icon size={26} strokeWidth={1.75} />}</span>
                          <div className="flex items-end justify-between gap-3">
                            <h3 className="text-h3 font-medium">{p.title}</h3>
                            <span className="shrink-0 font-mono text-micro text-muted">HOVER ↻</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-center gap-3 rounded-xl p-7 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ backgroundColor: BLUE }}>
                          <span className="font-mono text-caption text-white/70">0{i + 1} · {p.title.toUpperCase()}</span>
                          <p className="text-h4 font-medium">{p.body}</p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Theme */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[07] LIGHT & DARK" title="Light for the workday, dark when you *want* it." sub="The old dashboard was dark only. V2 is light by default and has a dark twin built from the same colour roles. Flip it." />
            <ThemeToggle light={meta.after} dark="/projects/hrx/v2-dark.webp" />
          </section>

          {/* Screens */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[08] SCREENS" title="One system, every *module*." sub="Click through the redesigned dashboard." />
            <DashboardTabs tabs={screens} altPrefix="HRX" accent={BLUE} imageClassName="object-cover object-top" />
          </section>

          {/* Next */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[09] WHAT'S NEXT" title="The foundation is *down*." sub="The HR dashboard is the first part of HRX on the new system." />
            <Reveal className="flex flex-col gap-2 rounded-xl p-7 text-white sm:p-9" style={{ backgroundColor: NAVY }}>
              {next.map((n, i) => (
                <div key={n} className={`flex items-start gap-4 py-4 ${i ? "border-t border-white/15" : ""}`}>
                  <span className="font-mono text-label text-white/50">0{i + 1}</span>
                  <span className="text-h4 font-medium">{n}</span>
                </div>
              ))}
            </Reveal>
          </section>

          <section className="flex flex-col items-center gap-8 px-6 py-24 text-center sm:px-10 lg:py-section">
            <SectionLabel>THANK YOU FOR VIEWING</SectionLabel>
            <AnimatedText as="h2" text="Next up: taking over a live HR product, *one module* at a time." effect="blur" accentClassName={ACCENT} className="max-w-[900px] text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-h2" />
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/work/digigo">Read the DigiGO case study</Button>
              <Button href="/work" variant="secondary">All work</Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
