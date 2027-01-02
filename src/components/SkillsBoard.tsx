"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search, Network, PenTool, BadgeCheck, type LucideIcon } from "lucide-react";
import type { SkillPhase } from "@/data/site";

const ICONS: Record<SkillPhase["icon"], LucideIcon> = {
  search: Search,
  network: Network,
  pen: PenTool,
  check: BadgeCheck,
};

export function SkillPhases({ phases }: { phases: SkillPhase[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col gap-6">
      {/* Flow rail: one dot per phase, lights up with the card you're on */}
      <div className="relative hidden lg:block" aria-hidden>
        <div className="absolute inset-x-[12.5%] top-1/2 h-px -translate-y-1/2 border-t border-dashed border-line" />
        <motion.div
          className="absolute left-[12.5%] top-1/2 h-px -translate-y-1/2 bg-accent"
          animate={{ width: active === null ? "0%" : `${(active / (phases.length - 1)) * 75}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        />
        <div className="relative grid grid-cols-4">
          {phases.map((p, i) => (
            <div key={p.title} className="flex justify-center">
              <motion.span
                className="size-3 rounded-full border-2"
                animate={{
                  backgroundColor: active !== null && i <= active ? "var(--color-accent)" : "var(--color-bg)",
                  borderColor: active !== null && i <= active ? "var(--color-accent)" : "var(--color-line)",
                  scale: active === i ? 1.35 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {phases.map((p, i) => {
          const Icon = ICONS[p.icon];
          const on = active === i;
          return (
            <motion.article
              key={p.title}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              tabIndex={0}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              animate={{ y: on && !reduce ? -6 : 0 }}
              className={`group relative flex flex-col gap-5 overflow-hidden rounded-xl border bg-surface p-6 outline-none transition-[border-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-accent ${
                on ? "border-ink shadow-[0_18px_40px_-24px_rgba(17,17,17,0.35)]" : "border-line"
              }`}
            >
              {/* big ghost number */}
              <span
                aria-hidden
                className={`pointer-events-none absolute -right-1 -top-5 font-serif text-[104px] italic leading-none transition-colors duration-300 ${
                  on ? "text-accent/15" : "text-ink/[0.04]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative flex items-center gap-3">
                <motion.span
                  className={`flex size-11 items-center justify-center rounded-full transition-colors duration-300 ${
                    on ? "bg-accent text-white" : "bg-accent-subtle text-accent"
                  }`}
                  animate={{ rotate: on && !reduce ? -8 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  <Icon className="size-5" strokeWidth={1.8} aria-hidden />
                </motion.span>
                <span className="font-mono text-caption text-muted">
                  {p.items.length} SKILLS
                </span>
              </div>

              <div className="relative flex flex-col gap-1.5">
                <h3 className="text-[26px] font-medium leading-tight tracking-[-0.02em]">{p.title}</h3>
                <p className="text-body-sm text-muted">{p.blurb}</p>
              </div>

              <ul className="relative flex flex-wrap gap-2">
                {p.items.map((s, j) => {
                  const ai = s.startsWith("AI");
                  return (
                    <motion.li
                      key={s}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.08 + j * 0.04, duration: 0.3 }}
                      whileHover={reduce ? undefined : { y: -2, rotate: j % 2 ? 1.5 : -1.5 }}
                      className={`cursor-default rounded-full px-3 py-1.5 text-body-sm ${
                        ai
                          ? "bg-ink text-white"
                          : on
                            ? "bg-accent-subtle text-ink"
                            : "bg-soft text-ink"
                      } transition-colors duration-300`}
                    >
                      {ai && <span className="mr-1 text-accent" aria-hidden>✦</span>}
                      {s}
                    </motion.li>
                  );
                })}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export function AreaMarquee({ areas }: { areas: string[] }) {
  const half = Math.ceil(areas.length / 2);
  const rows = [areas.slice(0, half), areas.slice(half).concat(areas.slice(0, 2))];

  return (
    <div
      className="flex flex-col gap-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      aria-label={`Product areas: ${areas.join(", ")}`}
      role="img"
    >
      {rows.map((row, r) => (
        <div key={r} className="group flex overflow-hidden">
          <div
            className="flex w-max shrink-0 gap-3 pr-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
            style={{ animation: `marquee ${34 + r * 6}s linear infinite ${r ? "reverse" : ""}` }}
          >
            {[...row, ...row, ...row, ...row].map((a, i) => (
              <span
                key={i}
                aria-hidden
                className={
                  i % 3 === 1
                    ? "whitespace-nowrap rounded-full border border-accent/40 bg-accent-subtle px-6 py-3 font-serif text-[28px] italic leading-none text-accent sm:text-[36px]"
                    : "whitespace-nowrap rounded-full border border-line bg-surface px-6 py-3 text-[22px] font-medium leading-none tracking-[-0.02em] sm:text-[28px]"
                }
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
