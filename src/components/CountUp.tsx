"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type CountUpProps = {
  /** Text such as "5,000+", "5.000+", "12" or "30%". The number counts up, the rest stays. */
  value: string;
  className?: string;
};

function parse(value: string) {
  const match = value.match(/^(\d[\d.,]*)(.*)$/);
  if (!match) return null;
  const separator = /[.,]/.exec(match[1])?.[0] ?? "";
  return { target: Number(match[1].replace(/[.,]/g, "")), separator, suffix: match[2] };
}

function format(n: number, separator: string) {
  const plain = String(n);
  return separator ? plain.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : plain;
}

/** Counts from zero up to the number the first time it scrolls into view. */
export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const parsed = parse(value);
    const el = ref.current;
    if (!inView || reduce || !parsed || !el) return;
    el.textContent = `${format(0, parsed.separator)}${parsed.suffix}`;
    const controls = animate(0, parsed.target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        el.textContent = `${format(Math.round(latest), parsed.separator)}${parsed.suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
