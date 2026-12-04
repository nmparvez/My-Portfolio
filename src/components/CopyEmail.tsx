"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <div className="flex items-center gap-3">
      <a href={`mailto:${email}`} className="text-lg sm:text-[22px] hover:text-accent transition-colors">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="rounded-md bg-chip px-2.5 py-1 font-mono text-[11px] text-muted hover:bg-ink hover:text-white transition-colors"
        aria-live="polite"
      >
        {copied ? "COPIED ✓" : "COPY"}
      </button>
    </div>
  );
}
