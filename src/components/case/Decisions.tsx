"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Item = { screen: string; decision: string; why: string };

/** Accordion of design decisions — open one to see the "why". */
export default function Decisions({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="flex flex-col">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.screen} className="dash-t">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`decision-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center gap-5 py-6 text-left"
            >
              <span className="font-mono text-label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-h3 font-medium transition-transform duration-300 group-hover:translate-x-1">{it.screen}</span>
              <motion.span
                aria-hidden
                animate={{ rotate: isOpen ? 45 : 0 }}
                className={`flex size-9 items-center justify-center rounded-full border text-lg transition-colors ${isOpen ? "border-ink bg-ink text-white" : "border-line"}`}
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`decision-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-4 pb-7 pl-10 sm:grid-cols-2 sm:gap-10">
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-caption text-muted">DECISION</span>
                      <p className="text-body-lg">{it.decision}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-caption text-muted">WHY</span>
                      <p className="text-body-lg text-muted">{it.why}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
