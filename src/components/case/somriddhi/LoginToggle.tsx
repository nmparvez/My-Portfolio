"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** Flip the switch: the same homepage, before and after you log in. */
export default function LoginToggle({ before, after }: { before: string; after: string }) {
  const [on, setOn] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn((v) => !v)}
          className="flex items-center gap-3 rounded-full border border-line bg-surface py-2 pl-2 pr-5"
        >
          <span className={`relative flex h-8 w-14 items-center rounded-full p-1 transition-colors duration-300 ${on ? "bg-[#EC7323]" : "bg-[#D7DFE9]"}`}>
            <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={`size-6 rounded-full bg-white shadow ${on ? "ml-auto" : ""}`} />
          </span>
          <span className="text-button font-medium">{on ? "Logged in as Nadim" : "Logged out"}</span>
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={String(on)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="font-mono text-label text-muted">
            {on ? "“CONTINUE YOUR LEARNING” APPEARS RIGHT UNDER THE HERO" : "THE PAGE SELLS: SEARCH, PROOF, PARTNERS"}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 rounded-full bg-bg px-3 py-1 font-mono text-micro text-muted">somriddhi.com</span>
        </div>
        <div className="relative aspect-[1440/1500]">
          <AnimatePresence initial={false}>
            <motion.div
              key={String(on)}
              className="absolute inset-0"
              initial={{ opacity: 0, clipPath: reduced ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src={on ? after : before} alt={on ? "Somriddhi homepage when logged in, with Continue your learning" : "Somriddhi homepage before login"} fill sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover object-top" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
