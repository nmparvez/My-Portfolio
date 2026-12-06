"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Mail, RotateCcw, Smartphone } from "lucide-react";

const CODE = "482915";

/** Email or phone? Pick phone, send a code, and watch the six boxes fill themselves. */
export default function OtpDemo() {
  const [mode, setMode] = useState<"phone" | "email">("phone");
  const [step, setStep] = useState<"input" | "code" | "done">("input");
  const [filled, setFilled] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (step !== "code") return;
    if (reduced) { setFilled(6); setStep("done"); return; }
    if (filled >= 6) { const t = setTimeout(() => setStep("done"), 350); return () => clearTimeout(t); }
    const t = setTimeout(() => setFilled((f) => f + 1), filled === 0 ? 700 : 220);
    return () => clearTimeout(t);
  }, [step, filled, reduced]);

  const reset = (m = mode) => { setMode(m); setStep("input"); setFilled(0); };

  return (
    <div className="flex w-full max-w-[400px] flex-col sm:w-[400px] gap-5 rounded-xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <div role="tablist" aria-label="Sign in method" className="relative grid grid-cols-2 rounded-full bg-[#F0F3F9] p-1">
        {(["phone", "email"] as const).map((m) => (
          <button key={m} role="tab" aria-selected={mode === m} onClick={() => reset(m)} className="relative z-10 flex items-center justify-center gap-2 rounded-full py-2 text-button font-medium">
            {mode === m && <motion.span layoutId="otp-pill" className="absolute inset-0 -z-10 rounded-full bg-white shadow" transition={{ type: "spring", stiffness: 450, damping: 32 }} />}
            {m === "phone" ? <Smartphone size={15} /> : <Mail size={15} />} {m === "phone" ? "Phone OTP" : "Email"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === "email" ? (
          <motion.div key="email" initial={{ opacity: 0, x: reduced ? 0 : 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
            <span className="text-h4 font-medium">Log in with email</span>
            <span className="rounded-md border border-line px-4 py-3 text-body-sm text-muted">nadim@example.com</span>
            <span className="rounded-md border border-line px-4 py-3 text-body-sm tracking-[0.3em] text-muted">••••••••</span>
            <span className="rounded-full bg-[#05152B] py-3 text-center text-button font-medium text-white">Log in</span>
            <span className="text-body-sm text-muted">Works fine, but most learners here live on their phone number.</span>
          </motion.div>
        ) : step === "input" ? (
          <motion.div key="input" initial={{ opacity: 0, x: reduced ? 0 : -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
            <span className="text-h4 font-medium">Log in with your phone</span>
            <span className="flex items-center gap-3 rounded-md border border-line px-4 py-3 text-body-sm">
              <span className="text-muted">BD +880</span><span>1712 345 678</span>
            </span>
            <button onClick={() => setStep("code")} className="rounded-full bg-[#05152B] py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]">
              Send code
            </button>
          </motion.div>
        ) : (
          <motion.div key="code" initial={{ opacity: 0, x: reduced ? 0 : 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
            <span className="text-h4 font-medium">{step === "done" ? "You're in!" : "Enter the 6-digit code"}</span>
            <div className="grid grid-cols-6 gap-2" aria-label={step === "done" ? "Code verified" : "Code arriving"}>
              {CODE.split("").map((d, i) => (
                <motion.span
                  key={i}
                  animate={i < filled && !reduced ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`flex aspect-square items-center justify-center rounded-md border text-h3 font-medium transition-colors duration-300 ${step === "done" ? "border-[#12B76A] bg-[#ECFDF3]" : i < filled ? "border-[#EC7323]" : i === filled ? "border-ink" : "border-line"}`}
                >
                  {i < filled ? d : ""}
                </motion.span>
              ))}
            </div>
            {step === "done" ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-body-sm text-[#067647]"><Check size={16} /> Verified. Back to your course.</span>
                <button onClick={() => reset()} className="flex items-center gap-1 font-mono text-micro text-muted hover:text-ink"><RotateCcw size={12} /> AGAIN</button>
              </div>
            ) : (
              <span className="font-mono text-micro text-muted">CODE SENT TO +880 1712 •••678</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
