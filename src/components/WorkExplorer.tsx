"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import type { Category, Project } from "@/data/site";
import ProjectCard from "./ProjectCard";

type Filter = "All" | Category;

/** Filterable project index with a Grid / List switch. */
export default function WorkExplorer({ projects, categories }: { projects: Project[]; categories: Filter[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [hovered, setHovered] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const count = (c: Filter) => (c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length);
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const preview = shown.find((p) => p.title === hovered);

  return (
    <div className="flex flex-col gap-10">
      {/* Controls */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <LayoutGroup id="filters">
          <div role="radiogroup" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = c === filter;
              return (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setFilter(c)}
                  className={`relative flex items-center gap-2 rounded-full border px-4 py-2 text-button transition-colors duration-300 active:scale-95 ${active ? "border-ink text-white" : "border-line bg-surface text-ink hover:border-ink"}`}
                >
                  {active && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{c}</span>
                  <span className={`relative font-mono text-micro ${active ? "text-white/70" : "text-muted"}`}>{count(c)}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div role="radiogroup" aria-label="Layout" className="relative inline-grid w-fit grid-cols-2 rounded-full border border-line bg-surface p-1">
          <motion.span
            aria-hidden
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-chip"
            animate={{ x: view === "list" ? "100%" : "0%" }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={view === v}
              onClick={() => setView(v)}
              className="relative z-10 flex items-center gap-2 px-4 py-2 text-button"
            >
              {v === "grid" ? (
                <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect width="6" height="6" rx="1.5" /><rect x="8" width="6" height="6" rx="1.5" /><rect y="8" width="6" height="6" rx="1.5" /><rect x="8" y="8" width="6" height="6" rx="1.5" /></svg>
              ) : (
                <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect width="14" height="3" rx="1.5" /><rect y="5.5" width="14" height="3" rx="1.5" /><rect y="11" width="14" height="3" rx="1.5" /></svg>
              )}
              {v === "grid" ? "Grid" : "List"}
            </button>
          ))}
        </div>
      </div>

      <p className="font-mono text-caption text-muted" aria-live="polite">
        SHOWING {String(shown.length).padStart(2, "0")} {shown.length === 1 ? "PROJECT" : "PROJECTS"}
        {filter !== "All" ? ` · ${filter.toUpperCase()}` : ""}
      </p>

      {view === "grid" ? (
        <motion.div layout className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: reduced ? 0 : 24, scale: reduced ? 1 : 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: reduced ? 1 : 0.95 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="relative grid gap-10 lg:grid-cols-[1fr_380px]">
          <ul className="flex flex-col" onMouseLeave={() => setHovered(null)}>
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p, i) => {
                const Row = p.href ? "a" : "div";
                return (
                  <motion.li
                    key={p.title}
                    layout
                    initial={{ opacity: 0, x: reduced ? 0 : -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="dash-t"
                  >
                    <Row
                      {...(p.href ? { href: p.href } : {})}
                      onMouseEnter={() => setHovered(p.title)}
                      onFocus={() => setHovered(p.title)}
                      className="group grid grid-cols-[40px_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[48px_1fr_160px_70px]"
                    >
                      <span className="font-mono text-label text-muted transition-colors group-hover:text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex flex-col gap-1">
                        <span className="text-h3 font-medium transition-transform duration-300 ease-out-expo group-hover:translate-x-2">{p.title}</span>
                        <span className="text-body-sm text-muted">{p.tags[0]} · {p.desc}</span>
                      </span>
                      <span className="hidden flex-wrap gap-1.5 sm:flex">
                        {p.categories.map((c) => (
                          <span key={c} className="rounded-full border border-line px-2 py-0.5 text-[12px]">{c}</span>
                        ))}
                      </span>
                      <span className="flex items-center justify-end gap-3 font-mono text-label text-muted">
                        {p.year}
                        {p.href && <span aria-hidden className="transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent">↗</span>}
                      </span>
                    </Row>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          {/* Sticky hover preview (desktop) */}
          <div className="sticky top-28 hidden h-fit lg:block" aria-hidden>
            <div className="relative aspect-[560/400] overflow-hidden rounded-lg border border-line bg-surface">
                {preview ? (
                  <motion.div
                    key={preview.title}
                    className="absolute inset-0"
                    style={{ backgroundColor: preview.tint }}
                    initial={{ opacity: 0, scale: reduced ? 1 : 1.06, rotate: reduced ? 0 : -1.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {preview.image ? (
                      <Image src={preview.image} alt="" fill sizes="380px" className="object-cover" />
                    ) : (
                      <div className="absolute inset-x-[12%] top-[18%] h-[70%] rounded-md bg-surface shadow-card">
                        <div className="absolute left-[6%] top-[9%] h-[4%] w-[30%] rounded bg-ink" />
                        <div className="absolute left-[6%] top-[19%] h-[3%] w-[48%] rounded bg-line" />
                        <div className="absolute left-[6%] top-[31%] h-[32%] w-[42%] rounded bg-[#F2F2EE]" />
                        <div className="absolute left-[52%] top-[31%] h-[32%] w-[42%] rounded bg-[#F2F2EE]" />
                        <div className="absolute left-[6%] top-[70%] h-[4%] w-[88%] rounded bg-[#E6E6E1]" />
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div key="empty" className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <span className="font-mono text-caption text-muted">HOVER A PROJECT</span>
                  </motion.div>
                )}
            </div>
            {preview && <p className="mt-3 font-mono text-caption text-muted">{preview.href ? "CASE STUDY AVAILABLE ↗" : "CASE STUDY SOON"}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
