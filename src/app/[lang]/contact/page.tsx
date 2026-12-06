import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Words } from "@/components/words";
import { getDictionary, isLocale } from "@/lib/i18n";
import { delay } from "@/lib/reveal";
import { whatsappHref } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.nav.contact };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const wa = whatsappHref("#", dict.whatsapp.message);

  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-40 sm:px-8 lg:grid-cols-2">
      <div>
        <p suppressHydrationWarning data-reveal="up" className="text-xs font-semibold uppercase tracking-[0.25em] text-burgundy">
          {dict.contact.eyebrow}
        </p>
        <h1 className="mt-3 text-5xl font-light sm:text-7xl">
          <Words text={dict.contact.title} />
        </h1>
        <p suppressHydrationWarning data-reveal="up" style={delay(250)} className="mt-6 max-w-md text-lg text-foreground/75">
          {dict.contact.text}
        </p>
      </div>
      <div suppressHydrationWarning data-reveal="up" style={delay(300)}>
        <a
          href={wa}
          target="_blank"
          rel="noopener"
          className="btn-signal inline-block rounded-full px-9 py-4 text-center font-semibold"
        >
          {dict.whatsapp.label}
        </a>
      </div>
    </section>
  );
}
