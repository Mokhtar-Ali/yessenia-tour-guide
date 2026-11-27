import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqGrid } from "@/components/FaqGrid";
import { Hero } from "@/components/Hero";
import { MemoriesBoard } from "@/components/MemoriesBoard";
import { TalkingVideos } from "@/components/TalkingVideos";
import { InstagramGrid } from "@/components/InstagramGrid";
import { ToursCarousel } from "@/components/ToursCarousel";
import Image from "next/image";
import { Words } from "@/components/words";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { instagramPosts } from "@/data/instagram";
import { tours } from "@/data/tours";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { media } from "@/lib/media";
import { delay } from "@/lib/reveal";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <Hero locale={lang} hero={dict.hero} itineraryLabel={dict.featured.makeItinerary} />

      <MemoriesBoard title={dict.memories.title} text={dict.memories.text} alt={dict.memories.alt} all={dict.memories.all} />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-light text-foreground sm:text-4xl">
                <Words text={dict.featured.title} />
              </h2>
              <p className="mt-3 text-base text-muted">{dict.featured.subtitle}</p>
            </div>
            <div suppressHydrationWarning data-reveal="up" style={delay(250)} className="flex flex-wrap gap-3">
              <Link
                href={localePath(lang, "/tours")}
                className="rounded-full border border-burgundy px-6 py-3 text-sm font-semibold text-burgundy transition hover:bg-burgundy hover:text-white"
              >
                {dict.featured.viewAll}
              </Link>
              <Link href={`${localePath(lang, "/tours")}#itinerary`} className="btn-signal rounded-full px-6 py-3 text-sm font-semibold">
                {dict.featured.makeItinerary}
              </Link>
            </div>
          </div>

          <div suppressHydrationWarning data-reveal="up" className="mt-10">
            <ToursCarousel tours={tours} locale={lang} labels={{ ...dict.toursPage, ...dict.tour }} />
          </div>
        </div>
      </section>

      <section className="bg-burgundy-deep py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="mb-10 max-w-2xl text-3xl font-light sm:text-4xl">{dict.talk.title}</h2>
          <TalkingVideos
            open={dict.talk.open}
            items={["DSLTwBVEX1T", "DVw_S8ikU6O", "DIxRrrjsDYp"].map((code, i) => ({ code, slide: undefined, label: dict.talk.items[i] }))}
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div suppressHydrationWarning data-reveal="img" className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl">
          <Image src={media("about me.jpeg")} alt="Yessenia" fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-light text-foreground sm:text-4xl">
            <Words text={dict.why.title} />
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {dict.why.lines.map((line, index) => (
              <li key={line} suppressHydrationWarning data-reveal="up" style={delay(index * 80)} className="py-5 text-lg text-foreground/90">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-burgundy-deep py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl font-light sm:text-4xl">
            <Words text={dict.video.title} />
          </h2>
          <div className="mt-12">
            <div
              suppressHydrationWarning data-reveal="img"
              className="aspect-video overflow-hidden rounded-3xl border border-white/15"
            >
              <YouTubeFacade videoId="UIu95uh2Z7E" start={9} title="Yessenia tour video" playLabel={dict.video.play} />
            </div>
          </div>
        </div>
      </section>

      {instagramPosts.filter((post) => post.image).length >= 3 && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <h2 className="text-3xl font-light text-foreground sm:text-4xl">
            <Words text={dict.instagram.title} />
          </h2>
          <div suppressHydrationWarning data-reveal="up" style={delay(200)} className="mt-10">
            <InstagramGrid cta={dict.instagram.cta} />
          </div>
        </section>
      )}

      {/* Hidden until real guest messages replace the placeholders in the dictionaries (set testimonials.ready to true). */}
      {dict.testimonials.ready && (
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <h2 className="text-3xl font-light text-foreground sm:text-4xl">
            <Words text={dict.testimonials.title} />
          </h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            {dict.testimonials.items.slice(0, 1).map((item) => (
              <figure key={item.name} suppressHydrationWarning data-reveal="up" className="flex flex-col justify-center">
                <span className="text-8xl leading-none text-burgundy/25">“</span>
                <blockquote className="-mt-4 text-3xl font-light leading-snug text-foreground sm:text-4xl">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-semibold text-burgundy">{item.name}</span>
                  <span className="text-muted"> · {item.from}</span>
                </figcaption>
              </figure>
            ))}
            <div className="flex flex-col gap-8 border-l border-line pl-8">
              {dict.testimonials.items.slice(1).map((item, index) => (
                <figure key={item.name} suppressHydrationWarning data-reveal="up" style={delay((index + 1) * 120)}>
                  <blockquote className="text-sm leading-relaxed text-foreground/80">{item.quote}</blockquote>
                  <figcaption className="mt-3 text-xs">
                    <span className="font-semibold text-burgundy">{item.name}</span>
                    <span className="text-muted"> · {item.from}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-blush py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{dict.faq.eyebrow}</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-light text-foreground sm:text-5xl">
            <Words text={dict.faq.title} />
          </h2>
          <div suppressHydrationWarning data-reveal="up" style={delay(250)} className="mt-10">
            <FaqGrid items={dict.faq.items} />
          </div>
        </div>
      </section>

      <section className="bg-burgundy py-24 text-center text-white">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-3xl font-light sm:text-4xl">
            <Words text={dict.cta.title} />
          </h2>
          <p suppressHydrationWarning data-reveal="up" style={delay(250)} className="mt-5 text-lg text-white/80">
            {dict.cta.text}
          </p>
          <div suppressHydrationWarning data-reveal="up" style={delay(400)} className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={localePath(lang, "/tours")} className="btn-signal inline-block rounded-full px-9 py-4 font-semibold">
              {dict.cta.button}
            </Link>
            <Link
              href={`${localePath(lang, "/tours")}#itinerary`}
              className="inline-block rounded-full border border-white/40 px-9 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              {dict.featured.makeItinerary}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
