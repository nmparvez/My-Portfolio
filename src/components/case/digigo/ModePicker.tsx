"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { caseIcons } from "@/components/case/icons";

const ORANGE = "#F15A29";
const NAVY = "#1D2A5B";

type Att = { key: string; icon: string; name: string; how: string };
type Exp = { key: string; label: string; steps: string[]; note: string };

/** Five ways to be "present". Pick one to see how DigiGO checks it. */
export function AttendancePicker({ modes }: { modes: Att[] }) {
  const [sel, setSel] = useState(modes[0].key);
  const reduced = useReducedMotion();
  const m = modes.find((x) => x.key === sel)!;
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <span className="font-mono text-caption text-muted">5 WAYS TO CHECK IN</span>
      <div role="radiogroup" aria-label="Attendance method" className="grid grid-cols-5 gap-2">
        {modes.map((x) => {
          const Icon = caseIcons[x.icon];
          const on = x.key === sel;
          return (
            <button key={x.key} role="radio" aria-checked={on} onClick={() => setSel(x.key)} className="flex flex-col items-center gap-2 rounded-lg border p-3 transition-all duration-300" style={{ borderColor: on ? ORANGE : "var(--color-line)", backgroundColor: on ? "#FDE7DF" : "transparent" }}>
              {Icon && <Icon size={20} color={on ? ORANGE : NAVY} />}
              <span className="text-center text-[12px] font-medium leading-tight">{x.name}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={m.key} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-lg p-5 text-white" style={{ backgroundColor: NAVY }}>
          <p className="text-h4 font-medium">{m.how}</p>
        </motion.div>
      </AnimatePresence>
      <p className="text-body-sm text-muted">Plus a guard: if a VPN is on, check-in stops with a &ldquo;VPN detected&rdquo; screen, so a fake location can&apos;t pass.</p>
    </div>
  );
}

/** Expense 2.0: choose the type of expense first, and only its own steps appear. */
export function ExpensePicker({ modes }: { modes: Exp[] }) {
  const [sel, setSel] = useState(modes[0].key);
  const reduced = useReducedMotion();
  const m = modes.find((x) => x.key === sel)!;
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <span className="font-mono text-caption text-muted">WHAT KIND OF EXPENSE IS THIS?</span>
      <div role="tablist" aria-label="Expense type" className="flex flex-wrap gap-2">
        {modes.map((x) => (
          <button key={x.key} role="tab" aria-selected={x.key === sel} onClick={() => setSel(x.key)} className="relative rounded-full px-4 py-2 text-body-sm font-medium transition-colors" style={{ color: x.key === sel ? "#fff" : undefined }}>
            {x.key === sel && <motion.span layoutId="exp-pill" className="absolute inset-0 -z-0 rounded-full" style={{ backgroundColor: ORANGE }} transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={m.key} className="flex flex-col gap-3" initial="h" animate="s" exit={{ opacity: 0 }} variants={{ s: { transition: { staggerChildren: 0.08 } } }}>
          <p className="text-body-sm text-muted">{m.note}</p>
          <ol className="flex flex-col gap-2">
            {m.steps.map((s, k) => (
              <motion.li key={s} variants={{ h: { opacity: 0, x: reduced ? 0 : -12 }, s: { opacity: 1, x: 0 } }} className="flex items-center gap-3 rounded-lg bg-bg p-3">
                <span className="flex size-7 items-center justify-center rounded-full font-mono text-label text-white" style={{ backgroundColor: NAVY }}>{k + 1}</span>
                <span className="text-body font-medium">{s}</span>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
