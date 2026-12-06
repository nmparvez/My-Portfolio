"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const DEFAULT_WORDS = [
  { text: "সমৃদ্ধি", lang: "bn", note: "BANGLA" },
  { text: "Somriddhi", lang: "en", note: "SAY IT" },
  { text: "prosperity", lang: "en", note: "MEANS" },
];

/** The product name cycles: Bangla → transliteration → meaning. A tiny lesson in the hero. */
type Word = { text: string; lang: string; note: string };

export default function BanglaWord({ words = DEFAULT_WORDS, accent = "#EC7323", accentText = "#FFFFFF" }: { words?: Word[]; accent?: string; accentText?: string }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [reduced, words.length]);

  const w = words[i];

  return (
    <span className="inline-flex items-center gap-3 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-5">
      <span className="rounded-full px-2.5 py-1 font-mono text-micro" style={{ backgroundColor: accent, color: accentText }}>{w.note}</span>
      <span className="relative inline-grid h-[1.6em] min-w-[7.5ch] items-center overflow-hidden text-h4 font-medium" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={w.text}
            lang={w.lang}
            initial={{ y: reduced ? 0 : "100%", opacity: 0, filter: reduced ? "none" : "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: reduced ? 0 : "-100%", opacity: 0, filter: reduced ? "none" : "blur(6px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-1 row-start-1 whitespace-nowrap"
          >
            {w.text}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
