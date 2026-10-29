import Link from "next/link";
import { notFound } from "next/navigation";
import { CountUp } from "@/components/CountUp";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { ToursCarousel } from "@/components/ToursCarousel";
import { Words } from "@/components/words";
import { tours } from "@/data/tours";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { delay } from "@/lib/reveal";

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
              <p data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
                {dict.featured.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-5xl font-semibold text-foreground sm:text-6xl">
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

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <p data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
          {dict.why.eyebrow}
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-5xl font-semibold text-foreground sm:text-6xl">
          <Words text={dict.why.title} />
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.why.items.map((item, index) => (
            <div key={item.title} data-reveal="up" style={delay(index * 100)} className="h-full border-t-2 border-burgundy pt-6">
              <p className="font-display text-2xl font-semibold text-foreground">{item.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-burgundy-deep py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {dict.video.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-5xl font-semibold sm:text-6xl">
            <Words text={dict.video.title} />
          </h2>
          <div className="mt-12">
            <div
              data-reveal="img"
              className="aspect-video overflow-hidden rounded-3xl border border-white/15"
            >
              <iframe
                src="https://www.youtube-nocookie.com/embed/UIu95uh2Z7E?start=9&rel=0"
                title="Yessenia tour video"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <p data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
          {dict.testimonials.eyebrow}
        </p>
        <h2 className="font-display mt-3 text-5xl font-semibold text-foreground sm:text-6xl">
          <Words text={dict.testimonials.title} />
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {dict.testimonials.items.map((item, index) => (
            <figure
              key={index}
              data-reveal="up"
              style={delay(index * 100)}
              className="flex h-full flex-col rounded-3xl border border-line bg-white p-8"
            >
              <span className="font-display text-6xl leading-none text-gold">“</span>
              <blockquote className="mt-2 flex-1 text-base leading-relaxed text-foreground/80">{item.quote}</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold text-burgundy">{item.name}</span>
                <span className="text-muted"> · {item.from}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-blush py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
            {dict.faq.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-5xl font-semibold text-foreground">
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
          <h2 className="font-display text-5xl font-semibold sm:text-6xl">
            <Words text={dict.cta.title} />
          </h2>
          <p data-reveal="up" style={delay(250)} className="mt-5 text-lg text-white/80">
            {dict.cta.text}
          </p>
          <div data-reveal="up" style={delay(400)}>
            <Link
              href={localePath(lang, "/tours")}
              className="mt-9 inline-block rounded-full bg-white px-9 py-4 font-semibold text-burgundy transition hover:-translate-y-0.5 hover:bg-gold hover:text-burgundy-deep"
            >
              {dict.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
