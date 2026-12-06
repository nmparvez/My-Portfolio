"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ShoppingCart } from "lucide-react";

type Q = { q: string; a: string; box: { x: number; y: number; w: number; h: number } };

/**
 * "Before you pay" — tick a learner's doubt and the course page scrolls to the part that answers it.
 * Answer all five and checkout unlocks.
 */
export default function PayChecklist({ questions, image }: { questions: Q[]; image: string }) {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const reduced = useReducedMotion();
  const q = questions[active];
  const confidence = Math.round((done.length / questions.length) * 100);
  const ready = done.length === questions.length;
  const centre = q.box.y + q.box.h / 2;

  const pick = (i: number) => {
    setActive(i);
    setDone((d) => (d.includes(i) ? d : [...d, i]));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col gap-3">
        {questions.map((x, i) => {
          const isDone = done.includes(i);
          return (
            <button
              key={x.q}
              onClick={() => pick(i)}
              aria-pressed={i === active}
              className={`group flex items-center gap-4 rounded-lg border p-4 text-left transition-all duration-300 ${i === active ? "border-[#EC7323] bg-[#FEF7EE]" : "border-line bg-surface hover:border-ink"}`}
            >
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${isDone ? "border-[#EC7323] bg-[#EC7323] text-white" : "border-line text-transparent group-hover:border-ink"}`}>
                <Check size={16} strokeWidth={2.5} />
              </span>
              <span className="text-h4 font-medium">{x.q}</span>
            </button>
          );
        })}

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active}
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-lg bg-surface p-5 text-body text-muted"
          >
            <span className="font-mono text-caption text-[#DD5A19]">ANSWERED BY THE PAGE · </span>
            {q.a}
          </motion.p>
        </AnimatePresence>

        <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
          <div className="flex items-center justify-between font-mono text-caption">
            <span className="text-muted">CONFIDENCE TO BUY</span>
            <span>{confidence}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#F0F3F9]">
            <motion.div className="h-full rounded-full bg-[#EC7323]" animate={{ width: `${confidence}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
          </div>
          <motion.button
            disabled={!ready}
            animate={ready && !reduced ? { scale: [1, 1.06, 1] } : { scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#05152B] px-5 py-3 text-button font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ShoppingCart size={16} /> {ready ? "Ready to checkout" : `Answer ${questions.length - done.length} more`}
          </motion.button>
        </div>
      </div>

      {/* the real course page, scrolled to the answer */}
      <div className="relative h-[520px] overflow-hidden rounded-xl border border-line bg-surface shadow-card lg:h-auto lg:min-h-[560px]">
        <motion.div
          className="absolute inset-x-0 top-1/2"
          animate={{ y: `-${centre}%` }}
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 18 }}
        >
          <div className="relative aspect-[1440/2496] w-full">
            <Image src={image} alt="Somriddhi course details page" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
            <motion.span
              aria-hidden
              className="absolute rounded-md border-2 border-[#EC7323] bg-[#EC7323]/10"
              animate={{ left: `${q.box.x}%`, top: `${q.box.y}%`, width: `${q.box.w}%`, height: `${q.box.h}%` }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}
            >
              <span className="absolute -right-2 -top-2 flex size-5 motion-safe:animate-ping rounded-full bg-[#EC7323]/50" />
              <span className="absolute -right-2 -top-2 size-5 rounded-full bg-[#EC7323]" />
            </motion.span>
          </div>
        </motion.div>
        <span className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-surface to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface to-transparent" />
      </div>
    </div>
  );
}
