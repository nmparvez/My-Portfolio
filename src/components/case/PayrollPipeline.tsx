"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Play, RotateCcw } from "lucide-react";
import { caseIcons } from "./icons";

type Step = { step: string; body: string; icon: string };

/** Press "Run payroll" and watch the cycle move through all seven steps. */
export default function PayrollPipeline({ steps }: { steps: Step[] }) {
  const [current, setCurrent] = useState(-1); // -1 = not started, steps.length = done
  const [selected, setSelected] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useReducedMotion();
  const running = current >= 0 && current < steps.length;
  const done = current >= steps.length;

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const run = () => {
    if (timer.current) clearInterval(timer.current);
    setCurrent(0);
    setSelected(0);
    timer.current = setInterval(() => {
      setCurrent((c) => {
        const next = c + 1;
        if (next < steps.length) setSelected(next);
        if (next >= steps.length && timer.current) clearInterval(timer.current);
        return next;
      });
    }, reduced ? 300 : 900);
  };

  const reset = () => {
    if (timer.current) clearInterval(timer.current);
    setCurrent(-1);
    setSelected(0);
  };

  const progress = done ? 1 : current < 0 ? 0 : current / (steps.length - 1);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center gap-4">
        <motion.button
          type="button"
          onClick={done ? reset : run}
          disabled={running}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 rounded-full bg-[#0A8475] px-6 py-3.5 text-button font-medium text-white transition-opacity disabled:opacity-60"
        >
          {done ? <RotateCcw size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          {done ? "Run again" : running ? "Running…" : "Run June payroll"}
        </motion.button>
        <span className="font-mono text-caption text-muted" aria-live="polite">
          {current < 0 ? "STATUS · DRAFT" : done ? "STATUS · PAID & REPORTED ✓" : `STATUS · ${steps[current].step.toUpperCase()}…`}
        </span>
      </div>

      {/* Track */}
      <div className="relative">
        <div className="absolute left-[7%] right-[7%] top-7 hidden h-[3px] rounded-full bg-line md:block" aria-hidden>
          <motion.div className="h-full origin-left rounded-full bg-[#0A8475]" animate={{ scaleX: progress }} transition={{ duration: reduced ? 0 : 0.6 }} />
        </div>
        <ol className="relative grid grid-cols-2 gap-6 sm:grid-cols-4 md:grid-cols-7">
          {steps.map((s, i) => {
            const Icon = caseIcons[s.icon];
            const state = done || i < current ? "done" : i === current ? "active" : "todo";
            return (
              <li key={s.step}>
                <button type="button" onClick={() => setSelected(i)} className="group flex w-full flex-col items-center gap-3 text-center" aria-pressed={selected === i}>
                  <motion.span
                    animate={state === "active" && !reduced ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                    transition={{ duration: 0.8, repeat: state === "active" ? Infinity : 0 }}
                    className={`relative z-10 flex size-14 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                      state === "done" ? "border-[#0A8475] bg-[#0A8475] text-white" : state === "active" ? "border-[#0A8475] bg-[#E3F4EF] text-[#0A8475]" : "border-line bg-surface text-muted group-hover:border-ink"
                    } ${selected === i ? "ring-4 ring-[#0A8475]/15" : ""}`}
                  >
                    {state === "done" ? <Check size={22} aria-hidden /> : Icon ? <Icon size={22} strokeWidth={1.75} aria-hidden /> : null}
                  </motion.span>
                  <span className="font-mono text-micro text-muted">STEP {String(i + 1).padStart(2, "0")}</span>
                  <span className={`text-h4 font-medium ${selected === i ? "text-ink" : "text-muted"}`}>{s.step}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <motion.div
        key={selected}
        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-[640px] rounded-xl border border-line bg-surface p-6 text-center"
      >
        <p className="font-mono text-caption text-[#0A8475]">STEP {String(selected + 1).padStart(2, "0")} · {steps[selected].step.toUpperCase()}</p>
        <p className="mt-2 text-body-lg">{steps[selected].body}</p>
      </motion.div>
    </div>
  );
}
