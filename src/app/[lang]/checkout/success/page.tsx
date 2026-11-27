import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Words } from "@/components/words";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { delay } from "@/lib/reveal";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout/success">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.success.title, robots: { index: false } };
}

export default async function SuccessPage({ params }: PageProps<"/[lang]/checkout/success">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <section className="mx-auto max-w-2xl px-5 pb-32 pt-44 text-center">
      <div
        suppressHydrationWarning data-reveal="up"
        className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-burgundy text-4xl text-white"
      >
        ✓
      </div>
      <h1 className="mt-8 text-5xl font-light sm:text-6xl">
        <Words text={dict.success.title} />
      </h1>
      <p suppressHydrationWarning data-reveal="up" style={delay(250)} className="mt-6 text-lg leading-relaxed text-foreground/75">
        {dict.success.text}
      </p>
      <div suppressHydrationWarning data-reveal="up" style={delay(400)}>
        <Link
          href={localePath(lang)}
          className="mt-10 inline-block rounded-full bg-burgundy px-8 py-4 font-semibold text-white transition hover:bg-burgundy-deep"
        >
          {dict.success.home}
        </Link>
      </div>
    </section>
  );
}
