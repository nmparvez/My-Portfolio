import type { Metadata } from "next";
import Image from "next/image";
import { attendanceModes, challenges, expenseModes, handover, kpiChain, learned, mentor, meta, modules, qaPins, scale, screens } from "@/data/case-digigo";
import { profile } from "@/data/site";
import { AnimatedText, Counter, Reveal } from "@/components/motion";
import { Button, SectionHead, SectionLabel } from "@/components/ui";
import ScrollProgress from "@/components/case/ScrollProgress";
import DashboardTabs from "@/components/case/DashboardTabs";
import { caseIcons } from "@/components/case/icons";
import HandoverMap from "@/components/case/digigo/HandoverMap";
import KpiChain from "@/components/case/digigo/KpiChain";
import QaSpotter from "@/components/case/digigo/QaSpotter";
import { AttendancePicker, ExpensePicker } from "@/components/case/digigo/ModePicker";

export const metadata: Metadata = {
  title: "DigiGO HRMS · Case study · Nadim Mahmud Parvez",
  description: meta.intro,
  alternates: { canonical: "/work/digigo" },
  openGraph: {
    title: "DigiGO HRMS for Sheba Platform — case study",
    description: meta.intro,
    url: "/work/digigo",
    type: "article",
    images: [{ url: "/og/digigo.jpg", width: 1200, height: 627, alt: "DigiGO HRMS for Sheba Platform — case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/digigo.jpg"] },
};

const SECTION = "dash-b px-6 py-20 sm:px-10 lg:px-16 lg:py-section";
const ORANGE = "#F15A29";
const NAVY = "#1D2A5B";
const ACCENT = "font-serif italic text-[#F15A29] text-[1.14em] tracking-normal";

export default function DigiGOCaseStudy() {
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
            <Reveal delay={0.9} y={40} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#E9EBF2]">
              <Image src={meta.cover} alt="DigiGO app: splash, home and attendance history screens" fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
            </Reveal>
          </section>

          {/* Scale */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[01] THE PRODUCT" title="Three products wearing *one* name." sub="An employee app, an HR panel and a management dashboard. Attendance, leave, visits, expenses, KPI, recruitment and payroll, for every Sheba business." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {scale.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <article className="flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-[#F15A29] hover:bg-[#FDF1EC]">
                    <Counter value={m.value} suffix={m.suffix} className="text-[56px] font-medium leading-none tracking-[-0.04em] text-[#F15A29]" />
                    <h3 className="text-h4 font-medium">{m.label}</h3>
                    <p className="text-body-sm text-muted">{m.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Handover */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[02] MY ROLE" title="From second designer to *owner*." sub="Rakib vai built the MVP. I joined after it and took the product over gradually. Move through the year to see who designed what." />
            <HandoverMap modules={modules} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {handover.map((h, i) => (
                <Reveal key={h.step} delay={i * 0.08}>
                  <article className="group relative flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-6">
                    <span className="font-mono text-label" style={{ color: ORANGE }}>{h.step}</span>
                    <h3 className="text-h4 font-medium">{h.title}</h3>
                    <p className="text-body-sm text-muted">{h.body}</p>
                    {i < handover.length - 1 && <span aria-hidden className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-muted lg:block">→</span>}
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Mentor */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[03] WORKING WITH RAKIB VAI" title="Learning from a *senior*, not alone." />
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              <Reveal className="flex flex-col justify-between gap-8 rounded-xl p-8 text-white sm:p-10" style={{ backgroundColor: NAVY }}>
                <span className="font-serif text-[80px] leading-[0.6]" style={{ color: ORANGE }} aria-hidden>&ldquo;</span>
                <p className="font-serif text-[30px] leading-[1.15] sm:text-serif">{mentor.quote}</p>
                <p className="text-body text-white/70">{mentor.body}</p>
              </Reveal>
              <div className="flex flex-col gap-4">
                {mentor.ways.map((w, i) => (
                  <Reveal key={w.label} delay={i * 0.08}>
                    <article className="group flex items-start gap-4 rounded-xl border border-line bg-surface p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-[#F15A29]">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full font-mono text-label text-white transition-transform duration-500 group-hover:rotate-[360deg]" style={{ backgroundColor: ORANGE }}>0{i + 1}</span>
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-caption text-muted">{w.label}</span>
                        <p className="text-h4 font-medium">{w.body}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Challenges */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[04] PROBLEMS I FACED" title="Six hard parts, and how I *solved* them." sub="Hover or tap a card to flip from the problem to my fix." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {challenges.map((c, i) => {
                const Icon = caseIcons[c.icon];
                return (
                  <Reveal key={c.problem} delay={(i % 3) * 0.06}>
                    <article tabIndex={0} className="group relative h-[300px] [perspective:1000px] focus:outline-none">
                      <div className="relative h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] motion-reduce:transition-none">
                        <div className="absolute inset-0 flex flex-col gap-4 rounded-xl border border-line bg-surface p-7 [backface-visibility:hidden]">
                          <div className="flex items-start justify-between">
                            <span className="flex size-12 items-center justify-center rounded-lg bg-[#FDE7DF]" style={{ color: ORANGE }} aria-hidden>{Icon && <Icon size={22} strokeWidth={1.75} />}</span>
                            <span className="font-mono text-micro text-muted">PROBLEM 0{i + 1}</span>
                          </div>
                          <h3 className="text-h3 font-medium">{c.problem}</h3>
                          <p className="text-body-sm text-muted">{c.detail}</p>
                          <span className="mt-auto font-mono text-micro text-muted">HOW I SOLVED IT ↻</span>
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-center gap-3 rounded-xl p-7 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ backgroundColor: NAVY }}>
                          <span className="font-mono text-caption" style={{ color: "#FFB59B" }}>MY FIX · 0{i + 1}</span>
                          <p className="text-body font-medium leading-relaxed">{c.solution}</p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* QA */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead accentClassName={ACCENT} label="[05] DESIGN QA" title="A design isn't done until the app *matches* it." sub="One of the first things I took over. I compared every flow against the real Android build and boxed each mismatch for the developers." />
            <QaSpotter design="/projects/digigo/qa-design.webp" production="/projects/digigo/qa-production.webp" pins={qaPins} />
          </section>

          {/* KPI */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[06] KPI & APPRAISAL" title="Three owners, six hand-offs, *one* rating." sub="The most complex module I designed. Admin owns the company KPI, the line manager the cultural KPI, the employee their own. I mapped the chain before drawing a single screen. Pass it on." />
            <KpiChain steps={kpiChain} />
          </section>

          {/* Attendance + expense */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[07] RULES, NOT SCREENS" title="Many rules, *one* question at a time." sub="Attendance and expenses both carried a lot of policy. The fix was the same: ask what kind of case this is first, then show only what that case needs." />
            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal><AttendancePicker modes={attendanceModes} /></Reveal>
              <Reveal delay={0.08}><ExpensePicker modes={expenseModes} /></Reveal>
            </div>
          </section>

          {/* Before / after dashboard */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[08] SCREENS" title="From the MVP to a *calmer* panel." sub="Compare Rakib vai's MVP dashboard with the refresh, then click through the modules I added." />
            <DashboardTabs tabs={screens} altPrefix="DigiGO" accent={ORANGE} imageClassName="object-cover object-top" />
          </section>

          {/* Learned */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[09] WHAT I LEARNED" title="Inheriting a product is a *skill*." />
            <Reveal className="flex flex-col gap-2 rounded-xl p-7 text-white sm:p-9" style={{ backgroundColor: NAVY }}>
              {learned.map((n, i) => (
                <div key={n} className={`flex items-start gap-4 py-4 ${i ? "border-t border-white/15" : ""}`}>
                  <span className="font-mono text-label text-white/50">0{i + 1}</span>
                  <span className="text-h4 font-medium">{n}</span>
                </div>
              ))}
              <p className="pt-4 text-body-sm text-white/60">Thanks to Rakib vai for a strong MVP, a patient handover and everything I learned working beside him.</p>
            </Reveal>
          </section>

          {/* Next */}
          <section className="flex flex-col items-center gap-8 px-6 py-24 text-center sm:px-10 lg:py-section">
            <SectionLabel>THANK YOU FOR VIEWING</SectionLabel>
            <AnimatedText as="h2" text="Next up: one learning platform, *five* users." effect="blur" accentClassName={ACCENT} className="max-w-[900px] text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-h2" />
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/work/somriddhi">Read the Somriddhi case study</Button>
              <Button href="/work" variant="secondary">All work</Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
