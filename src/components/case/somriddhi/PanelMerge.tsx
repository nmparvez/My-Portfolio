"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw, Wand2 } from "lucide-react";
import { caseIcons } from "@/components/case/icons";

type Old = { name: string; note: string; tint: string; x: number; y: number; r: number };
type Ws = { name: string; sub: string; icon: string };

/** Five messy panels → one click → four tidy workspaces on a shared system. */
export default function PanelMerge({ oldPanels, workspaces }: { oldPanels: Old[]; workspaces: Ws[] }) {
  const [fixed, setFixed] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={() => setFixed((f) => !f)}
          className="group inline-flex items-center gap-2 rounded-full bg-[#05152B] px-5 py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
        >
          {fixed ? <RotateCcw size={16} className="transition-transform duration-500 group-hover:-rotate-180" /> : <Wand2 size={16} className="transition-transform duration-300 group-hover:rotate-12" />}
          {fixed ? "Show the old mess" : "Redesign it"}
        </button>
        <span className="font-mono text-label text-muted">{fixed ? "AFTER · 4 WORKSPACES, 1 SYSTEM" : "BEFORE · 5 PANELS, 5 STYLES"}</span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-5 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {!fixed ? (
            <motion.div key="old" className="relative h-[420px] sm:h-[340px]" exit={{ opacity: 0, scale: reduced ? 1 : 0.96 }} transition={{ duration: 0.3 }}>
              {oldPanels.map((p, i) => (
                <motion.div
                  key={p.name}
                  drag={!reduced}
                  dragMomentum={false}
                  whileDrag={{ scale: 1.05, zIndex: 20 }}
                  initial={{ opacity: 0, y: reduced ? 0 : 30, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: p.r }}
                  transition={{ delay: i * 0.06, type: "spring", stiffness: 220, damping: 18 }}
                  className="absolute flex w-[46%] cursor-grab flex-col gap-2 rounded-lg border border-dashed border-ink/20 p-4 shadow-[0_10px_24px_rgba(0,0,0,0.07)] active:cursor-grabbing sm:w-[38%]"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, backgroundColor: p.tint }}
                >
                  <span className="font-mono text-micro text-muted">PANEL 0{i + 1}</span>
                  <span className="text-h4 font-medium">{p.name}</span>
                  <span className="text-body-sm text-muted">{p.note}</span>
                </motion.div>
              ))}
              <span className="absolute bottom-0 right-0 font-mono text-micro text-muted">DRAG THEM AROUND · STILL A MESS</span>
            </motion.div>
          ) : (
            <motion.div key="new" className="flex flex-col gap-4" initial="hidden" animate="show" exit={{ opacity: 0 }} variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {workspaces.map((w) => {
                  const Icon = caseIcons[w.icon];
                  return (
                    <motion.div
                      key={w.name}
                      variants={{ hidden: { opacity: 0, y: reduced ? 0 : 24, scale: reduced ? 1 : 0.95 }, show: { opacity: 1, y: 0, scale: 1 } }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      className="group flex flex-col gap-5 rounded-lg border border-line bg-bg p-5 transition-colors duration-300 hover:border-[#EC7323]"
                    >
                      <span className="flex size-12 items-center justify-center rounded-lg bg-[#FDEDD7] text-[#DD5A19] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden>
                        {Icon && <Icon size={22} strokeWidth={1.75} />}
                      </span>
                      <div className="flex flex-col gap-1">
                        <span className="text-h4 font-medium">{w.name}</span>
                        <span className="text-body-sm text-muted">{w.sub}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                variants={{ hidden: { opacity: 0, scaleX: reduced ? 1 : 0.6 }, show: { opacity: 1, scaleX: 1 } }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center rounded-lg bg-[#05152B] px-5 py-4 text-center text-body font-medium text-white"
              >
                One shared design system: tokens, nav, cards, tables, modals, notifications
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
