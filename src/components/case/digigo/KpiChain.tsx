"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, RotateCcw, Trophy } from "lucide-react";

type Step = { who: string; tint: string; does: string };

const NAVY = "#1D2A5B";
const ORANGE = "#F15A29";

/** Pass the KPI along the six hand-offs. The token hops from role to role until it becomes an achievement. */
export default function KpiChain({ steps }: { steps: Step[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const done = i >= steps.length;

  return (
    <div className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <ol className="grid grid-cols-3 gap-3 sm:grid-cols-7">
        {steps.map((s, k) => (
          <li key={k} className="relative flex flex-col items-center gap-2 text-center">
            <div className="relative flex size-16 items-center justify-center rounded-full border-2 transition-colors duration-300" style={{ backgroundColor: s.tint, borderColor: k === i ? NAVY : k < i ? ORANGE : "transparent" }}>
              <span className="font-mono text-label">{s.who === "Line Manager" ? "LM" : s.who === "Employee" ? "EMP" : "ADM"}</span>
              {k === i && (
                <motion.span layoutId="kpi-token" className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full font-mono text-[10px] text-white" style={{ backgroundColor: ORANGE }} transition={{ type: "spring", stiffness: 380, damping: 26 }}>
                  KPI
                </motion.span>
              )}
            </div>
            <span className="text-body-sm font-medium">{s.who}</span>
          </li>
        ))}
        <li className="flex flex-col items-center gap-2 text-center">
          <div className="relative flex size-16 items-center justify-center rounded-full border-2 transition-colors duration-300" style={{ backgroundColor: done ? ORANGE : "#F4F4F1", borderColor: done ? ORANGE : "transparent", color: done ? "#fff" : undefined }}>
            <Trophy size={22} />
            {done && <motion.span layoutId="kpi-token" className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full font-mono text-[10px] text-white" style={{ backgroundColor: NAVY }}>KPI</motion.span>}
          </div>
          <span className="text-body-sm font-medium">Achievement</span>
        </li>
      </ol>

      <div className="flex flex-col gap-4 rounded-lg bg-bg p-5 sm:flex-row sm:items-center sm:justify-between">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={i} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-h4 font-medium">
            <span className="mr-2 font-mono text-caption text-muted">{done ? "DONE" : `HAND-OFF ${i + 1} / ${steps.length}`}</span>
            {done ? "Rated, approved and stored as this year's achievement." : steps[i].does}
          </motion.p>
        </AnimatePresence>
        <button
          onClick={() => setI((v) => (v >= steps.length ? 0 : v + 1))}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
          style={{ backgroundColor: NAVY }}
        >
          {done ? <><RotateCcw size={16} /> Start again</> : <>Pass it on <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>}
        </button>
      </div>
    </div>
  );
}
