import type { Metadata } from "next";
import Image from "next/image";
import {
  appDecisions, beforeAfter, dashboard, learnings, meta, principles, process, scope, users,
} from "@/data/case-actionaid";
import { profile } from "@/data/site";
import { AnimatedText, Counter, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button, SectionHead, SectionLabel } from "@/components/ui";
import ScrollProgress from "@/components/case/ScrollProgress";
import BeforeAfter from "@/components/case/BeforeAfter";
import CheckInDemo from "@/components/case/CheckInDemo";
import DashboardTabs from "@/components/case/DashboardTabs";
import Decisions from "@/components/case/Decisions";
import { caseIcons } from "@/components/case/icons";

export const metadata: Metadata = {
  title: "attendX for ActionAid — Attendance & Leave · Case study · Nadim Mahmud Parvez",
  description: meta.intro,
  alternates: { canonical: "/work/actionaid-erp" },
  openGraph: {
    title: "attendX for ActionAid — Attendance & Leave case study",
    description: meta.intro,
    url: "/work/actionaid-erp",
    type: "article",
    images: [{ url: "/og/actionaid-erp.jpg", width: 1200, height: 627, alt: "attendX for ActionAid — Attendance & Leave case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/actionaid-erp.jpg"] },
};

const SECTION = "dash-b px-6 py-20 sm:px-10 lg:px-16 lg:py-section";

export default function ActionAidCaseStudy() {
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
              className="max-w-[1000px] text-[44px] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[64px] lg:text-display"
            />
            <AnimatedText
              as="p"
              trigger="load"
              delay={0.6}
              stagger={0.012}
              text={meta.intro}
              className="max-w-[720px] text-lead text-muted sm:text-body-lg"
            />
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
            <Reveal delay={0.9} y={40} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F1F1]">
              <Image src={meta.heroImage} alt="ActionAid ERP app — splash, log in, Day In and Day Out screens" fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover" />
            </Reveal>
          </section>

          {/* Scope numbers */}
          <section aria-label="Scope" className="dash-b grid grid-cols-2 lg:grid-cols-4">
            {scope.map((s, i) => (
              <div key={s.label} className={`flex flex-col gap-2 p-6 sm:p-10 ${i % 2 === 0 ? "dash-r" : ""} ${i < 2 ? "max-lg:dash-b" : ""} ${i === 1 ? "lg:dash-r" : ""}`}>
                <Counter value={s.value} suffix={s.suffix} className="text-[44px] font-medium sm:text-stat" />
                <span className="text-body-sm text-muted">{s.label}</span>
              </div>
            ))}
          </section>

          {/* Problem */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead
              label="[01] THE PROBLEM"
              title="Nobody knew who was *where*."
              sub="Offices across Dhaka, Sylhet, Khulna and Rajshahi, staff in the field — and no record of any of it. Flip the switch to see what changed."
            />
            <BeforeAfter rows={beforeAfter} />
          </section>

          {/* Users */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead label="[02] USERS" title="Three users, one source of *truth*." />
            <div className="grid gap-5 md:grid-cols-3">
              {users.map((u, i) => (
                <Reveal key={u.who} delay={i * 0.08}>
                  <article className="group flex h-full flex-col gap-5 rounded-xl p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5 hover:-rotate-[0.6deg]" style={{ backgroundColor: u.tint }}>
                    <div className="flex items-center justify-between">
                      <span className="flex size-12 items-center justify-center rounded-full bg-surface font-serif text-[26px] italic">{u.who[0]}</span>
                      <span className="font-mono text-caption text-muted">0{i + 1}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-h3 font-medium">{u.who}</h3>
                      <p className="font-mono text-micro text-muted">{u.where.toUpperCase()}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-caption text-muted">WANTS TO</span>
                      <p className="text-body">{u.goal}</p>
                    </div>
                    <div className="mt-auto flex flex-col gap-1 rounded-lg bg-surface/70 p-4">
                      <span className="font-mono text-caption text-[#B42318]">PAIN BEFORE</span>
                      <p className="text-body-sm text-muted">{u.pain}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} className="dash-t flex flex-col gap-2 pt-5">
                  <span className="font-mono text-label text-accent">P{i + 1}</span>
                  <h4 className="text-h4 font-medium">{p.title}</h4>
                  <p className="text-body-sm text-muted">{p.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Process */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead label="[03] PROCESS" title="From phone calls to *flows*." />
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {process.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <StaggerItem key={p.step} effect="fade-up" className="group h-full flex-col gap-4 rounded-xl border border-line bg-surface p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
                    <span className="flex items-start justify-between">
                      <span aria-hidden className="flex size-14 items-center justify-center rounded-lg bg-accent-subtle text-accent transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                        {Icon && <Icon size={26} strokeWidth={1.75} />}
                      </span>
                      <span className="font-mono text-label text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="text-h3 font-medium">{p.step}</span>
                    <span className="text-body-sm text-muted">{p.body}</span>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </section>

          {/* Interactive demo */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead
              label="[04] TRY IT"
              title="The check-in, *live*."
              sub="A working miniature of the real rules: inside the assigned area, on time or late — or outside it."
            />
            <CheckInDemo />
          </section>

          {/* App decisions */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead label="[05] EMPLOYEE APP" title="Six decisions that made it *stick*." />
            <Decisions items={appDecisions} />
          </section>

          {/* Dashboard */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead
              label="[06] ADMIN DASHBOARD"
              title="The live picture HR never *had*."
              sub="Click through the screens — each one answers a question HR used to answer by phone."
            />
            <DashboardTabs tabs={dashboard} />
          </section>

          {/* Learnings */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead label="[07] LEARNINGS" title="What I’d tell my *past* self." />
            <div className="grid gap-5 md:grid-cols-3">
              {learnings.map((l, i) => (
                <Reveal key={l.title} delay={i * 0.08}>
                  <article className="flex h-full flex-col gap-4 rounded-xl border border-line bg-surface p-7">
                    <span className="font-serif text-[64px] italic leading-none text-accent">{i + 1}</span>
                    <h3 className="text-h3 font-medium">{l.title}</h3>
                    <p className="text-body text-muted">{l.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Next */}
          <section className="flex flex-col items-center gap-8 px-6 py-24 text-center sm:px-10 lg:py-section">
            <SectionLabel>THANKS FOR READING</SectionLabel>
            <AnimatedText as="h2" text="Have a messy workflow? Let's make it *simple*." effect="blur" className="max-w-[900px] text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-h2" />
            <div className="flex flex-wrap justify-center gap-3">
              <Button href={`mailto:${profile.email}`}>Get in touch</Button>
              <Button href="/work" variant="secondary">More work</Button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
