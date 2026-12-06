"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Scenario = "ontime" | "late" | "outside";
type Step = "home" | "blocked" | "photo" | "reason" | "done";

const scenarios: { key: Scenario; label: string; time: string }[] = [
  { key: "ontime", label: "On time, in office", time: "08:55 AM" },
  { key: "late", label: "Late, in office", time: "09:50 AM" },
  { key: "outside", label: "Outside the area", time: "09:05 AM" },
];

const stepCopy: Record<Step, string> = {
  home: "Tap the big button to check in.",
  blocked: "Blocked: the app explains why and shows where you can check in.",
  photo: "Location and time are stamped — now a quick selfie.",
  reason: "Late? The reason is asked right now, so HR never has to chase it.",
  done: "Saved with time, place and photo — and visible to HR instantly.",
};

/** A working miniature of the check-in flow, built from the real rules. */
export default function CheckInDemo() {
  const [scenario, setScenario] = useState<Scenario>("ontime");
  const [step, setStep] = useState<Step>("home");
  const reduced = useReducedMotion();
  const time = scenarios.find((s) => s.key === scenario)!.time;

  const pick = (s: Scenario) => {
    setScenario(s);
    setStep("home");
  };
  const tap = () => setStep(scenario === "outside" ? "blocked" : "photo");
  const shoot = () => setStep(scenario === "late" ? "reason" : "done");

  const screen = {
    initial: { opacity: 0, x: reduced ? 0 : 24 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: reduced ? 0 : -24 },
    transition: { duration: 0.3 },
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <p className="font-mono text-caption text-muted">1 · PICK A SITUATION</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Check-in situation">
          {scenarios.map((s) => (
            <button
              key={s.key}
              type="button"
              role="radio"
              aria-checked={scenario === s.key}
              onClick={() => pick(s.key)}
              className={`rounded-full border px-4 py-2 text-button transition-all duration-300 active:scale-95 ${scenario === s.key ? "border-ink bg-ink text-white" : "border-line bg-surface hover:border-ink"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-caption text-muted">2 · USE THE PHONE</p>
        <p className="max-w-[420px] text-body-lg" aria-live="polite">{stepCopy[step]}</p>
        <button type="button" onClick={() => setStep("home")} className="w-fit font-mono text-caption text-muted underline-offset-4 hover:text-accent hover:underline">
          ↺ RESTART
        </button>
      </div>

      {/* Phone */}
      <div className="mx-auto w-[320px] rounded-[44px] border border-line bg-ink p-3 shadow-card">
        <div className="relative h-[600px] overflow-hidden rounded-[34px] bg-surface">
          <div className="flex items-center justify-between px-6 pt-4 text-[12px] font-medium">
            <span>9:41</span>
            <span className="h-5 w-20 rounded-full bg-ink" aria-hidden />
            <span aria-hidden className="tracking-tighter">▮▮▮</span>
          </div>
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="size-8 rounded-full bg-gradient-to-br from-[#FFB38A] to-accent" aria-hidden />
            <span className="text-[15px] font-semibold"><span className="text-[#D7263D]">Attend</span>X</span>
            <span className="size-8 rounded-full border border-line" aria-hidden />
          </div>

          <AnimatePresence mode="wait">
            {step === "home" && (
              <motion.div key="home" {...screen} className="flex flex-col items-center gap-2 px-5 pt-8">
                <p className="text-[28px] font-semibold tracking-[-0.02em]">{time}</p>
                <p className="text-small text-muted">Monday, Nov 25</p>
                <motion.button
                  type="button"
                  onClick={tap}
                  whileTap={{ scale: 0.92 }}
                  className="relative mt-6 flex size-40 flex-col items-center justify-center gap-1 rounded-full bg-[#22A55B] text-white shadow-[0_16px_40px_rgba(34,165,91,0.35)]"
                  aria-label="Check in"
                >
                  <span className="absolute inset-0 rounded-full bg-[#22A55B] opacity-20 motion-safe:animate-ping" aria-hidden />
                  <svg aria-hidden width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M9 11V6.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5a1.5 1.5 0 0 1 3 0V12"/><path d="M15 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5.2-3l-1.6-2.8a1.5 1.5 0 0 1 2.6-1.5L9 15V11"/></svg>
                  <span className="text-button font-medium">Check In</span>
                </motion.button>
                <p className="mt-4 text-small text-muted"><svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1 inline -translate-y-px"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>{scenario === "outside" ? "Gulshan 2 (not assigned)" : "Uttara office, Dhaka"}</p>
                <div className="mt-4 grid w-full grid-cols-2 gap-2">
                  <div className="rounded-lg border border-line p-3"><p className="text-[11px] text-muted">Day In</p><p className="text-h4 font-medium">--:--</p></div>
                  <div className="rounded-lg border border-line p-3"><p className="text-[11px] text-muted">Day Out</p><p className="text-h4 font-medium">--:--</p></div>
                </div>
              </motion.div>
            )}

            {step === "blocked" && (
              <motion.div key="blocked" {...screen} className="flex flex-col gap-4 px-5 pt-8">
                <div className="mx-auto flex size-32 items-center justify-center rounded-full bg-[#E5E7EB] text-center text-small text-muted">You can&apos;t<br />check in</div>
                <p className="rounded-lg bg-[#FDE8E8] px-3 py-2 text-center text-small text-[#B42318]">You&apos;re not at your assigned location</p>
                <p className="font-mono text-micro text-muted">ELIGIBLE ATTENDANCE AREAS</p>
                {["Uttara office", "Mirpur field site", "Head office, Banani"].map((o) => (
                  <div key={o} className="flex items-center justify-between rounded-lg border border-line px-3 py-2.5 text-small">
                    <span>{o}</span>
                    <span className="text-[#2F5BFF]">Map ↗</span>
                  </div>
                ))}
              </motion.div>
            )}

            {step === "photo" && (
              <motion.div key="photo" {...screen} className="flex flex-col items-center gap-4 px-5 pt-6">
                <p className="text-h4 font-medium">Mark Attendance</p>
                <p className="text-small text-muted"><svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1 inline -translate-y-px"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>Uttara office · {time}</p>
                <div className="relative flex h-64 w-full items-end justify-center overflow-hidden rounded-xl bg-[#1F2937]">
                  <span className="absolute inset-6 rounded-[50%] border-2 border-dashed border-white/40" aria-hidden />
                  <span className="mb-6 size-24 rounded-full bg-white/15" aria-hidden />
                </div>
                <motion.button whileTap={{ scale: 0.95 }} type="button" onClick={shoot} className="w-full rounded-lg bg-[#D7263D] py-3 text-button font-medium text-white">
                  Take a photo
                </motion.button>
              </motion.div>
            )}

            {step === "reason" && (
              <motion.div key="reason" {...screen} className="flex flex-col gap-4 px-5 pt-6">
                <p className="text-center text-h4 font-medium">Mark Attendance</p>
                <div className="mx-auto size-28 rounded-xl bg-gradient-to-br from-[#E5E7EB] to-[#CBD5E1]" aria-hidden />
                <p className="text-small font-medium text-[#D7263D]">Looks like you&apos;re late!</p>
                <label className="text-[11px] text-muted" htmlFor="late-reason">Could you tell us why?</label>
                <input id="late-reason" defaultValue="Traffic on Airport Road" className="rounded-lg border border-line px-3 py-2.5 text-small outline-none focus:border-ink" />
                <motion.button whileTap={{ scale: 0.95 }} type="button" onClick={() => setStep("done")} className="rounded-lg bg-[#D7263D] py-3 text-button font-medium text-white">
                  Mark Attendance
                </motion.button>
              </motion.div>
            )}

            {step === "done" && (
              <motion.div key="done" {...screen} className="flex flex-col items-center gap-3 px-5 pt-16 text-center">
                <motion.span
                  initial={{ scale: reduced ? 1 : 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex size-24 items-center justify-center rounded-full bg-[#22A55B] text-[44px] text-white"
                  aria-hidden
                >
                  ✓
                </motion.span>
                <p className="mt-2 text-h3 font-medium">Attendance marked</p>
                <p className="text-small text-muted">Day In · {time}</p>
                {scenario === "late" && <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-[12px] text-[#92400E]">Late · reason sent to HR</span>}
                <p className="mt-6 rounded-lg bg-soft px-3 py-2 text-[12px] text-muted">Now visible on the HR dashboard</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 border-t border-line bg-surface py-3 text-center text-[10px] text-muted">
            <span className="text-[#D7263D]">Home</span><span>Calendar</span><span>Modules</span><span>Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
}
