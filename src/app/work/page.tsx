import type { Metadata } from "next";
import { allProjects, categories, profile } from "@/data/site";
import { AnimatedText, Reveal } from "@/components/motion";
import { Button, SectionLabel } from "@/components/ui";
import WorkExplorer from "@/components/WorkExplorer";

export const metadata: Metadata = {
  title: "Work — Nadim Mahmud Parvez, AI-First Product Designer",
  description: "Every product I've designed — enterprise ERP, HR SaaS, field-ops, B2B and CMS platforms.",
};

export default function WorkIndex() {
  const withCase = allProjects.filter((p) => p.href).length;
  return (
    <>
      <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10 lg:px-20">
          <a href="/" className="text-[22px] font-semibold tracking-[-0.03em]">{profile.logo}</a>
          <a href="/" className="group flex items-center gap-2 font-mono text-label text-muted hover:text-ink">
            <span className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden>←</span> HOME
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="dash-l dash-r">
          <section className="dash-b flex flex-col gap-8 px-6 pb-14 pt-14 sm:px-10 lg:px-16 lg:pt-24">
            <SectionLabel>[ALL WORK]</SectionLabel>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <AnimatedText
                as="h1"
                trigger="load"
                text="Products I've *shaped*."
                effect="blur"
                stagger={0.08}
                className="text-[48px] font-medium leading-[1.05] tracking-[-0.05em] sm:text-[72px] lg:text-display-xl"
              />
              <Reveal delay={0.4} className="flex gap-10 pb-3">
                <div className="flex flex-col">
                  <span className="text-stat font-medium">{allProjects.length}</span>
                  <span className="text-body-sm text-muted">Projects</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-stat font-medium text-accent">{withCase}</span>
                  <span className="text-body-sm text-muted">Case studies</span>
                </div>
              </Reveal>
            </div>
            <p className="max-w-[640px] text-lead text-muted">
              Enterprise ERP, HR SaaS, field operations, B2B and CMS platforms — designed for NGOs, telecom, manufacturing and HR teams.
            </p>
          </section>

          <section className="dash-b px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
            <WorkExplorer projects={allProjects} categories={categories} />
          </section>

          <section className="flex flex-col items-center gap-8 px-6 py-24 text-center sm:px-10 lg:py-section">
            <SectionLabel>NEXT PROJECT COULD BE YOURS</SectionLabel>
            <AnimatedText as="h2" text="Let's build something *useful*." effect="blur" className="text-[40px] font-medium leading-[1.05] tracking-[-0.04em] sm:text-h2" />
            <Button href={`mailto:${profile.email}`}>Get in touch</Button>
          </section>
        </div>
      </main>
    </>
  );
}
