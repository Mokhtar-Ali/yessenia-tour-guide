"use client";

import { useState } from "react";

type Item = { code: string; label: string };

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
                src={`https://www.instagram.com/p/${item.code}/embed`}
                title={item.label}
                className="absolute inset-0 h-full w-full bg-white"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setActive(item.code)}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white transition hover:bg-white/5"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-2xl">▶</span>
                <span className="text-lg font-light">{item.label}</span>
                <span className="text-sm text-white/70">{play}</span>
              </button>
            )}
          </div>
          <a
            href={`https://www.instagram.com/p/${item.code}/`}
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
