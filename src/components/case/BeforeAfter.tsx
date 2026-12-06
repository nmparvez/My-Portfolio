"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { caseIcons } from "./icons";

type Row = { area: string; before: string; after: string; iconBefore: string; iconAfter: string };

/** Before / After switch — every row flips between the old way and the new one. */
export default function BeforeAfter({ rows }: { rows: Row[] }) {
  const [after, setAfter] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-8">
      <div
        role="radiogroup"
        aria-label="Show how it worked before or after AttendX"
        className="relative inline-grid w-fit grid-cols-2 rounded-full border border-line bg-surface p-1"
      >
        <motion.span
          aria-hidden
          className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full ${after ? "bg-success" : "bg-ink"}`}
          animate={{ x: after ? "100%" : "0%" }}
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
        />
        {[
          { label: "Before", value: false },
          { label: "After", value: true },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            role="radio"
            aria-checked={after === o.value}
            onClick={() => setAfter(o.value)}
            className={`relative z-10 px-6 py-2.5 text-button font-medium transition-colors duration-300 ${after === o.value ? "text-white" : "text-muted hover:text-ink"}`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {rows.map((r, i) => (
          <li
            key={r.area}
            className={`group relative flex min-h-[208px] flex-col gap-3 overflow-hidden rounded-xl border p-6 duration-500 hover:-translate-y-1 transition-all ${after ? "border-[#BFE5CC] bg-success-subtle" : "border-line bg-surface"}`}
          >
            <div className="flex items-start justify-between">
              <span
                aria-hidden
                className={`relative flex size-12 items-center justify-center overflow-hidden rounded-lg transition-colors duration-500 group-hover:-rotate-6 ${after ? "bg-surface text-success" : "bg-[#FDECEC] text-[#C2410C]"}`}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={after ? "a" : "b"}
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.4, rotate: reduced ? 0 : -45 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: reduced ? 1 : 0.4, rotate: reduced ? 0 : 45 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22, delay: reduced ? 0 : i * 0.04 }}
                    className="flex"
                  >
                    {(() => {
                      const Icon = caseIcons[after ? r.iconAfter : r.iconBefore];
                      return Icon ? <Icon size={24} strokeWidth={1.75} /> : null;
                    })()}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span
                aria-hidden
                className={`flex size-6 items-center justify-center rounded-full text-[13px] font-semibold transition-colors duration-500 ${after ? "bg-success text-white" : "bg-[#FDE8E8] text-[#C2410C]"}`}
              >
                {after ? "✓" : "!"}
              </span>
            </div>
            <span className="font-mono text-caption text-muted">{String(i + 1).padStart(2, "0")} · {r.area.toUpperCase()}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={after ? "a" : "b"}
                initial={{ opacity: 0, y: reduced ? 0 : 10, filter: reduced ? "blur(0px)" : "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: reduced ? 0 : -10, filter: reduced ? "blur(0px)" : "blur(6px)" }}
                transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.04 }}
                className={`text-body-lg ${after ? "text-ink" : "text-muted"}`}
              >
                {after ? r.after : r.before}
              </motion.p>
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </div>
  );
}
