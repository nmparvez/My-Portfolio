import {
  about, education, experience, nav, process, profile, projects, services, skills, stats, tools, workplaces,
  type Project,
} from "@/data/site";
import { AnimatedText, Counter, Reveal, RotatingWords, Stagger, StaggerItem } from "@/components/motion";
import { Button, Chip, SectionHead, SectionLabel } from "@/components/ui";
import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";

const SECTION = "px-6 py-20 sm:px-10 lg:px-16 lg:py-[110px]";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="dash-l dash-r">
          <Hero />
          <Stats />
          <About />
          <WhatIDo />
          <SelectedWork />
          <WhereIWorked />
          <Experience />
          <Skills />
          <AiTools />
          <Process />
          <Education />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ---------------------------------- Nav ---------------------------------- */
function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 lg:px-20 lg:py-7">
        <a href="#top" className="text-[22px] font-semibold tracking-[-0.03em]">
          {profile.logo}
        </a>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="relative text-[15px] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-xs text-muted lg:inline-flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-[#22C55E]" />
            </span>
            {profile.status}
          </span>
          <Button href="#contact">Let&apos;s talk</Button>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- Hero --------------------------------- */
function Hero() {
  const words = (s: string) => s.split(" ").map((w, i) => <StaggerItem key={w + i} ariaHidden>{w}</StaggerItem>);
  return (
    <section id="top" className={`dash-b flex flex-col gap-9 px-6 pb-20 pt-16 sm:px-10 lg:px-16 lg:pb-24 lg:pt-[110px]`}>
      <Reveal y={8}>
        <span className="inline-flex rounded-md bg-chip px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] sm:text-xs">
          {profile.tag}
        </span>
      </Reveal>

      <Stagger
        as="h1"
        trigger="load"
        stagger={0.07}
        label={`Hi, I'm ${profile.shortName}, a ${profile.role} who turns complex systems into simple products.`}
        className="flex max-w-[1080px] flex-wrap items-center gap-x-3 gap-y-2 text-[40px] font-medium leading-[1.1] tracking-[-0.04em] sm:gap-x-4 sm:text-[60px] lg:text-[76px]"
      >
        {words("Hi, I'm")}
        <StaggerItem ariaHidden className="items-center gap-3 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-5 sm:py-2.5 sm:pl-2.5 sm:pr-6">
          <span className="size-9 rounded-full bg-gradient-to-br from-[#FFB38A] to-accent sm:size-14" />
          <span className="text-[28px] tracking-[-0.03em] sm:text-[44px]">{profile.shortName}</span>
        </StaggerItem>
        {words("a")}
        <StaggerItem ariaHidden className="rounded-full bg-ink px-5 py-2 text-[28px] tracking-[-0.03em] text-white transition-transform duration-300 hover:-rotate-2 sm:px-7 sm:py-3 sm:text-[44px]">
          <RotatingWords words={profile.roles} />
        </StaggerItem>
        {words("who turns complex systems into")}
        <StaggerItem ariaHidden className="font-serif italic text-accent text-[1.14em] tracking-normal">simple</StaggerItem>
        {words("products.")}
      </Stagger>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <AnimatedText
          as="p"
          trigger="load"
          delay={0.9}
          stagger={0.015}
          effect="blur"
          text={profile.intro}
          className="max-w-[560px] text-lg leading-[1.5] text-muted sm:text-[19px]"
        />
        <Reveal delay={1.1} className="flex flex-wrap gap-3">
          <Button href="#work">View selected work</Button>
          <Button href={profile.cv} variant="secondary" external>Download CV</Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- Stats -------------------------------- */
function Stats() {
  return (
    <section aria-label="Highlights" className="dash-b grid grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} className={`flex flex-col gap-2 p-6 sm:p-10 ${i % 2 === 0 ? "dash-r" : ""} ${i < 2 ? "max-lg:dash-b" : ""} ${i === 1 ? "lg:dash-r" : ""}`}>
          <Counter value={s.value} suffix={s.suffix} className="text-[44px] font-medium tracking-[-0.04em] sm:text-[56px]" />
          <span className="text-[15px] text-muted">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

/* ---------------------------------- About -------------------------------- */
function About() {
  return (
    <section id="about" className={`dash-b grid gap-12 lg:grid-cols-[420px_1fr] lg:gap-16 ${SECTION}`}>
      <Reveal className="group relative aspect-[420/520] w-full overflow-hidden rounded-[20px] bg-ink">
        <Image
          src="/nadim.jpg"
          alt="Portrait of Nadim Mahmud Parvez"
          fill
          sizes="(min-width: 1024px) 420px, 100vw"
          className="object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
          priority={false}
        />
        <span className="absolute bottom-10 right-6 -rotate-[4deg] rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-transform duration-300 group-hover:rotate-0">
          Sole designer @ UpscaleBD
        </span>
      </Reveal>

      <div className="flex flex-col gap-7">
        <SectionHead label="[01] ABOUT ME" title="Designing *clarity* for complex work." />
        <Reveal className="flex flex-col gap-5">
          <p className="text-[19px] leading-[1.55]">{about.paragraphs[0]}</p>
          <p className="text-[17px] leading-[1.6] text-muted">{about.paragraphs[1]}</p>
        </Reveal>
        <dl className="grid sm:grid-cols-2">
          {about.facts.map((f) => (
            <div key={f.label} className="dash-t flex flex-col gap-1.5 py-[18px] pr-5">
              <dt className="font-mono text-xs tracking-[0.04em] text-muted">{f.label}</dt>
              <dd className="text-lg font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <Button href={profile.cv} external>Download CV</Button>
          <Button href={profile.linkedin} variant="secondary" external>LinkedIn</Button>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- What I do ------------------------------ */
function WhatIDo() {
  return (
    <section className="dash-b pt-20 lg:pt-[110px]">
      <SectionHead
        className="px-6 sm:px-10 lg:px-16"
        label="[02] WHAT I DO"
        title="How I can *help* your product."
        sub="Six ways I add value — from untangling a workflow to shipping a polished, consistent interface."
      />
      <div className="dash-t mt-14 grid sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal
            key={s.title}
            delay={(i % 3) * 0.08}
            className={`group flex flex-col gap-3.5 p-8 transition-colors duration-500 hover:bg-white lg:p-10 lg:pb-11 dash-b max-sm:last:border-b-0 sm:max-lg:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0 ${(i + 1) % 3 !== 0 ? "lg:dash-r" : ""} ${(i + 1) % 2 !== 0 ? "sm:max-lg:dash-r" : ""}`}
          >
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 font-serif text-[36px] leading-[1.1] transition-transform duration-500 group-hover:translate-x-1">{s.title}</h3>
            <p className="text-[15px] leading-[1.6] text-muted">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Selected work ---------------------------- */
function SelectedWork() {
  return (
    <section id="work" className={`dash-b flex flex-col gap-14 ${SECTION}`}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHead label="[03] SELECTED WORK" title="Work that made complex *simple*." />
        <Button href="#work" variant="secondary">All projects</Button>
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a href={project.href ?? "#work"} className="group flex flex-col gap-5">
      <div
        className="relative aspect-[560/400] overflow-hidden rounded-2xl transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[0.985]"
        style={{ backgroundColor: project.tint }}
      >
        {/* Screen mock — replace with a real project image */}
        <div className="absolute inset-x-[10.7%] top-[17.5%] h-[72.5%] rounded-[10px] bg-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.03]">
          <div className="absolute left-[5.5%] top-[8%] h-[3.5%] w-[27%] rounded bg-ink" />
          <div className="absolute left-[5.5%] top-[17%] h-[2.8%] w-[45%] rounded bg-line" />
          <div className="absolute left-[5.5%] top-[29%] h-[31%] w-[41%] rounded bg-[#F2F2EE]" />
          <div className="absolute left-[49%] top-[29%] h-[31%] w-[45.5%] rounded bg-[#F2F2EE]" />
          <div className="absolute left-[5.5%] top-[65.5%] h-[3.5%] w-[89%] rounded bg-[#E6E6E1]" />
          <div className="absolute left-[5.5%] top-[73%] h-[3.5%] w-[68%] rounded bg-[#E6E6E1]" />
          <div className="absolute left-[5.5%] top-[80.5%] h-[3.5%] w-[77%] rounded bg-[#E6E6E1]" />
        </div>
        <span className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-ink text-white opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100" aria-hidden>
          ↑
        </span>
      </div>
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-2xl font-medium tracking-[-0.02em]">{project.title}</h3>
          <p className="text-[15px] leading-[1.45] text-muted">{project.desc}</p>
        </div>
        <span className="font-mono text-[13px] text-muted">{project.year}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs">{t}</span>
        ))}
      </div>
    </a>
  );
}

/* ----------------------------- Where I've worked ------------------------- */
function WhereIWorked() {
  return (
    <section className="dash-b pt-20 lg:pt-[110px]">
      <SectionHead
        className="px-6 sm:px-10 lg:px-16"
        label="[04] WHERE I'VE WORKED"
        title="Where I've *worked*."
        sub="From NGOs and steel to telecom and HR SaaS — teams and clients I’ve designed for."
      />
      <div className="dash-t mt-14 grid sm:grid-cols-2 lg:grid-cols-4">
        {workplaces.map((w, i) => (
          <Reveal
            key={w.name}
            delay={(i % 4) * 0.06}
            className={`flex flex-col gap-3.5 p-8 transition-colors duration-500 hover:bg-white lg:p-10 dash-b max-sm:last:border-b-0 sm:max-lg:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+4)]:border-b-0 ${(i + 1) % 4 !== 0 ? "lg:dash-r" : ""} ${(i + 1) % 2 !== 0 ? "sm:max-lg:dash-r" : ""}`}
          >
            <span className="font-mono text-xs tracking-[0.04em] text-muted">A{i + 1}</span>
            <h3 className="text-2xl font-medium tracking-[-0.02em]">{w.name}</h3>
            <span className="font-mono text-[11px] tracking-[0.06em] text-muted">{w.meta}</span>
            <p className="text-[15px] leading-[1.55] text-muted">{w.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Experience ----------------------------- */
function Experience() {
  return (
    <section id="experience" className={`dash-b flex flex-col gap-12 ${SECTION}`}>
      <SectionHead label="[05] EXPERIENCE" title="Where I’ve been *designing*." />
      <ol>
        {experience.map((j) => (
          <Reveal key={j.dates} y={16}>
            <li className="dash-t grid gap-4 py-8 lg:grid-cols-[240px_360px_1fr] lg:gap-10">
              <div className="flex flex-col items-start gap-2.5">
                <span className="font-mono text-[13px] text-muted">{j.dates}</span>
                {j.current && <Chip tone="success" dot>Current</Chip>}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{j.role}</h3>
                <p className="text-[15px] leading-[1.4] text-muted">{j.company}</p>
              </div>
              <p className="text-base leading-[1.6] text-muted">{j.body}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ---------------------------------- Skills ------------------------------- */
function Skills() {
  return (
    <section className={`dash-b flex flex-col gap-12 ${SECTION}`}>
      <SectionHead label="[06] SKILLS" title="What I *bring* to the table." />
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.1} className="flex flex-col gap-[18px] rounded-[20px] border border-line bg-white p-7">
            <span className="font-mono text-xs tracking-[0.04em] text-accent">{g.title}</span>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => <Chip key={s} tone="soft">{s}</Chip>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------- AI tools ------------------------------ */
function AiTools() {
  return (
    <section className={`dash-b flex flex-col gap-14 ${SECTION}`}>
      <div className="flex flex-col gap-4">
        <span className="w-fit rounded bg-accent px-2.5 py-1 font-mono text-xs tracking-[0.04em] text-white">[07] AI &amp; TOOLS</span>
        <h2 className="max-w-[820px] text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-[56px]">
          AI is part of how I <span className="text-[#9A9A93]">design &amp; build</span>, every day.
        </h2>
        <p className="max-w-[620px] text-lg leading-[1.55] text-muted">
          Not a novelty — a daily practice. These are the tools I use to move from a messy requirement to a shipped, working product.
        </p>
      </div>
      <Stagger className="flex flex-wrap gap-4 gap-y-6" stagger={0.06}>
        {tools.map((t) => (
          <StaggerItem key={t.name} effect="fade-up" className="flex-col items-center gap-3.5">
            <span
              className="flex size-24 items-center justify-center border border-line text-[26px] font-semibold transition-transform duration-300 hover:-translate-y-1 sm:size-28 sm:text-[30px]"
              style={{ backgroundColor: t.tint }}
            >
              {t.logo ? <img src={t.logo} alt="" className="size-12 object-contain" /> : t.mark}
            </span>
            <span className="font-mono text-xs tracking-[0.08em] text-muted">{t.name.toUpperCase()}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* --------------------------------- Process ------------------------------- */
function Process() {
  return (
    <section className={`dash-b flex flex-col gap-14 ${SECTION}`}>
      <SectionHead label="[08] HOW I WORK" title="*Clarity* first, pixels second." />
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {process.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} className="dash-t flex flex-col gap-3 pr-7 pt-7">
            <span className="font-mono text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-2xl font-medium tracking-[-0.02em]">{s.title}</h3>
            <p className="text-[15px] leading-[1.5] text-muted">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Education ------------------------------ */
function Education() {
  return (
    <section className={`dash-b flex flex-col gap-12 ${SECTION}`}>
      <SectionHead label="[09] EDUCATION & TRAINING" title="Always *learning*." />
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal className="flex flex-col items-start gap-3.5 rounded-[20px] border border-line bg-white p-7">
          <span className="font-mono text-xs tracking-[0.04em] text-accent">EDUCATION</span>
          <h3 className="text-2xl font-medium leading-[1.25] tracking-[-0.02em]">{education.degree}</h3>
          <p className="text-base text-muted">{education.school}</p>
          <Chip tone="accent">{education.status}</Chip>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col rounded-[20px] border border-line bg-white px-7 pb-3 pt-7">
          <span className="pb-3.5 font-mono text-xs tracking-[0.04em] text-accent">TRAINING &amp; CERTIFICATES</span>
          {education.training.map((t) => (
            <div key={t.title} className="dash-t flex items-center gap-4 py-4">
              <div className="flex flex-1 flex-col gap-1">
                <p className="text-[17px] font-medium">{t.title}</p>
                <p className="text-sm text-muted">{t.by}</p>
              </div>
              <Chip tone="success">Completed</Chip>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Contact ------------------------------- */
function Contact() {
  return (
    <section id="contact" className="flex flex-col items-center gap-9 px-6 py-24 text-center sm:px-10 lg:py-[130px]">
      <SectionLabel>[10] CONTACT</SectionLabel>
      <AnimatedText
        as="h2"
        text="Let's build something *useful*."
        effect="blur"
        stagger={0.08}
        className="text-[48px] font-medium leading-[1.05] tracking-[-0.05em] sm:text-[72px] lg:text-[88px]"
      />
      <CopyEmail email={profile.email} />
      <Button href={`mailto:${profile.email}?subject=Let's%20talk`}>Book a 20-min call</Button>
    </section>
  );
}

/* --------------------------------- Footer -------------------------------- */
function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-20">
      <span className="text-muted">© {new Date().getFullYear()} {profile.name}</span>
      <div className="flex gap-6">
        {profile.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
