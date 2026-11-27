type InstagramFeedProps = {
  /** Instagram post or reel codes, the part after /p/ in the link. */
  codes: string[];
  title: string;
};

/** Official Instagram embeds in a swipeable row. Each one links back to the post on Instagram. */
export function InstagramFeed({ codes, title }: InstagramFeedProps) {
  return (
    <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8">
      {codes.map((code) => (
        <iframe
          key={code}
          src={`https://www.instagram.com/p/${code}/embed/`}
          title={`${title} ${code}`}
          loading="lazy"
          scrolling="no"
          allow="encrypted-media"
          className="h-[34rem] w-[19.5rem] shrink-0 snap-start rounded-2xl border border-line bg-white sm:w-[22rem]"
        />
      ))}
    </div>
  );
}
