import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { localePath } from "@/lib/i18n";
import { media } from "@/lib/media";
import { RevealObserver } from "@/components/reveal-observer";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

// Fonts are self-hosted from npm (@fontsource) so builds never depend on reaching Google Fonts.
const display = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    {
      path: "../../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

const body = localFont({
  variable: "--font-body",
  display: "swap",
  src: "../../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
});

// Runs before first paint so the hidden starting state of scroll reveals never flashes.
const revealScript =
  "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rv')}catch(e){}";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Public site address, used to build absolute links for social previews. Set NEXT_PUBLIC_SITE_URL once the domain is final. */
function siteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!configured) return "http://localhost:3000";
  return configured.startsWith("http") ? configured : `https://${configured}`;
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const title = `${dict.brand.name} | ${dict.brand.tagline}`;
  // A small copy made by Next's image optimizer: social apps such as WhatsApp skip preview images that are too large.
  const image = {
    url: `/_next/image?url=${encodeURIComponent(media("about me.jpeg"))}&w=640&q=75`,
    width: 640,
    height: 800,
    alt: dict.about.title,
  };
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: title,
      template: `%s | ${dict.brand.name}`,
    },
    description: dict.hero.subtitle,
    alternates: {
      languages: { en: "/en", es: "/es" },
    },
    openGraph: {
      type: "website",
      siteName: dict.brand.name,
      title,
      description: dict.hero.subtitle,
      locale: lang === "es" ? "es_CO" : "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: dict.hero.subtitle,
      images: [image.url],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${display.variable} ${body.variable} h-full`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        <Header locale={lang} nav={dict.nav} brand={dict.brand} />
        <main className="flex-1">{children}</main>
        <Footer locale={lang} dict={dict} />
        <WhatsAppButton label={dict.whatsapp.label} message={dict.whatsapp.message} fallbackHref={localePath(lang, "/contact")} />
        <RevealObserver />
      </body>
    </html>
  );
}
