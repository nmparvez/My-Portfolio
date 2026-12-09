"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Wand2, RotateCcw } from "lucide-react";
import { caseIcons } from "@/components/case/icons";

type NewItem = { name: string; icon: string; children?: string[] };

const BLUE = "#1B71AE";

/** Three competing navigations collapse into one sidebar. Then open a group to see where things went. */
export default function NavMerge({ oldNav, newNav }: { oldNav: { rail: string[]; pills: string[]; tabs: string[] }; newNav: NewItem[] }) {
  const [merged, setMerged] = useState(false);
  const [open, setOpen] = useState("Attendance");
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={() => setMerged((m) => !m)}
          className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-button font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
          style={{ backgroundColor: merged ? "#0F172A" : BLUE }}
        >
          {merged ? <RotateCcw size={16} /> : <Wand2 size={16} />} {merged ? "Show the old navigation" : "Merge into one sidebar"}
        </button>
        <span className="font-mono text-label text-muted">{merged ? "AFTER · 1 SIDEBAR, GROUPED BY JOB" : "BEFORE · 3 LAYERS, ALL CHANGE THE PAGE"}</span>
      </div>

      <div className="relative min-h-[460px] overflow-hidden rounded-xl border border-line p-5 sm:p-8" style={{ backgroundColor: merged ? "#F0F3F9" : "#0F172A", transition: "background-color .5s" }}>
        <AnimatePresence mode="wait" initial={false}>
          {!merged ? (
            <motion.div key="old" className="flex gap-4" exit={{ opacity: 0, scale: reduced ? 1 : 0.97 }} transition={{ duration: 0.3 }}>
              {/* rail */}
              <motion.div initial={{ opacity: 0, x: reduced ? 0 : -20 }} animate={{ opacity: 1, x: 0 }} className="flex w-[84px] shrink-0 flex-col gap-3 rounded-xl border border-white/10 bg-[#1E293B] p-2">
                <span className="text-center font-mono text-[9px] text-[#00C6AE]">LAYER 1</span>
                {oldNav.rail.map((r, i) => (
                  <span key={r} className={`rounded-lg px-1 py-2 text-center text-[11px] leading-tight ${i === 0 ? "bg-[#00C6AE] text-[#0F172A]" : "text-white/80"}`}>{r}</span>
                ))}
              </motion.div>
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                {/* pills */}
                <motion.div initial={{ opacity: 0, y: reduced ? 0 : -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-[#1E293B] p-2">
                  <span className="pl-2 font-mono text-[9px] text-[#00C6AE]">LAYER 2</span>
                  <div className="flex flex-wrap gap-1.5">
                    {oldNav.pills.map((p, i) => (
                      <span key={p} className={`rounded-full px-3 py-1.5 text-[12px] ${i === 0 ? "bg-[#00C6AE] text-[#0F172A]" : "text-white/80"}`}>{p}</span>
                    ))}
                  </div>
                </motion.div>
                {/* tabs */}
                <motion.div initial={{ opacity: 0, y: reduced ? 0 : -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col gap-2">
                  <span className="pl-2 font-mono text-[9px] text-[#00C6AE]">LAYER 3</span>
                  <div className="flex flex-wrap gap-4 border-b border-white/15 px-2 pb-2">
                    {oldNav.tabs.map((t, i) => (
                      <span key={t} className={`text-[12px] ${i === 0 ? "border-b-2 border-white pb-1 text-white" : "text-white/60"}`}>{t}</span>
                    ))}
                  </div>
                </motion.div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-4 max-w-[420px] rounded-xl border border-dashed border-white/20 p-5 text-body-sm text-white/70">
                  Where am I? Payroll lives in the pill bar, the employee directory hides in a dashboard tab, and the rail switches between three different apps.
                </motion.p>
              </div>
            </motion.div>
          ) : (
            <motion.div key="new" className="grid gap-6 md:grid-cols-[260px_1fr]" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.05 } } }}>
              <nav aria-label="New HRX sidebar" className="flex flex-col gap-1 rounded-xl bg-white p-3 shadow-card">
                {newNav.map((n) => {
                  const Icon = caseIcons[n.icon];
                  const isOpen = open === n.name && !!n.children;
                  return (
                    <motion.div key={n.name} variants={{ h: { opacity: 0, x: reduced ? 0 : -16 }, s: { opacity: 1, x: 0 } }}>
                      <button
                        onClick={() => setOpen(isOpen ? "" : n.name)}
                        aria-expanded={n.children ? isOpen : undefined}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-body-sm font-medium transition-colors"
                        style={n.name === "Dashboard" ? { backgroundColor: BLUE, color: "#fff" } : { color: "#2D3643" }}
                      >
                        {Icon && <Icon size={17} />}
                        <span className="flex-1">{n.name}</span>
                        {n.children && <ChevronDown size={15} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />}
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="ml-6 overflow-hidden border-l border-[#D7DFE9] pl-4">
                            {n.children!.map((c) => <li key={c} className="py-1.5 text-body-sm text-[#5E718D]">{c}</li>)}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </nav>
              <motion.div variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} className="flex flex-col justify-center gap-4 text-[#2D3643]">
                <p className="text-h3 font-medium">Every module, one place, grouped by what HR is trying to do.</p>
                <p className="text-body text-[#5E718D]">Tabs still exist, but only inside a module (Overview, Shift &amp; Roster, Geo Fencing…), never as a second way to move around the product. Open a group on the left.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
