"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Moon, Sun, Columns2 } from "lucide-react";

type Mode = "both" | "light" | "dark";

/** The light and dark dashboards side by side. Pick one to spotlight it; the other steps back. */
export default function ThemeToggle({ image }: { image: string }) {
  const [mode, setMode] = useState<Mode>("both");
  const opts: { k: Mode; label: string; Icon: typeof Sun }[] = [
    { k: "both", label: "Both", Icon: Columns2 },
    { k: "light", label: "Light", Icon: Sun },
    { k: "dark", label: "Dark", Icon: Moon },
  ];
  // The dark screen sits on the left half of the image, the light one on the right.
  const dimLeft = mode === "light";
  const dimRight = mode === "dark";

  return (
    <div className="flex flex-col gap-6">
      <div role="radiogroup" aria-label="Theme to spotlight" className="relative inline-flex w-fit rounded-full bg-[#EEF1F6] p-1">
        {opts.map(({ k, label, Icon }) => (
          <button key={k} role="radio" aria-checked={mode === k} onClick={() => setMode(k)} className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2 text-button font-medium transition-colors ${mode === k ? "text-white" : "text-ink"}`}>
            {mode === k && <motion.span layoutId="theme-pill" className="absolute inset-0 -z-10 rounded-full" style={{ backgroundColor: k === "dark" ? "#0F172A" : "#1B71AE" }} transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>
      <div className="relative aspect-[2160/860] overflow-hidden rounded-xl bg-[#3A3A3A] shadow-card">
        <motion.div className="absolute inset-0" animate={{ scale: mode === "both" ? 1 : 1.04 }} transition={{ type: "spring", stiffness: 140, damping: 22 }} style={{ transformOrigin: mode === "dark" ? "25% 50%" : mode === "light" ? "75% 50%" : "50% 50%" }}>
          <Image src={image} alt="HRX dashboard in dark theme (left) and light theme (right)" fill sizes="(min-width: 1024px) 1150px, 100vw" className="object-cover" />
          <motion.span aria-hidden className="absolute inset-y-0 left-0 w-1/2 bg-[#2A2A2A]" animate={{ opacity: dimLeft ? 0.75 : 0 }} transition={{ duration: 0.4 }} />
          <motion.span aria-hidden className="absolute inset-y-0 right-0 w-1/2 bg-[#2A2A2A]" animate={{ opacity: dimRight ? 0.75 : 0 }} transition={{ duration: 0.4 }} />
        </motion.div>
        <span className="absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-1 font-mono text-micro text-white">DARK</span>
        <span className="absolute bottom-4 right-4 rounded-full bg-white px-3 py-1 font-mono text-micro text-[#0F172A]">LIGHT</span>
      </div>
      <p className="text-body-sm text-muted">Both themes come from the same colour roles: surface, text greys, brand blue and the four status colours. Only the values change.</p>
    </div>
  );
}
