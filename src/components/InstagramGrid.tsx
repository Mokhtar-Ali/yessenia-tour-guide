import Image from "next/image";
import { INSTAGRAM_URL, instagramPosts } from "@/data/instagram";
import { media } from "@/lib/media";

type InstagramGridProps = {
  cta: string;
};

/** A plain grid of her own photos, each linking to the post. Shows nothing until at least 3 posts have a photo. */
export function InstagramGrid({ cta }: InstagramGridProps) {
  const posts = instagramPosts.filter((post) => post.image).slice(0, 6);
  if (posts.length < 3) return null;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {posts.map((post) => (
          <a
            key={post.code}
            href={`https://www.instagram.com/p/${post.code}/`}
            target="_blank"
            rel="noopener"
            className="group relative aspect-square overflow-hidden rounded-2xl bg-blush"
          >
            <Image
              src={media(post.image as string)}
              alt={post.alt ?? ""}
              fill
              sizes="(min-width: 640px) 33vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </a>
        ))}
      </div>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="mt-6 inline-block text-sm font-semibold text-burgundy underline-offset-4 hover:underline">
        {cta}
      </a>
    </div>
  );
}
