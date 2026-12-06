"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";

type Shot = { src: string; alt: string };

/** A strip of Dribbble-style shots you can fling sideways. */
export default function ShotStrip({ shots }: { shots: Shot[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  return (
    <div ref={wrap} className="-mx-6 overflow-hidden px-6 sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16">
      <motion.div drag="x" dragConstraints={wrap} dragElastic={0.12} className="flex w-max cursor-grab gap-5 active:cursor-grabbing">
        {shots.map((s, i) => (
          <motion.div
            key={s.src}
            whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative aspect-[4/3] w-[300px] shrink-0 overflow-hidden rounded-xl sm:w-[460px]"
          >
            <Image src={s.src} alt={s.alt} fill sizes="460px" draggable={false} className="pointer-events-none object-cover" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
