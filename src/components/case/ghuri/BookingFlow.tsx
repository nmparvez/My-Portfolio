"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

type Step = { key: string; label: string; image: string; note: string };

const INK = "#0D1F1B";
const LIME = "#CFF26E";

/** Seven screens from search to "you're going". Step through them like a real booking. */
export default function BookingFlow({ steps }: { steps: Step[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduced = useReducedMotion();
  const s = steps[i];
  const last = i === steps.length - 1;

  const go = (n: number) => { setDir(n > i ? 1 : -1); setI(n); };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
      <div className="flex flex-col gap-6">
        {/* stepper */}
        <ol className="flex flex-wrap gap-2" aria-label="Booking steps">
          {steps.map((x, k) => (
            <li key={x.key}>
              <button
                onClick={() => go(k)}
                aria-current={k === i ? "step" : undefined}
                className="flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-body-sm transition-all duration-300"
                style={k === i ? { backgroundColor: INK, borderColor: INK, color: "#fff" } : k < i ? { backgroundColor: LIME, borderColor: LIME, color: INK } : { borderColor: "var(--color-line)" }}
              >
                <span className="flex size-6 items-center justify-center rounded-full font-mono text-[11px]" style={{ backgroundColor: k === i ? LIME : k < i ? INK : "transparent", color: k === i ? INK : k < i ? LIME : undefined }}>{k + 1}</span>
                {x.label}
              </button>
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={s.key} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -10 }} transition={{ duration: 0.25 }} className="flex flex-col gap-2">
            <span className="font-mono text-caption text-muted">STEP {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
            <p className="max-w-[460px] font-serif text-serif leading-[1.15]">{s.note}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3">
          <button onClick={() => go(Math.max(0, i - 1))} disabled={i === 0} aria-label="Previous step" className="flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-ink disabled:opacity-30">
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => (last ? go(0) : go(i + 1))}
            className="flex items-center gap-2 rounded-full px-6 text-button font-semibold transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
            style={{ backgroundColor: LIME, color: INK }}
          >
            {last ? <><RotateCcw size={16} /> Book another</> : <>Continue <ChevronRight size={16} /></>}
          </button>
        </div>
      </div>

      {/* phone */}
      <div className="mx-auto w-[280px] rounded-[44px] border-[9px] p-0 shadow-[0_30px_60px_rgba(13,31,27,0.25)]" style={{ borderColor: INK, backgroundColor: INK }}>
        <div className="relative aspect-[412/930] overflow-hidden rounded-[35px] bg-[#EFF2EE]">
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={s.key}
              custom={dir}
              className="absolute inset-0"
              initial={{ x: reduced ? 0 : `${dir * 100}%`, opacity: reduced ? 0 : 1 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: reduced ? 0 : `${dir * -30}%`, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <Image src={s.image} alt={`Ghuri booking step ${i + 1}: ${s.label}`} fill sizes="262px" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          {last && !reduced && <Confetti key={`c-${i}`} />}
        </div>
      </div>
    </div>
  );
}

/** A small burst of lime and ink confetti on the confirmation step. Fixed positions, so it renders the same every time. */
function Confetti() {
  const bits = [8, 18, 30, 42, 55, 66, 78, 90, 12, 36, 60, 84];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((x, n) => (
        <motion.span
          key={n}
          className="absolute top-0 h-2.5 w-1.5 rounded-sm"
          style={{ left: `${x}%`, backgroundColor: n % 3 === 0 ? "#CFF26E" : n % 3 === 1 ? "#6EE7D8" : "#A78BFA" }}
          initial={{ y: -20, rotate: 0, opacity: 1 }}
          animate={{ y: 420 + (n % 4) * 60, rotate: 180 + n * 40, opacity: 0 }}
          transition={{ duration: 1.6 + (n % 3) * 0.3, delay: (n % 5) * 0.06, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
