import Link from "next/link";
import { notFound } from "next/navigation";
import { CountUp } from "@/components/CountUp";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { InstagramFeed } from "@/components/InstagramFeed";
import { ToursCarousel } from "@/components/ToursCarousel";
import { Words } from "@/components/words";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { tours } from "@/data/tours";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { delay } from "@/lib/reveal";

/** Posts and reels from Yessenia's Instagram, shown with Instagram's official embed. The first one is her trip planning reel. */
const instagramCodes = [
  "DVw_S8ikU6O",
  "DexQb4jp-Mb",
  "Dd2adNzlU8H",
  "DefnCJEkQhC",
  "DgJV-3gFTxY",
  "DgGx252lfLX",
  "DgBc0hGlZkk",
  "Dfn21MpFemP",
  "Df3MxEHFR-H",
  "Dce_9-4lRI4",
  "DbzWF5-lYcP",
  "DbEsHWKlYwc",
  "DZTAK-glAQK",
];

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <Hero locale={lang} hero={dict.hero} />
      <Marquee items={dict.marquee} />

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {dict.stats.map((stat, index) => (
            <div key={stat.label} data-reveal="up" style={delay(index * 80)}>
              <dt className="order-2 mt-1 text-sm text-muted">{stat.label}</dt>
              <dd className="font-display text-5xl font-semibold text-burgundy sm:text-6xl">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-32">
        <ScrollRevealText
          text={dict.statement}
          className="font-display text-4xl font-semibold leading-[1.15] text-burgundy-deep sm:text-6xl"
        />
      </section>

      <section className="bg-blush py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl font-light text-foreground sm:text-4xl">
                <Words text={dict.featured.title} />
              </h2>
            </div>
            <div data-reveal="up" style={delay(250)}>
              <Link
                href={localePath(lang, "/tours")}
                className="rounded-full border border-burgundy px-6 py-3 text-sm font-semibold text-burgundy transition hover:bg-burgundy hover:text-white"
              >
                {dict.featured.viewAll}
              </Link>
            </div>
          </div>

          <div data-reveal="up" className="mt-10">
            <ToursCarousel tours={tours} locale={lang} labels={{ ...dict.toursPage, ...dict.tour }} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="font-display max-w-md text-3xl font-light text-foreground sm:text-4xl">
            <Words text={dict.why.title} />
          </h2>
        </div>
        <ol className="divide-y divide-line border-y border-line">
          {dict.why.items.map((item, index) => (
            <li
              key={item.title}
              data-reveal="up"
              style={delay(index * 80)}
              className="grid grid-cols-[3.5rem_1fr] gap-4 py-8 sm:grid-cols-[5rem_1fr]"
            >
              <span className="font-display text-4xl font-light text-burgundy/40 sm:text-5xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-foreground">{item.title}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-burgundy-deep py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-light sm:text-4xl">
            <Words text={dict.video.title} />
          </h2>
          <div className="mt-12">
            <div
              data-reveal="img"
              className="aspect-video overflow-hidden rounded-3xl border border-white/15"
            >
              <YouTubeFacade videoId="UIu95uh2Z7E" start={9} title="Yessenia tour video" playLabel={dict.video.play} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <h2 className="font-display text-3xl font-light text-foreground sm:text-4xl">
          <Words text={dict.instagram.title} />
        </h2>
        <p data-reveal="up" style={delay(200)} className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          {dict.instagram.text}
        </p>
        <div data-reveal="up" style={delay(300)} className="mt-10">
          <InstagramFeed codes={instagramCodes} title={dict.instagram.title} />
        </div>
      </section>

      {/* Hidden until real guest messages replace the placeholders in the dictionaries (set testimonials.ready to true). */}
      {dict.testimonials.ready && (
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <h2 className="font-display text-3xl font-light text-foreground sm:text-4xl">
            <Words text={dict.testimonials.title} />
          </h2>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            {dict.testimonials.items.slice(0, 1).map((item) => (
              <figure key={item.name} data-reveal="up" className="flex flex-col justify-center">
                <span className="font-display text-8xl leading-none text-burgundy/25">“</span>
                <blockquote className="font-display -mt-4 text-3xl font-light leading-snug text-foreground sm:text-4xl">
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
                <figure key={item.name} data-reveal="up" style={delay((index + 1) * 120)}>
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

      <section className="bg-blush py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl font-light text-foreground sm:text-4xl">
            <Words text={dict.faq.title} />
          </h2>
          <div data-reveal="up" style={delay(250)} className="mt-10 divide-y divide-line border-y border-line">
            {dict.faq.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                  {item.q}
                  <span className="text-2xl text-burgundy transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-burgundy py-24 text-center text-white">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl font-light sm:text-4xl">
            <Words text={dict.cta.title} emphasis />
          </h2>
          <p data-reveal="up" style={delay(250)} className="mt-5 text-lg text-white/80">
            {dict.cta.text}
          </p>
          <div data-reveal="up" style={delay(400)}>
            <Link
              href={localePath(lang, "/tours")}
              className="btn-signal mt-9 inline-block rounded-full px-9 py-4 font-semibold"
            >
              {dict.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
