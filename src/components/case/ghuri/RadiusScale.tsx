"use client";

import { useState } from "react";
import { motion } from "motion/react";

type R = { key: string; label: string; r: number };

/** One shape, four radii. The bigger and more photographic the surface, the rounder it gets. */
export default function RadiusScale({ radii, photo }: { radii: R[]; photo: string }) {
  const [i, setI] = useState(2);
  const r = radii[i];
  const isPill = r.r > 100;

  return (
    <div className="grid gap-8 rounded-xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
      <div className="flex flex-col gap-5">
        <span className="font-mono text-caption text-muted">RADIUS FOLLOWS HIERARCHY</span>
        <input
          type="range"
          min={0}
          max={radii.length - 1}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-label="Surface type"
          aria-valuetext={`${r.label}, ${isPill ? "pill" : `${r.r}px`}`}
          className="w-full accent-[#0D1F1B]"
        />
        <div className="grid grid-cols-4 gap-2">
          {radii.map((x, k) => (
            <button key={x.key} onClick={() => setI(k)} className={`flex flex-col gap-1 rounded-md p-2 text-left transition-colors duration-300 ${k === i ? "bg-[#EAF8C4]" : "hover:bg-bg"}`}>
              <span className="font-mono text-label">{x.r > 100 ? "pill" : x.r}</span>
              <span className="text-[12px] leading-tight text-muted">{x.label}</span>
            </button>
          ))}
        </div>
        <p className="text-body-sm text-muted">Shadows are rare. Contrast between mist, white and ink does the layering.</p>
      </div>
      <div className="flex h-[260px] items-center justify-center rounded-lg bg-[#EFF2EE]">
        <motion.div
          animate={{ borderRadius: isPill ? 999 : r.r, width: isPill ? 220 : r.key === "tile" ? 200 : r.key === "card" ? 260 : 300, height: isPill ? 64 : r.key === "tile" ? 64 : r.key === "card" ? 150 : 210 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="relative flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: r.key === "photo" ? "#0D1F1B" : r.key === "pill" ? "#CFF26E" : "#FFFFFF", border: r.key === "tile" ? "1px solid #DDE3DE" : undefined }}
        >
          {r.key === "photo" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" className="absolute inset-0 size-full object-cover" />
          )}
          <span className={`relative text-body-sm font-medium ${r.key === "photo" ? "rounded-full bg-white/25 px-3 py-1 text-white backdrop-blur-md" : "text-[#0D1F1B]"}`}>
            {r.key === "tile" ? "Search places, stays…" : r.key === "card" ? "Card on mist" : r.key === "photo" ? "Cox's Bazar" : "Book all"}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
