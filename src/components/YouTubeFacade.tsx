"use client";

import { useState } from "react";

type YouTubeFacadeProps = {
  videoId: string;
  title: string;
  start?: number;
  playLabel: string;
};

/**
 * Shows YouTube's largest thumbnail with a play button and only loads the player on click.
 * The stock embed shows a small blurred poster, which looked pixelated on wide screens.
 */
export function YouTubeFacade({ videoId, title, start = 0, playLabel }: YouTubeFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?start=${start}&rel=0&autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="h-full w-full"
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`${playLabel}: ${title}`} className="group relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        loading="lazy"
        onLoad={(event) => {
          // YouTube answers with a tiny 120px placeholder when no max-res thumbnail exists.
          if (event.currentTarget.naturalWidth <= 120) setPoster(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`);
        }}
        onError={() => setPoster(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
        className="h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
      <span className="btn-signal absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-3xl">
        ▶
      </span>
    </button>
  );
}
