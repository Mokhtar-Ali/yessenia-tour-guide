import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "images", "memories");

/** One board of recent guests. Every photo is the same 4:5 size; a few sit slightly tilted like prints on a wall. */
export function MemoriesBoard({ title, text, alt }: { title: string; text: string; alt: string }) {
  const files = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".webp"))
    .sort();

  return (
    <section className="bg-blush py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl font-light text-foreground sm:text-5xl">{title}</h2>
        <p className="mt-4 max-w-xl text-base text-foreground/70">{text}</p>
      </div>
      <div className="mx-auto mt-12 max-w-[1500px] px-2 sm:px-4">
        <ul className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 sm:gap-2 lg:grid-cols-7 xl:grid-cols-9">
          {files.map((file, i) => {
            const tilt = i % 7 === 0 ? "-rotate-2" : i % 5 === 0 ? "rotate-1" : "";
            return (
              <li
                key={file}
                className={`relative aspect-[4/5] overflow-hidden rounded-md bg-white shadow-sm transition-transform duration-300 hover:z-10 hover:scale-105 ${tilt}`}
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
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
