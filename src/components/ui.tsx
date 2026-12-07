import type { ReactNode } from "react";
import { AnimatedText } from "./motion";

export function Button({
  href,
  children,
  variant = "primary",
  external,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  /** Set to a filename to make the link download the file instead of opening it. */
  download?: string;
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-[22px] py-[14px] text-body-sm font-medium transition-all duration-300 active:scale-[0.97]";
  const styles =
    variant === "primary"
      ? "bg-ink text-white hover:bg-accent"
      : "bg-surface text-ink border border-line hover:border-ink";
  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download } : {})}
    >
      {children}
      <span className={`transition-transform duration-300 ${download ? "rotate-90 group-hover:translate-y-0.5" : "group-hover:translate-x-1"}`} aria-hidden>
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
    outline: "bg-surface border border-line text-ink",
    soft: "bg-soft text-ink",
    success: "bg-success-subtle text-success",
    accent: "bg-accent-subtle text-accent",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-tag ${tones[tone]}`}>
      {dot && <span className="size-1.5 rounded-full bg-online" />}
      {children}
    </span>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="font-mono text-label text-muted">{children}</p>;
}

/** Section heading: label + split-text title (wrap the accent word in *asterisks*). */
export function SectionHead({
  label,
  title,
  sub,
  className = "",
  accentClassName,
}: {
  label: string;
  title: string;
  sub?: string;
  className?: string;
  accentClassName?: string;
}) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <SectionLabel>{label}</SectionLabel>
      <AnimatedText
        as="h2"
        text={title}
        effect="mask"
        stagger={0.06}
        {...(accentClassName ? { accentClassName } : {})}
        className="max-w-[900px] text-[40px] sm:text-h2 font-medium"
      />
      {sub && <p className="max-w-[620px] text-lead text-muted">{sub}</p>}
    </div>
  );
}
