"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Lock } from "lucide-react";

type Wallet = { key: string; name: string; meta: string; color: string };

const INK = "#0D1F1B";
const LIME = "#CFF26E";

/** Pick how to pay. The sticky button speaks your choice back to you. */
export default function WalletPicker({ wallets }: { wallets: Wallet[] }) {
  const [sel, setSel] = useState(wallets[0].key);
  const [paid, setPaid] = useState(false);
  const reduced = useReducedMotion();
  const w = wallets.find((x) => x.key === sel)!;

  return (
    <div className="flex w-full max-w-[380px] flex-col gap-3 rounded-[28px] bg-[#EFF2EE] p-5 shadow-card">
      <div className="flex flex-col gap-1 rounded-[20px] p-5 text-white" style={{ backgroundColor: INK }}>
        <span className="text-[12px] text-white/60">You pay</span>
        <span className="text-[28px] font-semibold tracking-[-0.03em]">BDT 10,332</span>
        <span className="text-[12px] text-white/60">Ocean Breeze Resort, 11–13 Dec</span>
      </div>
      <span className="px-1 pt-1 text-[12px] font-medium text-[#5E6B66]">Mobile wallet & card</span>
      <div role="radiogroup" aria-label="Payment method" className="flex flex-col gap-2">
        {wallets.map((x) => {
          const on = x.key === sel;
          return (
            <button
              key={x.key}
              role="radio"
              aria-checked={on}
              onClick={() => { setSel(x.key); setPaid(false); }}
              className="flex items-center gap-3 rounded-[16px] border-2 bg-white p-3 text-left transition-colors duration-300"
              style={{ borderColor: on ? INK : "transparent", backgroundColor: on ? "#EAF8C4" : "#fff" }}
            >
              <span className="flex size-9 items-center justify-center rounded-[10px] text-[12px] font-bold text-white" style={{ backgroundColor: x.color }}>{x.name[0]}</span>
              <span className="flex flex-1 flex-col">
                <span className="text-body-sm font-medium" style={{ color: INK }}>{x.name}</span>
                <span className="text-[12px] text-[#5E6B66]">{x.meta}</span>
              </span>
              <span className="flex size-5 items-center justify-center rounded-full border-2" style={{ borderColor: on ? INK : "#DDE3DE" }}>
                {on && <motion.span layoutId="wallet-dot" className="size-2.5 rounded-full" style={{ backgroundColor: INK }} />}
              </span>
            </button>
          );
        })}
      </div>
      <p className="flex items-center gap-1.5 px-1 text-[12px] text-[#5E6B66]"><Lock size={12} /> Payments are encrypted. Ghuri never sees your PIN.</p>
      <div className="flex items-center justify-between rounded-full py-2 pl-5 pr-2 text-white" style={{ backgroundColor: INK }}>
        <span className="flex flex-col">
          <span className="text-[11px] text-white/60">Paying with {w.name}</span>
          <span className="text-body-sm font-semibold">BDT 10,332</span>
        </span>
        <motion.button
          onClick={() => setPaid(true)}
          animate={paid && !reduced ? { scale: [1, 0.92, 1.05, 1] } : {}}
          className="rounded-full px-6 py-2.5 text-body-sm font-semibold"
          style={{ backgroundColor: LIME, color: INK }}
        >
          {paid ? "Paid ✓" : "Pay now"}
        </motion.button>
      </div>
    </div>
  );
}
