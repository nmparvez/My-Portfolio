"use client";

import { useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef } from "react";

const BLUE = "#1B71AE";

function Toggle({ after, setAfter }: { after: boolean; setAfter: (v: boolean) => void }) {
  const uid = useId();
  return (
    <div role="tablist" aria-label="Before or after" className="relative inline-flex rounded-full bg-[#EEF1F6] p-1">
      {["Before", "After"].map((l, i) => {
        const on = (i === 1) === after;
        return (
          <button key={l} role="tab" aria-selected={on} onClick={() => setAfter(i === 1)} className={`relative z-10 rounded-full px-4 py-1.5 text-body-sm font-medium transition-colors ${on ? "text-white" : "text-ink"}`}>
            {on && <motion.span layoutId={`${uid}-pill`} className="absolute inset-0 -z-10 rounded-full" style={{ backgroundColor: i === 1 ? BLUE : "#0F172A" }} transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
            {l}
          </button>
        );
      })}
    </div>
  );
}

/** Typography: four fonts and odd sizes → two fonts and a short, named scale. */
export function TypeCompare({ before, after }: { before: { fonts: string[]; sizes: number[]; weights: string[] }; after: { fonts: string[]; scale: { name: string; size: number; weight: number }[]; weights: string[] } }) {
  const [isAfter, setAfter] = useState(false);
  const reduced = useReducedMotion();
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-caption text-muted">TYPOGRAPHY</span>
        <Toggle after={isAfter} setAfter={setAfter} />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {!isAfter ? (
          <motion.div key="b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {before.fonts.map((f) => <span key={f} className="rounded-full bg-[#0F172A] px-3 py-1 text-body-sm text-white" style={{ fontFamily: `${f}, sans-serif` }}>{f}</span>)}
            </div>
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
              {before.sizes.map((s, i) => (
                <motion.span key={s} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="leading-none" style={{ fontSize: s, color: s % 1 ? "#E5484D" : "#2D3643" }}>
                  {s}
                </motion.span>
              ))}
            </div>
            <p className="text-body-sm text-muted">12 sizes and 5 weights. The red ones are fractional, left over from frames that were scaled instead of rebuilt.</p>
          </motion.div>
        ) : (
          <motion.div key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {after.fonts.map((f) => <span key={f} className="rounded-full px-3 py-1 text-body-sm text-white" style={{ backgroundColor: BLUE }}>{f}</span>)}
            </div>
            {after.scale.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, x: reduced ? 0 : -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-baseline justify-between gap-4 border-t border-line pt-2">
                <span style={{ fontSize: Math.min(t.size, 28), fontWeight: t.weight, color: "#2D3643" }}>{t.name}</span>
                <span className="shrink-0 font-mono text-micro text-muted">{t.size} · {t.weight}</span>
              </motion.div>
            ))}
            <p className="text-body-sm text-muted">Every size whole, every text layer on a named style (86%, up from 0).</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Spacing and radius: many odd values → a short scale. */
export function SpacingCompare({ data }: { data: { before: number[]; after: number[]; radiiBefore: number[]; radiiAfter: number[] } }) {
  const [isAfter, setAfter] = useState(false);
  const vals = isAfter ? data.after : data.before;
  const radii = isAfter ? data.radiiAfter : data.radiiBefore;
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-caption text-muted">SPACING & RADIUS</span>
        <Toggle after={isAfter} setAfter={setAfter} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-body-sm font-medium">{isAfter ? "23 spacing values, all whole" : "46 spacing values"}</span>
        <div className="flex min-h-[92px] flex-wrap items-end gap-1">
          {vals.filter((v) => v > 0).map((v) => (
            <motion.span key={`${isAfter}-${v}`} layout initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} className="w-3 origin-bottom rounded-sm" title={`${v}px`} style={{ height: Math.max(4, v), backgroundColor: v % 1 ? "#E5484D" : isAfter ? BLUE : "#8897AE" }} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-body-sm font-medium">{isAfter ? "7 corner radii" : "12 corner radii"}</span>
        <div className="flex flex-wrap gap-2">
          {radii.map((r) => (
            <motion.span key={`${isAfter}-r${r}`} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex size-11 items-center justify-center border-2 font-mono text-[10px]" style={{ borderRadius: Math.min(r, 22), borderColor: r % 1 ? "#E5484D" : isAfter ? BLUE : "#8897AE" }}>
              {r}
            </motion.span>
          ))}
        </div>
      </div>
      <p className="text-body-sm text-muted">{isAfter ? "Half as many values, no fractions, most of them 4, 8, 12 and 20." : "Red values are fractional: 6.8, 12.7, 25.4… a sign of elements nudged by eye."}</p>
    </div>
  );
}

type Sw = { hex: string; role: string };

/** Colour: ten colours with overlapping jobs → neutrals, one brand blue and four meanings. */
export function ColorCompare({ before, after, whiteShare }: { before: Sw[]; after: { neutral: Sw[]; brand: Sw[]; semantic: Sw[] }; whiteShare: number }) {
  const [isAfter, setAfter] = useState(false);
  const [hover, setHover] = useState<Sw | null>(null);
  const groups = isAfter ? [{ n: "NEUTRAL", s: after.neutral }, { n: "BRAND", s: after.brand }, { n: "MEANING", s: after.semantic }] : [{ n: "USED ON SCREEN", s: before }];
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-caption text-muted">COLOUR</span>
        <Toggle after={isAfter} setAfter={(v) => { setAfter(v); setHover(null); }} />
      </div>
      {groups.map((g) => (
        <div key={g.n} className="flex flex-col gap-2">
          <span className="font-mono text-micro text-muted">{g.n}</span>
          <div className="flex flex-wrap gap-2">
            {g.s.map((c) => (
              <button key={c.hex + c.role} onMouseEnter={() => setHover(c)} onFocus={() => setHover(c)} onClick={() => setHover(c)} className="size-11 rounded-lg border border-line transition-transform duration-300 hover:-translate-y-1" style={{ backgroundColor: c.hex }} aria-label={`${c.hex}: ${c.role}`} />
            ))}
          </div>
        </div>
      ))}
      <div className="min-h-[48px] rounded-lg bg-bg p-3 text-body-sm">
        {hover ? <><span className="font-mono">{hover.hex}</span> · {hover.role}</> : isAfter ? "Hover a swatch. Each colour now has exactly one job." : `Hover a swatch. Teal did three jobs at once, and ${whiteShare}% of text was pure white.`}
      </div>
    </div>
  );
}

/** Animated before → after bars for system adoption. */
export function SystemMeters({ items }: { items: { label: string; before: number; after: number; unit: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();
  return (
    <div ref={ref} className="grid gap-5 md:grid-cols-3">
      {items.map((m, i) => (
        <div key={m.label} className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6">
          <span className="text-h4 font-medium">{m.label}</span>
          {[{ k: "Before", v: m.before, c: "#8897AE" }, { k: "After", v: m.after, c: BLUE }].map((b) => (
            <div key={b.k} className="flex flex-col gap-1.5">
              <div className="flex justify-between font-mono text-caption"><span className="text-muted">{b.k.toUpperCase()}</span><span>{b.v}{m.unit}</span></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-[#EEF1F6]">
                <motion.div className="h-full rounded-full" style={{ backgroundColor: b.c }} initial={{ width: 0 }} animate={{ width: inView ? `${Math.max(b.v, 1.5)}%` : 0 }} transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : i * 0.1 + (b.k === "After" ? 0.3 : 0), ease: [0.16, 1, 0.3, 1] }} />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
