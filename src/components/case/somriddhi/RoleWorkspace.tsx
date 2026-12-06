"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Role = { key: string; name: string; initials: string; tint: string; where: string; image: string; menu: string[]; needs: string };

/** Pick a role: the browser window, its sidebar and the needs card all swap to that person's workspace. */
export default function RoleWorkspace({ roles }: { roles: Role[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const r = roles[i];

  return (
    <div className="flex flex-col gap-6">
      <div role="tablist" aria-label="Roles" className="flex gap-3 overflow-x-auto pb-1">
        {roles.map((x, k) => (
          <button
            key={x.key}
            role="tab"
            aria-selected={k === i}
            aria-controls="role-panel"
            onClick={() => setI(k)}
            className={`group flex shrink-0 items-center gap-3 rounded-full border py-2 pl-2 pr-5 transition-all duration-300 ${k === i ? "border-[#05152B] bg-[#05152B] text-white" : "border-line bg-surface hover:border-ink"}`}
          >
            <span className="flex size-9 items-center justify-center rounded-full font-mono text-micro text-ink transition-transform duration-300 group-hover:rotate-12" style={{ backgroundColor: x.tint }}>
              {x.initials}
            </span>
            <span className="text-button font-medium">{x.name}</span>
          </button>
        ))}
      </div>

      <div id="role-panel" role="tabpanel" className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* browser window */}
        <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="size-2.5 rounded-full bg-[#FF5F57]" /><span className="size-2.5 rounded-full bg-[#FEBC2E]" /><span className="size-2.5 rounded-full bg-[#28C840]" />
            <span className="ml-3 truncate rounded-full bg-bg px-3 py-1 font-mono text-micro text-muted">somriddhi.com/{r.key === "learner" ? "" : r.key}</span>
          </div>
          <div className="relative aspect-[16/10] bg-[#F0F3F9]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={r.key}
                className="absolute inset-0"
                initial={{ opacity: 0, x: reduced ? 0 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduced ? 0 : -40 }}
                transition={{ type: "spring", stiffness: 240, damping: 28 }}
              >
                <Image src={r.image} alt={`Somriddhi ${r.name} workspace`} fill sizes="(min-width: 1024px) 820px, 100vw" className="object-cover object-top" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={r.key}
            initial={{ opacity: 0, y: reduced ? 0 : 16, rotate: reduced ? 0 : 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -10 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="flex flex-col gap-5 rounded-xl p-7"
            style={{ backgroundColor: r.tint }}
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-caption text-muted">{r.where.toUpperCase()}</span>
              <h3 className="text-h3 font-medium">{r.name}</h3>
            </div>
            <div className="flex flex-col gap-2 rounded-lg bg-surface p-5">
              <span className="font-mono text-caption text-muted">NEEDS TO</span>
              <p className="text-body">{r.needs}</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-caption text-muted">THEIR SIDEBAR</span>
              <ul className="flex flex-wrap gap-2">
                {r.menu.map((m, n) => (
                  <motion.li
                    key={m}
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + n * 0.05 }}
                    className="rounded-full bg-surface/70 px-3 py-1 text-body-sm"
                  >
                    {m}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
