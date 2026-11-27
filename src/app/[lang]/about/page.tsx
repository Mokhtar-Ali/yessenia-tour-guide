import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { delay } from "@/lib/reveal";
import { Words } from "@/components/words";
import { getDictionary, isLocale } from "@/lib/i18n";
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

  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-40 sm:px-8 lg:grid-cols-2">
      <div suppressHydrationWarning data-reveal="img" className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-burgundy-deep">
        <Image
          src={media("about me.jpeg")}
          alt="Yessenia"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="self-center">
        <p suppressHydrationWarning data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
          {dict.about.eyebrow}
        </p>
        <h1 className="mt-3 text-5xl font-light sm:text-7xl">
          <Words text={dict.about.title} />
        </h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
          {dict.about.paragraphs.map((paragraph, index) => (
            <p key={index} suppressHydrationWarning data-reveal="up" style={delay(index * 100)}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
