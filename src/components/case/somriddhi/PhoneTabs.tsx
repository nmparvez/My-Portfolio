"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { caseIcons } from "@/components/case/icons";

type Tab = { key: string; label: string; icon: string; image: string; h: number; w?: number };

/** A real phone you can use: tap the tab bar, scroll inside the screen. */
export default function PhoneTabs({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const t = tabs[i];

  return (
    <div className="mx-auto flex w-[300px] flex-col rounded-[44px] border-[10px] border-[#05152B] bg-[#05152B] shadow-[0_30px_60px_rgba(5,21,43,0.25)]">
      <div className="relative h-[540px] overflow-hidden rounded-t-[34px] bg-white">
        <span className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#05152B]" aria-hidden />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={t.key}
            className="absolute inset-0 overflow-y-auto overscroll-contain [scrollbar-width:none]"
            initial={{ opacity: 0, y: reduced ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            tabIndex={0}
            aria-label={`${t.label} screen, scrollable`}
          >
            <Image src={t.image} alt={`Somriddhi app — ${t.label}`} width={t.w ?? 412} height={t.h} sizes="280px" className="h-auto w-full" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div role="tablist" aria-label="App tabs" className="grid grid-cols-5 rounded-b-[34px] bg-white px-1 pb-4 pt-2">
        {tabs.map((x, k) => {
          const Icon = caseIcons[x.icon];
          const on = k === i;
          return (
            <button key={x.key} role="tab" aria-selected={on} onClick={() => setI(k)} className="relative flex flex-col items-center gap-1 py-1.5">
              {on && <motion.span layoutId="phone-tab" className="absolute -top-2 h-1 w-6 rounded-full bg-[#EC7323]" transition={{ type: "spring", stiffness: 500, damping: 30 }} />}
              {Icon && <Icon size={19} className={on ? "text-[#EC7323]" : "text-[#8897AE]"} strokeWidth={on ? 2.2 : 1.75} />}
              <span className={`text-[10px] ${on ? "font-medium text-[#EC7323]" : "text-[#8897AE]"}`}>{x.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
