"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/** A large diagram you can drag around inside a frame (desktop and touch). */
export default function PanImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return (
    <div ref={frame} className="relative h-[420px] overflow-hidden rounded-xl border border-line bg-[#F7F9FB] sm:h-[520px]">
      <span className="absolute right-4 top-4 z-10 rounded-full bg-ink px-3 py-1 font-mono text-micro text-white">DRAG TO EXPLORE</span>
      <motion.div
        drag={!reduced}
        dragConstraints={frame}
        dragElastic={0.08}
        className="absolute left-0 top-0 cursor-grab active:cursor-grabbing"
        style={{ width: width * 1.25, height: height * 1.25 }}
      >
        <Image src={src} alt={alt} fill sizes="1750px" className="pointer-events-none select-none object-contain" draggable={false} />
      </motion.div>
    </div>
  );
}
