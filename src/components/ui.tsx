import type { ReactNode } from "react";
import { AnimatedText } from "./motion";

export function Button({
  href,
  children,
  variant = "primary",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-[22px] py-[14px] text-[15px] font-medium transition-all duration-300 active:scale-[0.97]";
  const styles =
    variant === "primary"
      ? "bg-ink text-white hover:bg-accent"
      : "bg-white text-ink border border-line hover:border-ink";
  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
        →
      </span>
    </a>
  );
}

export function Chip({
  children,
  tone = "outline",
  dot,
}: {
  children: ReactNode;
  tone?: "outline" | "soft" | "success" | "accent";
  dot?: boolean;
}) {
  const tones = {
    outline: "bg-white border border-line text-ink",
    soft: "bg-soft text-ink",
    success: "bg-[#E9F7EE] text-success",
    accent: "bg-[#FFF1EA] text-accent",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] ${tones[tone]}`}>
      {dot && <span className="size-1.5 rounded-full bg-[#22C55E]" />}
      {children}
    </span>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[13px] tracking-[0.04em] text-muted">{children}</p>;
}

/** Section heading: label + split-text title (wrap the accent word in *asterisks*). */
export function SectionHead({
  label,
  title,
  sub,
  className = "",
}: {
  label: string;
  title: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <SectionLabel>{label}</SectionLabel>
      <AnimatedText
        as="h2"
        text={title}
        effect="mask"
        stagger={0.06}
        className="max-w-[900px] text-[40px] sm:text-[56px] font-medium leading-[1.05] tracking-[-0.04em]"
      />
      {sub && <p className="max-w-[620px] text-lg leading-[1.55] text-muted">{sub}</p>}
    </div>
  );
}
