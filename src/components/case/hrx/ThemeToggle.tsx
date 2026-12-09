"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

/** Flip the real dashboard between its light and dark themes. */
export default function ThemeToggle({ light, dark }: { light: string; dark: string }) {
  const [isDark, setDark] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <button
        role="switch"
        aria-checked={isDark}
        onClick={() => setDark((v) => !v)}
        className="flex w-fit items-center gap-3 rounded-full border border-line bg-surface py-2 pl-2 pr-5"
      >
        <span className={`relative flex h-8 w-14 items-center rounded-full p-1 transition-colors duration-300 ${isDark ? "bg-[#0F172A]" : "bg-[#D7DFE9]"}`}>
          <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className={`flex size-6 items-center justify-center rounded-full bg-white shadow ${isDark ? "ml-auto" : ""}`}>
            {isDark ? <Moon size={13} /> : <Sun size={13} />}
          </motion.span>
        </span>
        <span className="text-button font-medium">{isDark ? "Dark theme" : "Light theme"}</span>
      </button>
      <div className="relative aspect-[1440/1413] overflow-hidden rounded-xl border border-line shadow-card">
        <AnimatePresence initial={false}>
          <motion.div key={String(isDark)} className="absolute inset-0" initial={{ clipPath: "circle(0% at 8% 4%)" }} animate={{ clipPath: "circle(150% at 8% 4%)" }} exit={{ opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <Image src={isDark ? dark : light} alt={`HRX dashboard, ${isDark ? "dark" : "light"} theme`} fill sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover object-top" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
