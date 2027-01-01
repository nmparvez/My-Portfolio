import type { Metadata } from "next";
import Image from "next/image";
import { flow, meta, next, otherChips, palette, premise, principles, prompts, radii, shots, wallets } from "@/data/case-ghuri";
import { profile } from "@/data/site";
import { AnimatedText, Reveal } from "@/components/motion";
import { Button, SectionHead, SectionLabel } from "@/components/ui";
import ScrollProgress from "@/components/case/ScrollProgress";
import BanglaWord from "@/components/case/BanglaWord";
import { caseIcons } from "@/components/case/icons";
import TripPlanner from "@/components/case/ghuri/TripPlanner";
import BookingFlow from "@/components/case/ghuri/BookingFlow";
import WalletPicker from "@/components/case/ghuri/WalletPicker";
import RadiusScale from "@/components/case/ghuri/RadiusScale";
import ShotStrip from "@/components/case/ghuri/ShotStrip";

export const metadata: Metadata = {
  title: "Ghuri travel app concept · Case study · Nadim Mahmud Parvez",
  description: meta.intro,
  alternates: { canonical: "/work/ghuri" },
  openGraph: {
    title: "Ghuri AI travel app concept — case study",
    description: meta.intro,
    url: "/work/ghuri",
    type: "article",
    images: [{ url: "/og/ghuri.jpg", width: 1200, height: 627, alt: "Ghuri AI travel app concept — case study" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/ghuri.jpg"] },
};

const SECTION = "dash-b px-6 py-20 sm:px-10 lg:px-16 lg:py-section";
const INK = "#0D1F1B";
const LIME = "#CFF26E";
const ACCENT = "font-serif italic text-[#3F7A2C] text-[1.14em] tracking-normal";
const AI = "linear-gradient(120deg,#CFF26E,#6EE7D8,#A78BFA,#CFF26E)";

export default function GhuriCaseStudy() {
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
              <BanglaWord words={meta.words} accent={LIME} accentText={INK} />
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
            <Reveal delay={0.9} y={40} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#E6ECEA] sm:aspect-[16/10]">
              <Image src={meta.cover} alt="Ghuri home, AI chat and trip plan screens on three phones" fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
            </Reveal>
          </section>

          {/* Premise */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[01] THE IDEA" title="Four bookings, *one* conversation." sub="A self-initiated concept. No client and no user research yet, so the bet is stated plainly below." />
            <div className="grid gap-5 md:grid-cols-3">
              {premise.map((o, i) => {
                const Icon = caseIcons[o.icon];
                return (
                  <Reveal key={o.label} delay={i * 0.08}>
                    <article className="group flex h-full flex-col gap-5 rounded-[24px] border border-line bg-surface p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
                      <span className="flex size-14 items-center justify-center rounded-[16px] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ backgroundColor: i === 1 ? undefined : "#EAF8C4", background: i === 1 ? AI : undefined, color: INK }} aria-hidden>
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

          {/* AI planner */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[02] AI MODE" title="Say it once. Get the *whole* trip." sub="Search always carries AI Mode. One message becomes a flight, a pickup, a stay and a boat ride, each one swappable. Tap the lime prompt." />
            <TripPlanner prompt={prompts[0]} otherChips={otherChips} />
          </section>

          {/* Direction */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[03] DESIGN DIRECTION" title="Delta: river green, *new paddy* lime." sub="The deep green of river deltas, the fresh lime of new paddy, misty mornings. Photos lead; the UI sits on top as calm glass and dark ink. Hover a colour for its one job." />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {palette.map((c, i) => (
                <Reveal key={c.hex} delay={i * 0.05}>
                  <article tabIndex={0} className="group relative h-[220px] overflow-hidden rounded-[24px] border border-line focus:outline-none" style={{ backgroundColor: c.hex, color: c.fg }}>
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-2">
                      <span className="text-h4 font-medium">{c.name}</span>
                      <span className="font-mono text-micro opacity-70">{c.hex}</span>
                      <span className="max-h-0 overflow-hidden text-[12px] leading-snug opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus:max-h-24 group-focus:opacity-100">{c.use}</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="flex flex-col items-start gap-4 rounded-[24px] p-7 sm:flex-row sm:items-center sm:justify-between" style={{ backgroundColor: INK }}>
              <div className="flex flex-col gap-1 text-white">
                <span className="font-mono text-caption text-white/60">THE ONE RULE-BREAKER</span>
                <span className="text-h3 font-medium">The iridescent gradient means &ldquo;AI&rdquo; and appears nowhere else.</span>
              </div>
              <span className="shrink-0 animate-[ai-shift_4s_linear_infinite] rounded-full px-6 py-3 text-button font-semibold motion-reduce:animate-none" style={{ background: AI, backgroundSize: "300% 100%", color: INK }}>
                ✦ AI Mode
              </span>
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-2">
              <Reveal className="flex flex-col gap-2 rounded-[24px] border border-line bg-surface p-7">
                <span className="font-mono text-caption text-muted">HEADLINES · PLACES · PRICES</span>
                <span className="text-[56px] font-semibold leading-none tracking-[-0.04em]">Aa</span>
                <span className="text-h3 font-medium">Bricolage Grotesque</span>
                <span className="text-body-sm text-muted">A confident, slightly quirky voice for place names and prices. Display 40, Title 28, Price 24 Bold.</span>
              </Reveal>
              <Reveal delay={0.08} className="flex flex-col gap-2 rounded-[24px] p-7" style={{ backgroundColor: INK }}>
                <span className="font-mono text-caption text-white/60">LABELS · BODY · BUTTONS</span>
                <span className="text-[56px] font-semibold leading-none tracking-[-0.04em]" style={{ color: LIME }}>Aa</span>
                <span className="text-h3 font-medium text-white">Geist</span>
                <span className="text-body-sm text-white/60">Keeps every label and paragraph quiet and legible. Body 15/22, Label 13/18, Button 16/22.</span>
              </Reveal>
            </div>
          </section>

          {/* Booking flow */}
          <section className={`${SECTION} flex flex-col gap-12 bg-surface`}>
            <SectionHead accentClassName={ACCENT} label="[04] BOOKING A STAY" title="From 86 stays to *you're going*." sub="Seven screens, one thumb. The main action always sits in an ink bar at the bottom. Press Continue." />
            <BookingFlow steps={flow} />
          </section>

          {/* Local */}
          <section className={`${SECTION} grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center`}>
            <div className="flex flex-col gap-8">
              <SectionHead accentClassName={ACCENT} label="[05] LOCAL BY DEFAULT" title="bKash first, *not* an afterthought." sub="Mobile wallets are how many people here pay, so they come before cards. Prices are in BDT, sign-in uses +880, and every place and operator is Bangladeshi. Pick a wallet." />
              <ul className="flex flex-col">
                {["BDT everywhere, no currency switcher", "+880 phone sign-in with OTP", "Cox's Bazar, Sreemangal, Saint Martin, the Sundarbans", "US-Bangla flights, Teknaf speedboats, Toyota Noah pickups"].map((x) => (
                  <li key={x} className="dash-t flex items-center gap-3 py-3 text-body">
                    <span className="size-2 rounded-full" style={{ backgroundColor: INK }} aria-hidden /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal className="flex justify-center">
              <WalletPicker wallets={wallets} />
            </Reveal>
          </section>

          {/* Shape */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[06] SHAPE & SURFACE" title="The rounder it is, the more it *matters*." sub="Radius follows hierarchy: tiles 16, cards 24, photo cards 32, buttons and nav are pills. Slide through them." />
            <RadiusScale radii={radii} photo="/projects/ghuri/coxs-bazar.webp" />
          </section>

          {/* Principles */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[07] PRINCIPLES" title="Four rules every screen *obeys*." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((p, i) => {
                const Icon = caseIcons[p.icon];
                return (
                  <Reveal key={p.title} delay={i * 0.06}>
                    <article tabIndex={0} className="group relative h-[240px] [perspective:1000px] focus:outline-none">
                      <div className="relative h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus:[transform:rotateY(180deg)] motion-reduce:transition-none">
                        <div className="absolute inset-0 flex flex-col justify-between rounded-[24px] border border-line bg-surface p-7 [backface-visibility:hidden]">
                          <span className="flex size-14 items-center justify-center rounded-[16px] bg-[#EAF8C4]" style={{ color: INK }} aria-hidden>{Icon && <Icon size={26} strokeWidth={1.75} />}</span>
                          <div className="flex items-end justify-between gap-3">
                            <h3 className="text-h3 font-medium">{p.title}</h3>
                            <span className="shrink-0 font-mono text-micro text-muted">HOVER ↻</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-center gap-3 rounded-[24px] p-7 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ backgroundColor: INK }}>
                          <span className="font-mono text-caption" style={{ color: LIME }}>0{i + 1} · {p.title.toUpperCase()}</span>
                          <p className="text-body font-medium">{p.body}</p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Shots */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[08] SHOTS" title="17 screens, *fling* through them." sub="Drag the strip sideways." />
            <ShotStrip shots={shots} />
          </section>

          {/* Honest note */}
          <section className={`${SECTION} flex flex-col gap-12`}>
            <SectionHead accentClassName={ACCENT} label="[09] WHAT THIS IS" title="A concept, and what I'd *test* next." sub="Ghuri shows how I set a design direction and build a system around it. It hasn't met real users yet. These are the questions I'd take to them first." />
            <Reveal className="flex flex-col gap-2 rounded-[24px] p-7 text-white sm:p-9" style={{ backgroundColor: INK }}>
              <span className="pb-2 font-mono text-caption" style={{ color: LIME }}>NEXT, WITH REAL TRAVELLERS</span>
              {next.map((n, i) => (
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
