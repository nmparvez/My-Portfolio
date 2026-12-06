"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Persona = { name: string; initials: string; tint: string; does: string; wants: string; pain: string };

/** Pick a persona from the avatar row; the card swaps in with a little bounce. */
export default function PersonaSwitcher({ personas }: { personas: Persona[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const p = personas[i];

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div role="tablist" aria-label="Users" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {personas.map((x, k) => (
          <button
            key={x.name}
            role="tab"
            aria-selected={k === i}
            aria-controls="persona-panel"
            onClick={() => setI(k)}
            className={`group flex shrink-0 items-center gap-3 rounded-full border py-2 pl-2 pr-5 text-left transition-all duration-300 ${k === i ? "border-ink bg-ink text-white" : "border-line bg-surface hover:border-ink"}`}
          >
            <span className="flex size-10 items-center justify-center rounded-full font-mono text-label text-ink transition-transform duration-300 group-hover:rotate-12" style={{ backgroundColor: x.tint }}>
              {x.initials}
            </span>
            <span className="text-button font-medium">{x.name}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={p.name}
          id="persona-panel"
          role="tabpanel"
          initial={{ opacity: 0, y: reduced ? 0 : 20, rotate: reduced ? 0 : -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -12 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="grid gap-6 rounded-xl p-8 sm:grid-cols-3"
          style={{ backgroundColor: p.tint }}
        >
          <div className="flex flex-col gap-4 sm:col-span-3">
            <span className="flex size-16 items-center justify-center rounded-full bg-surface font-serif text-[30px] italic">{p.name[0]}</span>
            <h3 className="text-h2 font-medium">{p.name}</h3>
          </div>
          {[
            { k: "RESPONSIBLE FOR", v: p.does },
            { k: "WANTS TO", v: p.wants },
            { k: "PAIN POINT", v: p.pain },
          ].map((row, n) => (
            <div key={row.k} className={`flex flex-col gap-2 rounded-lg p-5 ${n === 2 ? "bg-surface" : "bg-surface/60"}`}>
              <span className={`font-mono text-caption ${n === 2 ? "text-[#B42318]" : "text-muted"}`}>{row.k}</span>
              <p className="text-body">{row.v}</p>
            </div>
          ))}
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
