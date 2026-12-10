"use client";

import { useState } from "react";
import Image from "next/image";
import { ScanEye, Eye } from "lucide-react";

/** The designer's squint test: blur both screens and see what still stands out. */
export default function SquintTest({ before, after }: { before: string; after: string }) {
  const [squint, setSquint] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={() => setSquint((s) => !s)}
          aria-pressed={squint}
          className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
          style={{ backgroundColor: squint ? "#0F172A" : "#1B71AE" }}
        >
          {squint ? <Eye size={16} /> : <ScanEye size={16} />} {squint ? "Open your eyes" : "Squint at both"}
        </button>
        <span className="font-mono text-label text-muted">{squint ? "WHAT STILL STANDS OUT IS YOUR HIERARCHY" : "BLUR HIDES THE DETAIL, NOT THE STRUCTURE"}</span>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { src: before, label: "BEFORE", alt: "Old HRX dashboard", note: "The big decorative charts take over. The numbers and actions HR actually needs dissolve into the navy." },
          { src: after, label: "AFTER", alt: "Redesigned HRX dashboard", note: "The structure survives: page title, a row of four KPIs, then the attendance trend and the leave overview. That's the order HR reads the page in." },
        ].map((s) => (
          <figure key={s.label} className="flex flex-col gap-3">
            <div className="relative aspect-[1612/1166] overflow-hidden rounded-xl border border-line bg-[#D9D9D9]">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-top transition-[filter] duration-700 motion-reduce:transition-none" style={{ filter: squint ? "blur(3.5px)" : "none" }} />
              <span className={`absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-micro text-white ${s.label === "AFTER" ? "bg-[#1B71AE]" : "bg-black/60"}`}>{s.label}</span>
            </div>
            <figcaption className="text-body-sm text-muted">{s.note}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
