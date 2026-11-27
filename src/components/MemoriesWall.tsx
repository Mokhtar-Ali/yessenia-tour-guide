"use client";

import { useCallback, useEffect, useState } from "react";

type Props = { title: string; text: string; alt: string; files: string[]; boardIdx: number[] };

export function MemoriesWall({ title, text, alt, files, boardIdx }: Props) {
  const [open, setOpen] = useState<number | null>(null);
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl font-light text-foreground sm:text-5xl">{title}</h2>
        <p className="mt-3 max-w-xl text-base text-foreground/70">{text}</p>
      </div>

      <ul className="mx-auto mt-10 grid max-w-[1400px] grid-cols-4 gap-3 px-4 sm:grid-cols-6 sm:gap-4 lg:grid-cols-9">
        {boardIdx.map((fileIdx, n) => {
          const file = files[fileIdx];
          const dur = 5 + (n % 5);
          const delay = -(n % 7) * 0.9;
          const tilt = ((n * 37) % 9) - 4; // -4..4 degrees
          return (
            <li
              key={file}
              data-reveal="up"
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
