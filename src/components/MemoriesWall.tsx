"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = { title: string; text: string; alt: string; all: string; files: string[]; boardIdx: number[] };


const COLS = 10;
const ROWS = 4;
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** A tight 10 x 4 spread, no jitter, so tiles overlap evenly and leave no gaps. The middle is left for the panel. */
function scatterSlots() {
  const slots: { left: number; top: number; width: number; tilt: number; depth: number }[] = [];
  const width = 12.6;
  const heightPct = width * 1.25 * (1500 / 800); // tile height as % of the board height
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if ((c === 4 || c === 5) && (r === 1 || r === 2)) continue;
      const n = r * COLS + c;
      slots.push({
        left: Math.round(((c + 0.5) * (100 / COLS) - width / 2) * 100) / 100,
        top: Math.round(((r + 0.5) * (100 / ROWS) - heightPct / 2) * 100) / 100,
        width,
        tilt: (rnd(n + 7) - 0.5) * 9,
        depth: 0.3 + rnd(n + 11) * 0.7,
      });
    }
  }
  return slots;
}
const SLOTS = scatterSlots();

function ScatterTile({
  file, alt, slot, n, progress, onOpen,
}: {
  file: string; alt: string; slot: (typeof SLOTS)[number]; n: number; progress: MotionValue<number>; onOpen: () => void;
}) {
  const y = useTransform(progress, [0, 1], [slot.depth * 22, slot.depth * -22]);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (n % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{ y, rotate: slot.tilt, left: `${slot.left}%`, top: `${slot.top}%`, width: `${slot.width}%`, zIndex: 5 + (n % 3) }}
      className="absolute hover:!z-[25]"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={alt}
        className="memory-tile block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-lg bg-white p-1.5 shadow-lg transition-[transform,box-shadow] duration-300 ease-out hover:scale-[1.3] hover:shadow-2xl focus-visible:scale-[1.3]"
        style={{ animation: `memory-float ${5 + (n % 5)}s ease-in-out ${-(n % 7) * 0.9}s infinite`, ["--tilt" as string]: "0deg" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/memories/${file}`} alt={alt} width={480} height={600} className="h-full w-full rounded-[4px] object-cover" />
      </button>
    </motion.div>
  );
}

export function MemoriesWall({ title, text, alt, all, files, boardIdx }: Props) {
  const featured = Math.max(0, files.indexOf("m07.webp"));
  const [open, setOpen] = useState<number | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: boardRef, offset: ["start end", "end start"] });
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + files.length) % files.length)),
    [files.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <section className="overflow-hidden bg-blush py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:hidden">
        <h2 className="max-w-2xl text-3xl font-light text-foreground sm:text-5xl">{title}</h2>
        <p className="mt-3 max-w-xl text-base text-foreground/70">{text}</p>
      </div>

      <ul className="mx-auto mt-10 grid lg:hidden max-w-[1400px] grid-cols-4 gap-3 px-4 sm:grid-cols-6 sm:gap-4 lg:grid-cols-9">
        {boardIdx.map((fileIdx, n) => {
          const file = files[fileIdx];
          const dur = 5 + (n % 5);
          const delay = -(n % 7) * 0.9;
          const tilt = ((n * 37) % 9) - 4; // -4..4 degrees
          return (
            <li
              key={file}
              suppressHydrationWarning data-reveal="up"
              style={{ transitionDelay: `${(n % 9) * 60}ms` }}
              className={n % 4 === 1 ? "sm:translate-y-6" : n % 4 === 3 ? "sm:-translate-y-3" : ""}
            >
              <button
                type="button"
                onClick={() => setOpen(fileIdx)}
                aria-label={alt}
                className="memory-tile group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-xl bg-white shadow-md ring-4 ring-white transition-[transform,box-shadow] duration-300 ease-out hover:z-20 hover:scale-[1.35] hover:shadow-2xl focus-visible:z-20 focus-visible:scale-[1.35]"
                style={
                  {
                    "--tilt": `${tilt}deg`,
                    animation: `memory-float ${dur}s ease-in-out ${delay}s infinite`,
                  } as React.CSSProperties
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/memories/${file}`}
                  alt={alt}
                  width={480}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div ref={boardRef} className="relative mx-auto hidden aspect-[1500/800] w-full max-w-[1500px] lg:block">
        <div className="absolute left-1/2 top-1/2 z-[30] flex w-[min(30%,420px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[2rem] bg-blush px-8 py-14 text-center shadow-2xl ring-1 ring-burgundy/10">
          <h2 className="font-display text-5xl font-light leading-none text-burgundy xl:text-6xl">{title}</h2>
          <p className="mt-4 max-w-xs text-base text-foreground/70">{text}</p>
          <button
            type="button"
            onClick={() => setOpen(featured)}
            className="mt-6 rounded-full border border-burgundy px-6 py-2.5 text-sm font-semibold text-burgundy transition hover:bg-burgundy hover:text-white"
          >
            {all}
          </button>
        </div>
        {SLOTS.map((slot, n) => {
          const fileIdx = boardIdx[n % boardIdx.length];
          return <ScatterTile key={n} file={files[fileIdx]} alt={alt} slot={slot} n={n} progress={scrollYProgress} onOpen={() => setOpen(fileIdx)} />;
        })}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={files[open]}
            src={`/images/memories/full/${files[open]}`}
            alt={alt}
            className="memory-zoom max-h-[88vh] w-auto max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => (e.stopPropagation(), step(-1))}
            className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-2xl text-white backdrop-blur hover:bg-white/30"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => (e.stopPropagation(), step(1))}
            className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-2xl text-white backdrop-blur hover:bg-white/30"
          >
            ›
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 h-11 w-11 rounded-full bg-white/15 text-xl text-white backdrop-blur hover:bg-white/30"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
