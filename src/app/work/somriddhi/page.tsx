import type { Metadata } from "next";
import Image from "next/image";
import {
  aiReview, appTabs, decisions, designSystem, goals, meta, oldPanels, outcome, overview, painPoints, payQuestions, roles, screens, workspaces,
} from "@/data/case-somriddhi";
import { profile } from "@/data/site";
import { AnimatedText, Counter, Reveal } from "@/components/motion";
import { Button, SectionHead, SectionLabel } from "@/components/ui";
import ScrollProgress from "@/components/case/ScrollProgress";
import DashboardTabs from "@/components/case/DashboardTabs";
import { caseIcons } from "@/components/case/icons";
import BanglaWord from "@/components/case/BanglaWord";
import PanelMerge from "@/components/case/somriddhi/PanelMerge";
import RoleWorkspace from "@/components/case/somriddhi/RoleWorkspace";
import PayChecklist from "@/components/case/somriddhi/PayChecklist";
import AIReviewDemo from "@/components/case/somriddhi/AIReviewDemo";
import LoginToggle from "@/components/case/somriddhi/LoginToggle";
import OtpDemo from "@/components/case/somriddhi/OtpDemo";
import PhoneTabs from "@/components/case/somriddhi/PhoneTabs";

export const metadata: Metadata = {
  title: "Somriddhi LMS · Case study · Nadim Mahmud Parvez",
  description: meta.intro,
  alternates: { canonical: "/work/somriddhi" },
  openGraph: {
    title: "Somriddhi LMS — case study",
    description: meta.intro,
    url: "/work/somriddhi",
    type: "article",
    images: [{ url: "/og/somriddhi.jpg", width: 1200, height: 627, alt: "Somriddhi LMS — case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/somriddhi.jpg"] },
};

const SECTION = "dash-b px-6 py-20 sm:px-10 lg:px-16 lg:py-section";
const ORANGE = "#EC7323";
const ACCENT = "font-serif italic text-[#EC7323] text-[1.14em] tracking-normal";

export default function SomriddhiCaseStudy() {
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
            <Reveal y={8} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex rounded-sm bg-chip px-3 py-1.5 font-mono text-micro sm:text-caption">{meta.tag}</span>
              <BanglaWord />
            </Reveal>
            <AnimatedText
              as="h1"
              trigger="load"
              text={meta.title}
              effect="blur"
              stagger={0.07}
              className="max-w-[1050px] text-[44px] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[64px] lg:text-display"
              accentClassName={ACCENT}
            />
            <AnimatedText as="p" trigger="load" delay={0.6} stagger={0.012} text={meta.intro} className="max-w-[760px] text-lead text-muted sm:text-body-lg" />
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
            <Reveal delay={0.9} y={40} className="group relative aspect-[16/9] overflow-hidden rounded-xl bg-[#1E2532]">
              <Image src={meta.cover} alt="Somriddhi logo in Bangla script with an orange orbit" fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
            </Reveal>
          </section>

          {/* Overview */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[01] OVERVIEW" title="A marketplace and a classroom, *in one*." />
            <div className="grid gap-5 md:grid-cols-3">
              {overview.map((o, i) => {
                const Icon = caseIcons[o.icon];
                return (
                  <Reveal key={o.label} delay={i * 0.08}>
                    <article className="group flex h-full flex-col gap-5 rounded-xl border border-line bg-surface p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
                      <span className="flex size-14 items-center justify-center rounded-lg bg-[#FDEDD7] text-[#DD5A19] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden>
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

          {/* Problem */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead
              accentClassName={ACCENT}
              label="[02] THE PROBLEM"
              title="Five panels that never *met*."
              sub="Version one grew panel by panel. Drag the old panels around, then press the button to see what the redesign did."
            />
            <PanelMerge oldPanels={oldPanels} workspaces={workspaces} />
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
            <SectionHead accentClassName={ACCENT} label="[03] GOALS" title="Sell more, teach better, *guess less*." sub="Business goals and user goals, side by side." />
            <div className="relative grid gap-6 md:grid-cols-2">
              {[
                { title: "BUSINESS GOALS", items: goals.business, bg: "bg-surface" },
                { title: "USER GOALS", items: goals.user, bg: "bg-[#FEF7EE]" },
              ].map((col, ci) => (
                <Reveal key={col.title} delay={ci * 0.1} className={`flex flex-col gap-2 rounded-xl border border-line p-7 ${col.bg}`}>
                  <span className="pb-3 font-mono text-caption text-muted">{col.title}</span>
                  {col.items.map((g, i) => (
                    <div key={g} className="group dash-t flex items-center gap-4 py-4">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#EC7323] font-mono text-micro text-[#DD5A19] transition-colors duration-300 group-hover:bg-[#EC7323] group-hover:text-white">{i + 1}</span>
                      <span className="text-h4 font-medium">{g}</span>
                    </div>
                  ))}
                </Reveal>
              ))}
              <span aria-hidden className="absolute left-1/2 top-1/2 hidden size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#05152B] font-mono text-label text-white md:flex">+</span>
            </div>
          </section>

          {/* Users */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[04] USERS" title="Same product, *different* jobs." sub="Pick a role. Each one now gets its own workspace and a sidebar with only their jobs." />
            <RoleWorkspace roles={roles} />
          </section>

          {/* Course page */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead accentClassName={ACCENT} label="[05] THE COURSE PAGE" title="Answer every doubt *before* checkout." sub="Buying was the biggest problem. Tick a learner's question and the page scrolls to the part that answers it." />
            <PayChecklist questions={payQuestions} image="/projects/somriddhi/course-details.webp" />
          </section>

          {/* Logged in vs out */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[06] PERSONAL HOMEPAGE" title="The homepage *remembers* you." sub="Logged out, it sells. Logged in, it takes you back to your course. Flip the switch." />
            <LoginToggle before="/projects/somriddhi/landing-before-top.webp" after="/projects/somriddhi/landing-after-top.webp" />
          </section>

          {/* OTP */}
          <section className={`${SECTION} grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center`}>
            <SectionHead accentClassName={ACCENT} label="[07] SIGN IN" title="Your phone *is* your password." sub="Many learners in Bangladesh rely on a mobile number more than email, so phone OTP sits beside email. Sign up from a course and you land back on that course. Try it." />
            <Reveal className="flex justify-center">
              <OtpDemo />
            </Reveal>
          </section>

          {/* AI review */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead accentClassName={ACCENT} label="[08] FOR INSTRUCTORS" title="An AI review *before* the real review." sub="Instructors build a course in four steps. Before they submit, an AI checklist scores it and says what to fix. Run it." />
            <AIReviewDemo score={aiReview.score} tabs={aiReview.tabs} />
          </section>

          {/* App */}
          <section className={`${SECTION} grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center`}>
            <div className="flex flex-col gap-8">
              <SectionHead accentClassName={ACCENT} label="[09] LEARNER APP" title="Learning that fits in a *pocket*." sub="Five tabs: Home, Discover, My learning, Alerts and Account. Course tabs mirror the web, so switching devices means nothing new to learn. Tap the tabs and scroll inside the phone." />
              <ul className="flex flex-col">
                {["Home opens on Continue Learning", "Empty states for wishlist, cart and certificates", "Same Overview · Notes · Announcements · Reviews tabs as web"].map((x) => (
                  <li key={x} className="dash-t flex items-center gap-3 py-3 text-body">
                    <span className="size-2 rounded-full bg-[#EC7323]" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal y={30}>
              <PhoneTabs tabs={appTabs} />
            </Reveal>
          </section>

          {/* Decisions */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[10] KEY DECISIONS" title="Six calls that shaped *everything*." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {decisions.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <Reveal key={p.title} delay={(i % 3) * 0.06}>
                    <article tabIndex={0} className="group relative h-[230px] [perspective:1000px] focus:outline-none">
                      <div className="relative h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] motion-reduce:transition-none">
                        <div className="absolute inset-0 flex flex-col justify-between rounded-xl border border-line bg-surface p-7 [backface-visibility:hidden]">
                          <span className="flex size-14 items-center justify-center rounded-lg bg-[#FDEDD7] text-[#DD5A19]" aria-hidden>{Icon && <Icon size={26} strokeWidth={1.75} />}</span>
                          <div className="flex items-end justify-between gap-3">
                            <h3 className="text-h3 font-medium">{p.title}</h3>
                            <span className="shrink-0 font-mono text-micro text-muted">HOVER ↻</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-center gap-3 rounded-xl bg-[#05152B] p-7 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <span className="font-mono text-caption text-[#F5B97C]">0{i + 1} · {p.title.toUpperCase()}</span>
                          <p className="text-h4 font-medium">{p.body}</p>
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
            <SectionHead accentClassName={ACCENT} label="[11] DESIGN SYSTEM" title="Warm orange, *calm* greys." sub="Orange comes from the logo. A blue-grey neutral scale carries the rest. Hover a swatch." />
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <Reveal className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-7">
                {[{ name: "PRIMARY", items: designSystem.primary }, { name: "BASE", items: designSystem.base }].map((row) => (
                  <div key={row.name} className="flex flex-col gap-3">
                    <span className="font-mono text-caption text-muted">{row.name}</span>
                    <div className="flex h-20 overflow-hidden rounded-lg">
                      {row.items.map((c) => (
                        <div key={c.k} className="group relative flex-1 transition-[flex-grow] duration-500 ease-out-expo hover:flex-[3]" style={{ backgroundColor: c.v }} title={`${row.name} ${c.k} · ${c.v}`}>
                          <span className={`absolute bottom-1.5 left-1.5 font-mono text-[10px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${parseInt(c.k) >= 500 ? "text-white" : "text-ink"}`}>{c.k}<br />{c.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-4 pt-2">
                  <span className="size-14 rounded-lg" style={{ backgroundColor: designSystem.action }} aria-hidden />
                  <div>
                    <p className="text-h4 font-medium">Action</p>
                    <p className="font-mono text-label text-muted">{designSystem.action} · buttons</p>
                  </div>
                </div>
                <span className="pt-2 font-mono text-caption text-muted">SHARED COMPONENTS</span>
                <div className="flex flex-wrap gap-2">
                  {designSystem.components.map((c) => (
                    <span key={c} className="rounded-full border border-line px-3 py-1 text-body-sm transition-colors duration-300 hover:border-[#EC7323] hover:bg-[#FEF7EE]">{c}</span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.1} className="flex flex-col rounded-xl border border-line bg-surface p-7">
                <span className="pb-3 font-mono text-caption text-muted">TYPOGRAPHY · LATO + ROBOTO</span>
                <div className="flex flex-1 flex-col justify-between">
                {designSystem.type.map((t) => (
                  <div key={t.name} className="group dash-t flex items-center justify-between gap-4 py-3">
                    <span
                      className="truncate transition-colors duration-300 group-hover:text-[#EC7323]"
                      style={{ fontSize: `min(${Math.min(t.size, 40)}px, 8vw)`, fontWeight: t.weight, lineHeight: 1.15, fontFamily: t.family === "heading" ? "Lato, var(--font-geist-sans), sans-serif" : "Roboto, var(--font-geist-sans), sans-serif" }}
                    >
                      {t.name}
                    </span>
                    <span className="shrink-0 font-mono text-micro text-muted">{t.spec}</span>
                  </div>
                ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* Screens */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[12] SCREENS" title="300+ screens, one *family*." sub="Click through the main workspaces." />
            <DashboardTabs tabs={screens} altPrefix="Somriddhi" accent={ORANGE} imageClassName="object-cover object-top" />
          </section>

          {/* Outcome */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[13] OUTCOME" title="What shipped, and what's *next*." sub="These are the scope of the work, not performance metrics. Usage numbers aren't measured yet." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {outcome.stats.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <article className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-[#EC7323] hover:bg-[#FEF7EE]">
                    <Counter value={m.value} suffix={m.suffix} className="text-[56px] font-medium leading-none tracking-[-0.04em] text-[#DD5A19]" />
                    <h3 className="text-h4 font-medium">{m.label}</h3>
                    <p className="text-body-sm text-muted">{m.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="flex flex-col gap-2 rounded-xl bg-[#05152B] p-7 text-white sm:p-9">
              <span className="pb-2 font-mono text-caption text-[#F5B97C]">WHAT I&apos;D DO NEXT</span>
              {outcome.next.map((n, i) => (
                <div key={n} className="flex items-start gap-4 border-t border-white/15 py-4">
                  <span className="font-mono text-label text-white/50">0{i + 1}</span>
                  <span className="text-h4 font-medium">{n}</span>
                </div>
              ))}
            </Reveal>
          </section>

          {/* Next */}
          <section className="flex flex-col items-center gap-8 px-6 py-24 text-center sm:px-10 lg:py-section">
            <SectionLabel>THANK YOU FOR VIEWING</SectionLabel>
            <AnimatedText as="h2" text="Next up: turning payroll into a *calm* ritual." effect="blur" accentClassName={ACCENT} className="max-w-[900px] text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-h2" />
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/work/actionaid-payroll">Read the payroll case study</Button>
              <Button href="/work" variant="secondary">All work</Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
