"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Mod = { name: string; by: string; where: string };

const ORANGE = "#F15A29";
const NAVY = "#1D2A5B";

/** Slide from "MVP" to "end of 2025": modules light up as they were added, coloured by who designed them. */
export default function HandoverMap({ modules }: { modules: Mod[] }) {
  const stages = ["Rakib vai's MVP", "Handover", "End of 2025"];
  const [stage, setStage] = useState(0);
  const reduced = useReducedMotion();
  const mineCount = modules.filter((m) => m.by === "mine").length;
  const shownMine = stage === 0 ? 0 : stage === 1 ? Math.ceil(mineCount / 3) : mineCount;
  let mineSeen = 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Timeline" className="relative flex rounded-full bg-[#EEF0F6] p-1">
          {stages.map((s, i) => (
            <button key={s} role="tab" aria-selected={stage === i} onClick={() => setStage(i)} className={`relative z-10 rounded-full px-4 py-2 text-button font-medium transition-colors ${stage === i ? "text-white" : "text-ink"}`}>
              {stage === i && <motion.span layoutId="handover-pill" className="absolute inset-0 -z-10 rounded-full" style={{ backgroundColor: NAVY }} transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-5 font-mono text-caption">
          <span className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{ backgroundColor: NAVY }} /> RAKIB VAI</span>
          <span className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{ backgroundColor: ORANGE }} /> ME</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {modules.map((m, i) => {
          const mine = m.by === "mine";
          const on = !mine || mineSeen++ < shownMine;
          return (
            <motion.div
              key={m.name}
              layout
              animate={{ opacity: on ? 1 : 0.25, scale: on ? 1 : 0.97 }}
              transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : (mine ? (i % 6) * 0.05 : 0) }}
              className="flex flex-col gap-1 rounded-lg border p-4"
              style={on ? { backgroundColor: mine ? "#FDE7DF" : "#E3E8F7", borderColor: mine ? ORANGE : "transparent" } : { borderColor: "var(--color-line)", borderStyle: "dashed" }}
            >
              <span className="text-body font-medium">{m.name}</span>
              <span className="font-mono text-micro text-muted">{on ? m.where.toUpperCase() : "NOT YET"}</span>
            </motion.div>
          );
        })}
      </div>
      <p className="font-mono text-label text-muted">
        {stage === 0 && "11 MODULES · ALL DESIGNED BY RAKIB VAI"}
        {stage === 1 && `I START WITH THE EDGES · ${shownMine} OF ${mineCount} NEW MODULES`}
        {stage === 2 && `${mineCount} MODULES ADDED BY ME · RAKIB VAI REVIEWS`}
      </p>
    </div>
  );
}
