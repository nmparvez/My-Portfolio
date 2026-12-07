"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff } from "lucide-react";

type Pin = { n: number; x: number; y: number; w: number; h: number; en: string; bn: string };

const ORANGE = "#F15A29";

/** Design on the left, the real app on the right. Spot the differences, then reveal my QA notes. */
export default function QaSpotter({ design, production, pins }: { design: string; production: string; pins: Pin[] }) {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const a = pins.find((p) => p.n === active);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={() => { setShow((v) => !v); setActive(show ? null : 1); }}
          className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
          style={{ backgroundColor: show ? "#1D2A5B" : ORANGE }}
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />} {show ? "Hide my QA notes" : "Spot the 3 differences, then reveal"}
        </button>
        <span className="font-mono text-label text-muted">REAL QA PAGE · HOME SCREEN</span>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1fr_1fr] md:items-start">
        <figure className="flex flex-col gap-3">
          <figcaption className="font-mono text-caption text-muted">DESIGN</figcaption>
          <div className="relative aspect-[353/710] overflow-hidden rounded-xl bg-[#EEF0F6]">
            <Image src={design} alt="DigiGO home screen location prompt as designed" fill sizes="320px" className="object-cover" />
          </div>
        </figure>
        <figure className="flex flex-col gap-3">
          <figcaption className="font-mono text-caption text-muted">PRODUCTION APP</figcaption>
          <div className="relative aspect-[432/960] overflow-hidden rounded-xl bg-[#EEF0F6]">
            <Image src={production} alt="The same screen in the production Android app" fill sizes="320px" className="object-cover" />
            <AnimatePresence>
              {show && pins.map((p, k) => (
                <motion.button
                  key={p.n}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: k * 0.12 }}
                  onClick={() => setActive(p.n)}
                  aria-label={`QA note ${p.n}`}
                  className="absolute rounded-md border-2"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, borderColor: ORANGE, backgroundColor: active === p.n ? "rgba(241,90,41,0.18)" : "rgba(241,90,41,0.06)" }}
                >
                  <span className="absolute -left-2 -top-2 flex size-6 items-center justify-center rounded-full font-mono text-[11px] text-white" style={{ backgroundColor: ORANGE }}>{p.n}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </figure>
        <div className="flex flex-col gap-3 md:pt-8">
          {pins.map((p) => (
            <button
              key={p.n}
              disabled={!show}
              onClick={() => setActive(p.n)}
              className="flex items-start gap-3 rounded-lg border p-4 text-left transition-all duration-300 disabled:opacity-40"
              style={{ borderColor: show && active === p.n ? ORANGE : "var(--color-line)", backgroundColor: show && active === p.n ? "#FDE7DF" : "var(--color-surface)" }}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full font-mono text-label text-white" style={{ backgroundColor: show ? ORANGE : "#9AA0B0" }}>{p.n}</span>
              <span className="flex flex-col gap-1">
                <span className="text-body font-medium">{show ? p.en : "Hidden until you reveal"}</span>
                {show && <span lang="bn" className="text-body-sm text-muted">Note to devs: {p.bn}</span>}
              </span>
            </button>
          ))}
          <p className="text-body-sm text-muted">{a ? "Every mismatch got a red box and a short Bangla note, so developers could fix it without a meeting." : "Look closely at spacing, buttons and the popup."}</p>
        </div>
      </div>
    </div>
  );
}
