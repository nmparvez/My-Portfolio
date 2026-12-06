"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

type Group = { title: string; tint: string; notes: string[] };

const tilts = [-3, 2, -1.5, 2.5, -2, 1.5];

/** A research wall of sticky notes — each note can be dragged around the board. */
export default function AffinityBoard({ groups }: { groups: Group[] }) {
  const board = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  return (
    <div ref={board} className="relative grid gap-6 rounded-xl border border-dashed border-line bg-[repeating-linear-gradient(0deg,transparent,transparent_31px,#ECECE7_32px)] p-6 sm:grid-cols-2 lg:p-10">
      <span className="absolute -top-3 right-6 rounded-full bg-ink px-3 py-1 font-mono text-micro text-white">DRAG THE NOTES</span>
      {groups.map((g, gi) => (
        <div key={g.title} className="flex flex-col gap-4">
          <h3 className="font-mono text-label text-muted">{g.title.toUpperCase()}</h3>
          <div className="flex flex-wrap gap-4">
            {g.notes.map((n, ni) => (
              <motion.div
                key={n}
                drag={!reduced}
                dragConstraints={board}
                dragElastic={0.15}
                whileDrag={{ scale: 1.08, rotate: 0, zIndex: 20, boxShadow: "0 18px 40px rgba(0,0,0,0.15)" }}
                whileHover={reduced ? undefined : { scale: 1.04, rotate: 0 }}
                initial={{ rotate: tilts.at((gi * 3 + ni) % tilts.length) }}
                className="relative w-[150px] cursor-grab select-none p-4 text-body-sm font-medium shadow-[0_6px_14px_rgba(0,0,0,0.08)] active:cursor-grabbing"
                style={{ backgroundColor: g.tint }}
              >
                <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 rotate-2 bg-white/60" />
                {n}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
