"use client";

import { createElement, Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";

export type Effect = "blur" | "fade-up" | "mask";
type Trigger = "load" | "scroll";

const EASE = [0.22, 1, 0.36, 1] as const;

function itemVariants(effect: Effect, reduced: boolean): Variants {
  // Reduced motion: plain fade. "show" also resets filter/y so nothing stays stuck
  // if the server rendered the full-motion variant first.
  if (reduced)
    return {
      hidden: { opacity: 0, filter: "blur(0px)", y: 0 },
      show: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.4 } },
    };
  switch (effect) {
    case "blur":
      return {
        hidden: { opacity: 0, filter: "blur(10px)", y: 12 },
        show: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.8, ease: EASE } },
      };
    case "mask":
      return {
        hidden: { y: "110%" },
        show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
      };
    default:
      return {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  }
}

function useTrigger(trigger: Trigger) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active = trigger === "load" ? mounted : inView;
  return { ref, active };
}

/**
 * Split-text animation.
 * Wrap a word in *asterisks* to render it as the italic serif accent.
 *   <AnimatedText text="Work that made complex *simple*." effect="blur" />
 */
export function AnimatedText({
  text,
  as = "span",
  effect = "blur",
  split = "word",
  trigger = "scroll",
  stagger = 0.05,
  delay = 0,
  className,
  accentClassName = "font-serif italic text-accent text-[1.14em] tracking-normal",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  effect?: Effect;
  split?: "word" | "char";
  trigger?: Trigger;
  stagger?: number;
  delay?: number;
  className?: string;
  accentClassName?: string;
}) {
  const reduced = !!useReducedMotion();
  const { ref, active } = useTrigger(trigger);
  const variants = itemVariants(effect, reduced);
  const plain = text.replace(/\*/g, "");

  // Tokenise into words, keeping track of accent (*...*) words.
  const tokens: { word: string; accent: boolean }[] = [];
  let accent = false;
  for (const raw of text.split(" ")) {
    let w = raw;
    const starts = w.startsWith("*");
    if (starts) { accent = true; w = w.slice(1); }
    const ends = w.includes("*");
    w = w.replace("*", "");
    tokens.push({ word: w, accent });
    if (ends) accent = false;
  }

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } };

  const renderUnit = (content: string, key: string, isAccent: boolean) => {
    const cls = isAccent ? accentClassName : undefined;
    if (effect === "mask") {
      return (
        <span key={key} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span variants={variants} className={`inline-block ${cls ?? ""}`}>{content}</motion.span>
        </span>
      );
    }
    return (
      <motion.span key={key} variants={variants} className={`inline-block ${cls ?? ""}`}>
        {content}
      </motion.span>
    );
  };

  const children = tokens.map((t, i) => (
    <Fragment key={i}>
      {split === "char" ? (
        <span className="inline-block whitespace-nowrap">
          {[...t.word].map((c, j) => renderUnit(c, `${i}-${j}`, t.accent))}
        </span>
      ) : (
        renderUnit(t.word, `${i}`, t.accent)
      )}
      {i < tokens.length - 1 ? " " : null}
    </Fragment>
  ));

  return createElement(
    as,
    { ref, className, "aria-label": plain },
    <motion.span
      aria-hidden
      className="contents"
      variants={container}
      initial="hidden"
      animate={active ? "show" : "hidden"}
    >
      {children}
    </motion.span>,
  );
}

/** Stagger arbitrary children (e.g. headline with inline pills). */
export function Stagger({
  children,
  className,
  trigger = "scroll",
  stagger = 0.06,
  delay = 0,
  as = "div",
  label,
}: {
  children: ReactNode;
  className?: string;
  trigger?: Trigger;
  stagger?: number;
  delay?: number;
  as?: "div" | "h1" | "h2" | "ul";
  label?: string;
}) {
  const { ref, active } = useTrigger(trigger);
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      aria-label={label}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      initial="hidden"
      animate={active ? "show" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className,
  effect = "blur",
  ariaHidden,
}: {
  children: ReactNode;
  className?: string;
  effect?: Effect;
  ariaHidden?: boolean;
}) {
  const reduced = !!useReducedMotion();
  return (
    <motion.span aria-hidden={ariaHidden} variants={itemVariants(effect === "mask" ? "fade-up" : effect, reduced)} className={`inline-flex ${className ?? ""}`}>
      {children}
    </motion.span>
  );
}

/**
 * Cycles through words with a blur crossfade inside a fixed-width slot.
 * Decorative only — keep the real role in the parent's aria-label.
 */
export function RotatingWords({
  words,
  interval = 2600,
  startDelay = 1800,
  className,
}: {
  words: string[];
  interval?: number;
  startDelay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || words.length < 2) return;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [reduced, words.length, interval, startDelay]);

  // Size the slot to the longest word so the surrounding headline never reflows.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className={`relative inline-grid overflow-hidden whitespace-nowrap ${className ?? ""}`} aria-hidden>
      <span className="invisible col-start-1 row-start-1">{longest}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 text-center"
          initial={{ opacity: 0, filter: "blur(8px)", y: "40%" }}
          animate={{ opacity: 1, filter: "blur(0px)", y: "0%" }}
          exit={{ opacity: 0, filter: "blur(8px)", y: "-40%" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Simple scroll reveal for blocks. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  style?: CSSProperties;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Count-up number, triggered when it scrolls into view. */
export function Counter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  // Always start at 0 so server and client render the same markup (no hydration mismatch).
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduced) { if (reduced) setDisplay(value); return; }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      <span aria-hidden>
        {display}
        {suffix}
      </span>
    </span>
  );
}
