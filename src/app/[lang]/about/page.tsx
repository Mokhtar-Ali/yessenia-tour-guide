import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { delay } from "@/lib/reveal";
import { Words } from "@/components/words";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { media } from "@/lib/media";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.nav.about };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const strip = ["m05", "m21", "m37", "m52", "m09", "m14", "m26", "m31", "m44", "m58", "m64", "m70"];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-burgundy-deep pb-28 pt-36 text-white lg:pb-36">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_30%,#8f1b43_0%,#6d1230_35%,#470a1e_75%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p suppressHydrationWarning data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
              {dict.about.eyebrow}
            </p>
            <h1 className="font-display mt-4 text-[clamp(3rem,7vw,6.5rem)] font-light leading-[1.02]">
              <Words text={dict.about.title} emphasis="Yessenia" />
            </h1>
            <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-white/80">
              {dict.about.paragraphs.map((paragraph, index) => (
                <p key={index} suppressHydrationWarning data-reveal="up" style={delay(300 + index * 120)}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div suppressHydrationWarning data-reveal="up" style={delay(650)} className="mt-10 flex flex-wrap gap-3">
              <Link href={localePath(lang, "/tours")} className="btn-signal rounded-full px-7 py-3.5 font-semibold">
                {dict.hero.cta}
              </Link>
              <Link
                href={`${localePath(lang, "/tours")}#itinerary`}
                className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                {dict.featured.makeItinerary}
              </Link>
            </div>
          </div>

          <div suppressHydrationWarning data-reveal="img" style={delay(200)} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-white/25" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-burgundy">
              <Image
                src={media("about me.jpeg")}
                alt="Yessenia"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-20" aria-label="Guests on tour with Yessenia">
        <div className="about-marquee flex w-max gap-5 will-change-transform">
          {[...strip, ...strip].map((id, index) => (
            <div
              key={`${id}-${index}`}
              aria-hidden={index >= strip.length ? "true" : undefined}
              className={`relative h-[22rem] w-[17.6rem] shrink-0 overflow-hidden rounded-3xl bg-blush ${index % 2 ? "translate-y-6" : ""}`}
            >
              <Image
                src={`/images/memories/${id}.webp`}
                alt={index < strip.length ? "Guests on a tour with Yessenia" : ""}
                fill
                sizes="282px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
