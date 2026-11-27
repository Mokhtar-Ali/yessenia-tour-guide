"use client";

import { useState } from "react";

type Item = { code: string; label: string; poster: string; slide?: number };

/** Three equal frames. The Instagram player only loads after a tap, so the page stays light. */
export function TalkingVideos({ items, play, open }: { items: Item[]; play: string; open: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.code} className="flex flex-col gap-3">
          <div className="relative aspect-[9/14] overflow-hidden rounded-3xl border border-white/15 bg-burgundy">
            {active === item.code ? (
              <iframe
                src={`https://www.instagram.com/p/${item.code}/embed/${item.slide ? `?img_index=${item.slide}` : ""}`}
                title={item.label}
                className="absolute inset-0 h-full w-full bg-white"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setActive(item.code)}
                className="group absolute inset-0 flex flex-col items-center justify-end gap-3 p-6 text-center text-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/25 text-2xl backdrop-blur transition group-hover:scale-110">▶</span>
                <span className="relative text-lg font-light">{item.label}</span>
                <span className="relative text-sm text-white/80">{play}</span>
              </button>
            )}
          </div>
          <a
            href={`https://www.instagram.com/p/${item.code}/${item.slide ? `?img_index=${item.slide}` : ""}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white/70 underline-offset-4 hover:underline"
          >
            {open}
          </a>
        </li>
      ))}
    </ul>
  );
}
