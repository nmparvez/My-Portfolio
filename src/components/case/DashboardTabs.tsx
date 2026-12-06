"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Tab = { key: string; label: string; image: string; title: string; body: string };

/** Tabbed gallery of the admin dashboard — one screen, one decision at a time. */
export default function DashboardTabs({ tabs, altPrefix = "ActionAid ERP dashboard", accent, imageClassName = "object-cover" }: { tabs: Tab[]; altPrefix?: string; accent?: string; imageClassName?: string }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const t = tabs[active];

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Dashboard screens" className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab, i) => (
          <button
            key={tab.key}
            role="tab"
            id={`tab-${tab.key}`}
            aria-selected={i === active}
            aria-controls="dashboard-panel"
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setActive((active + 1) % tabs.length);
              if (e.key === "ArrowLeft") setActive((active - 1 + tabs.length) % tabs.length);
            }}
            className={`relative shrink-0 rounded-full px-4 py-2 text-button transition-colors duration-300 ${i === active ? "text-white" : "text-muted hover:text-ink"}`}
          >
            {i === active && (
              <motion.span layoutId="dash-pill" className="absolute inset-0 rounded-full bg-ink" style={accent ? { backgroundColor: accent } : undefined} transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        ))}
      </div>

      <div id="dashboard-panel" role="tabpanel" aria-labelledby={`tab-${t.key}`} className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-[#F7F1F1]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={t.key}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: reduced ? 1 : 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Image src={t.image} alt={`${altPrefix} — ${t.label}`} fill sizes="(min-width: 1024px) 800px, 100vw" className={imageClassName} />
            </motion.div>
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={t.key}
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -12 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-3"
          >
            <span className="font-mono text-caption text-accent" style={accent ? { color: accent } : undefined}>{String(active + 1).padStart(2, "0")} / {String(tabs.length).padStart(2, "0")}</span>
            <h3 className="font-serif text-serif">{t.title}</h3>
            <p className="text-body text-muted">{t.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
