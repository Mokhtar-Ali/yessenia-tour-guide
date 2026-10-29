"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type ScrollRevealTextProps = {
  text: string;
  className?: string;
  /** Finish earlier, for text near the bottom of a page where the scroll runs out. */
  tight?: boolean;
};

/** Words fade from faint to solid one after another as the text scrolls up the screen. */
export function ScrollRevealText({ text, className, tight = false }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: tight ? ["start 0.95", "end 0.9"] : ["start 0.9", "end 0.5"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const start = (index / words.length) * 0.85;
          return (
            <Word key={`${word}-${index}`} progress={scrollYProgress} range={[start, start + 0.15]} reduce={Boolean(reduce)}>
              {word}
            </Word>
          );
        })}
      </span>
    </p>
  );
}

type WordProps = {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
};

function Word({ children, progress, range, reduce }: WordProps) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={reduce ? undefined : { opacity, y }} className="mr-[0.26em] inline-block">
      {children}
    </motion.span>
  );
}
