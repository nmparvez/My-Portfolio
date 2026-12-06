"use client";

import { useEffect, useState } from "react";
import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw, Sparkles } from "lucide-react";
import { caseIcons } from "@/components/case/icons";

type Tab = { key: string; label: string; icon: string; bg: string; border: string; items: { t: string; b: string }[] };

/** Press the button, watch the AI "read" the course, then browse its four kinds of feedback. */
export default function AIReviewDemo({ score, tabs }: { score: number; tabs: Tab[] }) {
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [value, setValue] = useState(0);
  const [tab, setTab] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (phase !== "running") return;
    if (reduced) { setValue(score); setPhase("done"); return; }
    const c = animate(0, score, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setValue(Math.round(v)), onComplete: () => setPhase("done") });
    return () => c.stop();
  }, [phase, reduced, score]);

  const R = 52, C = 2 * Math.PI * R;
  const t = tabs[tab];

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="flex flex-col items-center justify-center gap-5 rounded-xl border border-line bg-surface p-8 text-center">
        <div className="relative size-[140px]">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden>
            <circle cx="60" cy="60" r={R} fill="none" stroke="#F0F3F9" strokeWidth="10" />
            <circle cx="60" cy="60" r={R} fill="none" stroke="url(#ai-grad)" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C - (value / 100) * C} />
            <defs>
              <linearGradient id="ai-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#A855F7" /><stop offset="1" stopColor="#EC7323" /></linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center">
            {phase === "idle" ? (
              <Sparkles size={34} className="text-[#A855F7]" />
            ) : (
              <span className="text-[40px] font-medium tracking-[-0.04em]" aria-live="polite">{value}%</span>
            )}
          </span>
        </div>
        <p className="text-h4 font-medium">
          {phase === "idle" && "Course ready for review?"}
          {phase === "running" && "Reading 4 sections…"}
          {phase === "done" && "Looking great! You're at 89%"}
        </p>
        <button
          onClick={() => { setValue(0); setTab(0); setPhase("running"); }}
          disabled={phase === "running"}
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A855F7] to-[#EC7323] px-5 py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97] disabled:opacity-60"
        >
          {phase === "done" ? <RotateCcw size={16} className="transition-transform duration-500 group-hover:-rotate-180" /> : <Sparkles size={16} />}
          {phase === "done" ? "Run again" : "Run AI review"}
        </button>
      </div>

      <div className={`flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 transition-opacity duration-500 sm:p-8 ${phase === "done" ? "opacity-100" : "pointer-events-none opacity-40"}`} aria-hidden={phase !== "done"}>
        <span className="font-mono text-caption text-muted">SECTION 1 · GETTING STARTED WITH PYTHON</span>
        <div role="tablist" aria-label="Review feedback" className="flex flex-wrap gap-2 border-b border-line pb-3">
          {tabs.map((x, i) => {
            const Icon = caseIcons[x.icon];
            return (
              <button
                key={x.key}
                role="tab"
                aria-selected={i === tab}
                tabIndex={phase === "done" ? 0 : -1}
                onClick={() => setTab(i)}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-body-sm transition-colors duration-300 ${i === tab ? "bg-[#E9EFF6] text-ink" : "text-muted hover:text-ink"}`}
              >
                {Icon && <Icon size={15} />} {x.label}
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={t.key} className="flex flex-col gap-3" initial="h" animate="s" exit={{ opacity: 0 }} variants={{ s: { transition: { staggerChildren: 0.08 } } }}>
            {t.items.map((it) => (
              <motion.div
                key={it.t}
                variants={{ h: { opacity: 0, x: reduced ? 0 : -12 }, s: { opacity: 1, x: 0 } }}
                className="flex flex-col gap-1 rounded-lg border-l-4 p-4"
                style={{ backgroundColor: t.bg, borderColor: t.border }}
              >
                <span className="text-h4 font-medium">{it.t}</span>
                <span className="text-body-sm text-muted">{it.b}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
