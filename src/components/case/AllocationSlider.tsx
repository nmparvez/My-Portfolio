"use client";

import { useState } from "react";
import { motion } from "motion/react";

/** Mini "project charge-out": split one salary between core budget and donor projects. */
export default function AllocationSlider() {
  const salary = 87743;
  const [core, setCore] = useState(50);
  const [projA, setProjA] = useState(30);
  const projB = 100 - core - projA;
  const total = core + projA + Math.max(projB, 0);
  const valid = projB >= 0;
  const bdt = (pct: number) => `৳${Math.round((salary * pct) / 100).toLocaleString("en-IN")}`;

  const parts = [
    { name: "Core budget", pct: core, color: "#0A8475" },
    { name: "Education project", pct: projA, color: "#F4A261" },
    { name: "Livelihood project", pct: Math.max(projB, 0), color: "#8EB8E5" },
  ];

  return (
    <div className="grid gap-10 rounded-xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-[#E3F4EF] font-mono text-label text-[#0A8475]">NM</span>
          <div>
            <p className="text-h4 font-medium">Senior Program Officer</p>
            <p className="font-mono text-caption text-muted">MONTHLY GROSS · ৳{salary.toLocaleString("en-IN")}</p>
          </div>
        </div>

        {[
          { label: "Core budget", value: core, set: setCore, color: "#0A8475" },
          { label: "Education project", value: projA, set: setProjA, color: "#F4A261" },
        ].map((s) => (
          <label key={s.label} className="flex flex-col gap-3">
            <span className="flex items-center justify-between text-body">
              <span>{s.label}</span>
              <span className="font-mono text-label">{s.value}% · {bdt(s.value)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={s.value}
              onChange={(e) => s.set(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-line"
              style={{ accentColor: s.color }}
            />
          </label>
        ))}
        <p className="flex items-center justify-between text-body text-muted">
          <span>Livelihood project (the rest)</span>
          <span className="font-mono text-label">{Math.max(projB, 0)}% · {bdt(Math.max(projB, 0))}</span>
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex h-10 overflow-hidden rounded-full border border-line" aria-hidden>
          {parts.map((p) => (
            <motion.span key={p.name} className="h-full" style={{ backgroundColor: p.color }} animate={{ width: `${Math.min(p.pct, 100)}%` }} transition={{ type: "spring", stiffness: 200, damping: 26 }} />
          ))}
        </div>
        <ul className="flex flex-col gap-2">
          {parts.map((p) => (
            <li key={p.name} className="flex items-center gap-2 text-small">
              <span className="size-3 rounded-full" style={{ backgroundColor: p.color }} aria-hidden />
              {p.name}
            </li>
          ))}
        </ul>
        <motion.div
          key={valid ? "ok" : "bad"}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          role="status"
          className={`mt-auto rounded-lg p-4 ${valid ? "bg-success-subtle" : "bg-[#FDE8E8]"}`}
        >
          <p className={`font-mono text-caption ${valid ? "text-success" : "text-[#B42318]"}`}>VALIDATION SUMMARY</p>
          <p className="mt-1 text-body font-medium">
            {valid ? `Total ${total}% — ready to save ✓` : `Above 100% by ${core + projA - 100}% — fix before saving`}
          </p>
        </motion.div>
        <p className="text-small text-muted">This is how the real screen catches allocation errors before payroll runs.</p>
      </div>
    </div>
  );
}
