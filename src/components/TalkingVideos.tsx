type Item = { code: string; label: string; slide?: number };

/** Instagram's own player, so each frame shows the post's real thumbnail. Three equal-height frames. */
export function TalkingVideos({ items, open }: { items: Item[]; play?: string; open: string }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {items.map((item) => {
        const q = item.slide ? `?img_index=${item.slide}` : "";
        return (
          <li key={item.code} className="flex flex-col gap-3">
            <div className="h-[640px] overflow-hidden rounded-3xl border border-white/15 bg-white">
              <iframe
                src={`https://www.instagram.com/p/${item.code}/embed/${q}`}
                title={item.label}
                loading="lazy"
                className="h-full w-full"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            </div>
            <a
              href={`https://www.instagram.com/p/${item.code}/${q}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 underline-offset-4 hover:underline"
            >
              {open}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
