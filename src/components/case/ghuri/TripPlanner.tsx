"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Check, RotateCcw, Sparkles, ArrowLeftRight } from "lucide-react";
import { caseIcons } from "@/components/case/icons";

type Item = { kind: string; icon: string; time: string; name: string; meta: string; price: string };
type Prompt = { chip: string; ask: string; steps: string[]; title: string; dates: string; under: string; total: string; items: Item[] };

const INK = "#0D1F1B";
const LIME = "#CFF26E";
const AI = "linear-gradient(120deg,#CFF26E,#6EE7D8,#A78BFA)";

/** Tap the prompt: the message sends, the AI ticks through its work, then the whole trip appears as one plan. */
export default function TripPlanner({ prompt, otherChips }: { prompt: Prompt; otherChips: string[] }) {
  const [phase, setPhase] = useState<"idle" | "thinking" | "plan">("idle");
  const [done, setDone] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (phase !== "thinking") return;
    if (reduced) { setDone(prompt.steps.length); setPhase("plan"); return; }
    if (done >= prompt.steps.length) { const t = setTimeout(() => setPhase("plan"), 450); return () => clearTimeout(t); }
    const t = setTimeout(() => setDone((d) => d + 1), done === 0 ? 650 : 480);
    return () => clearTimeout(t);
  }, [phase, done, prompt.steps.length, reduced]);

  const start = () => { setDone(0); setSwapped(false); setPhase("thinking"); };
  const reset = () => { setDone(0); setSwapped(false); setPhase("idle"); };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* chat */}
      <div className="flex min-h-[520px] flex-col gap-4 rounded-[24px] p-5 text-white sm:p-7" style={{ backgroundColor: INK }}>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full" style={{ background: AI }}><Sparkles size={16} color={INK} /></span>
          <div className="flex flex-col">
            <span className="text-body font-medium">Ghuri AI</span>
            <span className="text-[12px] text-white/50">Trip planner</span>
          </div>
        </div>
        <p className="max-w-[90%] text-body-sm text-white/80">Tell me where, when and your budget. I&apos;ll plan stays, flights, cars and boats in one go.</p>

        <AnimatePresence initial={false}>
          {phase === "idle" ? (
            <motion.div key="chips" exit={{ opacity: 0, y: -8 }} className="flex flex-wrap gap-2">
              <motion.button
                onClick={start}
                animate={reduced ? {} : { scale: [1, 1.04, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="rounded-full px-4 py-2 text-body-sm font-medium"
                style={{ backgroundColor: LIME, color: INK }}
              >
                {prompt.chip} →
              </motion.button>
              {otherChips.map((c) => (
                <span key={c} className="rounded-full border border-white/15 px-4 py-2 text-body-sm text-white/40" title="Not designed in this concept">{c}</span>
              ))}
            </motion.div>
          ) : (
            <motion.div key="convo" className="flex flex-col gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.p
                initial={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="ml-auto max-w-[85%] rounded-[20px] rounded-br-md px-4 py-3 text-body-sm"
                style={{ backgroundColor: LIME, color: INK }}
              >
                {prompt.ask}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="flex flex-col gap-2.5 rounded-[20px] bg-white/[0.06] p-4">
                <div className="flex items-center justify-between text-body-sm">
                  <span className="font-medium">{phase === "plan" ? "Your plan is ready" : "Building your plan"}</span>
                  <span className="font-mono text-[11px] text-white/50">{done} of {prompt.steps.length}</span>
                </div>
                {prompt.steps.map((s, i) => (
                  <div key={s} className={`flex items-center gap-3 text-body-sm transition-opacity duration-300 ${i < done ? "opacity-100" : i === done ? "opacity-70" : "opacity-30"}`}>
                    <span className="flex size-5 items-center justify-center rounded-full transition-colors duration-300" style={{ backgroundColor: i < done ? LIME : "rgba(255,255,255,0.12)" }}>
                      {i < done && <Check size={12} color={INK} strokeWidth={3} />}
                    </span>
                    {s}
                  </div>
                ))}
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full rounded-full" style={{ background: AI }} animate={{ width: `${(done / prompt.steps.length) * 100}%` }} />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto flex items-center gap-2 rounded-full bg-white/[0.08] py-1.5 pl-5 pr-1.5">
          <span className="flex-1 text-body-sm text-white/40">Message Ghuri AI</span>
          {phase === "idle" ? (
            <button onClick={start} aria-label="Send the prompt" className="flex size-9 items-center justify-center rounded-full" style={{ backgroundColor: LIME }}><ArrowUp size={16} color={INK} /></button>
          ) : (
            <button onClick={reset} aria-label="Start over" className="flex size-9 items-center justify-center rounded-full bg-white/10"><RotateCcw size={15} /></button>
          )}
        </div>
      </div>

      {/* plan */}
      <div className="relative flex min-h-[520px] flex-col gap-4 overflow-hidden rounded-[24px] p-5 sm:p-7" style={{ backgroundColor: "#EFF2EE" }}>
        <AnimatePresence mode="wait" initial={false}>
          {phase !== "plan" ? (
            <motion.div key="empty" exit={{ opacity: 0 }} className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <span className="flex size-14 items-center justify-center rounded-full" style={{ background: AI }}><Sparkles size={22} color={INK} /></span>
              <p className="max-w-[260px] text-body text-[#5E6B66]">{phase === "idle" ? "Send the message and your trip lands here." : "Comparing stays, flights, cars and boats…"}</p>
            </motion.div>
          ) : (
            <motion.div key="plan" className="flex flex-col gap-3" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.09 } } }}>
              <motion.div variants={{ h: { opacity: 0, y: reduced ? 0 : 20 }, s: { opacity: 1, y: 0 } }} className="flex flex-col gap-3 rounded-[24px] p-5 text-white" style={{ backgroundColor: INK }}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium" style={{ background: AI, color: INK }}><Sparkles size={12} /> AI plan</span>
                  <span className="rounded-full px-3 py-1 text-[12px] font-medium" style={{ backgroundColor: LIME, color: INK }}>{prompt.under}</span>
                </div>
                <h3 className="text-h3 font-semibold tracking-[-0.03em]">{prompt.title}</h3>
                <div className="flex items-end justify-between text-body-sm text-white/60">
                  <span>{prompt.dates}</span>
                  <span className="text-h4 font-semibold text-white">{prompt.total}</span>
                </div>
              </motion.div>
              {prompt.items.map((it, i) => {
                const Icon = caseIcons[it.icon];
                const isSwap = swapped && i === 0;
                return (
                  <motion.div key={it.name} layout variants={{ h: { opacity: 0, x: reduced ? 0 : 24 }, s: { opacity: 1, x: 0 } }} className="flex items-center gap-3 rounded-[16px] bg-white p-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EFF2EE]">{Icon && <Icon size={18} color={INK} />}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] text-[#5E6B66]">{it.kind}, {it.time}</p>
                      <p className="truncate text-body-sm font-medium" style={{ color: INK }}>{it.name}</p>
                      <p className="truncate text-[12px] text-[#5E6B66]">{isSwap ? "6 flights to compare, swap in one tap" : it.meta}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-body-sm font-semibold" style={{ color: INK }}>{it.price}</span>
                      {i === 0 && (
                        <button onClick={() => setSwapped((v) => !v)} className="flex items-center gap-1 rounded-full bg-[#EFF2EE] px-2 py-0.5 text-[11px] font-medium transition-colors hover:bg-[#CFF26E]" style={{ color: INK }}>
                          <ArrowLeftRight size={11} /> Swap
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
              <motion.div variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} className="mt-1 flex items-center justify-between rounded-full py-2 pl-5 pr-2 text-white" style={{ backgroundColor: INK }}>
                <span className="text-body-sm">4 bookings</span>
                <span className="rounded-full px-5 py-2 text-body-sm font-semibold" style={{ backgroundColor: LIME, color: INK }}>Book all</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
