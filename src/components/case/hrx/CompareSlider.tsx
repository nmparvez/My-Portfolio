"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/** Drag the handle (or use arrow keys) to wipe between the old and the new dashboard. */
export default function CompareSlider({ before, after, beforeAlt, afterAlt, ratio = "1440/1413" }: { before: string; after: string; beforeAlt: string; afterAlt: string; ratio?: string }) {
  const [pos, setPos] = useState(50);
  const [hinted, setHinted] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const move = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
    setHinted(true);
  }, []);

  return (
    <div
      ref={box}
      className="relative select-none overflow-hidden rounded-xl border border-line bg-[#0F172A] shadow-card"
      style={{ aspectRatio: ratio, touchAction: "pan-y" }}
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => { if (e.buttons === 1) move(e.clientX); }}
    >
      <Image src={after} alt={afterAlt} fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="pointer-events-none object-cover object-top" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill priority sizes="(min-width: 1024px) 1150px, 100vw" className="pointer-events-none object-cover object-top" />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 font-mono text-micro text-white">BEFORE</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#1B71AE] px-3 py-1 font-mono text-micro text-white">AFTER</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${pos}%` }} />
      <motion.button
        role="slider"
        aria-label="Compare old and new dashboard"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
          if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
        }}
        animate={!hinted && !reduced ? { x: ["-50%", "-30%", "-70%", "-50%"] } : { x: "-50%" }}
        transition={!hinted && !reduced ? { duration: 2.4, repeat: Infinity, repeatDelay: 1.2 } : { duration: 0 }}
        className="absolute top-1/2 -mt-6 flex size-12 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-[#1B71AE] font-mono text-label text-white shadow-lg"
        style={{ left: `${pos}%` }}
      >
        ⇆
      </motion.button>
    </div>
  );
}
