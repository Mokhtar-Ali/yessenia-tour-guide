import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ItineraryBuilder } from "@/components/ItineraryBuilder";
import { ToursGrid } from "@/components/ToursGrid";
import { Words } from "@/components/words";
import { tours } from "@/data/tours";
import { getDictionary, isLocale } from "@/lib/i18n";
import { delay } from "@/lib/reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/tours">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.nav.tours, description: dict.toursPage.subtitle };
}

export default async function ToursPage({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <section className="bg-burgundy-deep pb-20 pt-40 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p suppressHydrationWarning data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
            {dict.toursPage.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-5xl font-light sm:text-7xl">
            <Words text={dict.toursPage.title} />
          </h1>
          <p suppressHydrationWarning data-reveal="up" style={delay(250)} className="mt-6 max-w-xl text-lg text-white/75">
            {dict.toursPage.subtitle}
          </p>
          <p suppressHydrationWarning data-reveal="up" style={delay(400)} className="mt-8 max-w-2xl text-xl font-semibold leading-snug text-white">
            {dict.toursPage.cta}
          </p>
          <div suppressHydrationWarning data-reveal="up" style={delay(550)} className="mt-6 flex flex-wrap gap-3">
            <a href="#tours" className="btn-signal rounded-full px-7 py-3.5 font-semibold">{dict.toursPage.ctaTour}</a>
            <a href="#itinerary" className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10">{dict.featured.makeItinerary}</a>
          </div>
        </div>
      </section>

      <section id="tours" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8">
        <ToursGrid tours={tours} locale={lang} labels={{ ...dict.toursPage, ...dict.tour }} />
      </section>

      <section id="itinerary" className="scroll-mt-24 bg-blush py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">{dict.itinerary.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-light sm:text-5xl">{dict.itinerary.title}</h2>
          <p className="mt-4 max-w-xl text-muted">{dict.itinerary.text}</p>
          <div className="mt-10">
            <ItineraryBuilder
              locale={lang}
              tours={tours.map((t) => ({ slug: t.slug, name: t.name[lang], priceUsd: t.priceUsd }))}
              labels={dict.itinerary}
            />
          </div>
        </div>
      </section>
    </>
  );
}
