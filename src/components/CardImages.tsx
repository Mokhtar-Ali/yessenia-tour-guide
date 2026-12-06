"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

type CardImagesProps = {
  images: string[];
  alt: string;
  /** Offsets the start so neighbouring cards do not flip at the same moment. */
  index?: number;
};

const MAIN_IMAGES = 4;
const INTERVAL_MS = 3000;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** The tour's four main photos, crossfading every 3 seconds. Pauses on hover and shows only the cover with reduced motion. */
export function CardImages({ images, alt, index = 0 }: CardImagesProps) {
  const main = images.slice(0, MAIN_IMAGES);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED).matches, () => false);

  useEffect(() => {
    if (main.length < 2 || paused || reduce) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => setActive((current) => (current + 1) % main.length), INTERVAL_MS);
    }, (index % 4) * 500);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [main.length, paused, reduce, index]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {main.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          fill
          quality={85}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-opacity duration-1000 group-hover:scale-105 ${i === active ? "opacity-100" : "opacity-0"}`}
          priority={index === 0 && i === 0}
        />
      ))}
      {main.length > 1 && (
        <div className="absolute bottom-4 left-4 flex gap-1.5" aria-hidden="true">
          {main.map((src, i) => (
            <span key={src} className={`h-1.5 rounded-full bg-white transition-all ${i === active ? "w-5 opacity-100" : "w-1.5 opacity-60"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
