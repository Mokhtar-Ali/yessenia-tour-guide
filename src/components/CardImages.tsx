"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

type CardImagesProps = {
  images: string[];
  alt: string;
  /** Index of the card in the grid; the first card loads its cover with priority. */
  index?: number;
};

const MAIN_IMAGES = 4;
const FIRST_CHANGE_MS = 600;
const INTERVAL_MS = 2200;
const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Rests on the cover photo. While the pointer is over the card, the four main photos change slowly; on leave it returns to the cover. */
export function CardImages({ images, alt, index = 0 }: CardImagesProps) {
  const main = images.slice(0, MAIN_IMAGES);
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const reduce = useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED).matches, () => false);

  useEffect(() => {
    if (main.length < 2 || !hovering || reduce) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const next = () => setActive((current) => (current + 1) % main.length);
    const start = setTimeout(() => {
      next();
      timer = setInterval(next, INTERVAL_MS);
    }, FIRST_CHANGE_MS);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [main.length, hovering, reduce]);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setActive(0);
      }}
    >
      {main.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          fill
          quality={85}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-opacity duration-[1400ms] group-hover:scale-105 ${i === active ? "opacity-100" : "opacity-0"}`}
          priority={index === 0 && i === 0}
        />
      ))}
      {main.length > 1 && hovering && !reduce && (
        <div className="absolute bottom-4 left-4 flex gap-1.5" aria-hidden="true">
          {main.map((src, i) => (
            <span key={src} className={`h-1.5 rounded-full bg-white transition-all ${i === active ? "w-5 opacity-100" : "w-1.5 opacity-60"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
