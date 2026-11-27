import { cacheLife } from "next/cache";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { INSTAGRAM_URL } from "@/data/instagram";
import { whatsappHref } from "@/lib/whatsapp";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ locale, dict }: FooterProps) {
  const year = await getYear();
  return (
    <footer className="bg-burgundy-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl font-semibold">{dict.brand.name}</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">{dict.brand.tagline}</p>
        </div>
        <nav className="flex flex-col gap-3 text-sm" aria-label="Footer">
          <Link href={localePath(locale, "/tours")} className="text-white/80 hover:text-white">
            {dict.nav.tours}
          </Link>
          <Link href={localePath(locale, "/about")} className="text-white/80 hover:text-white">
            {dict.nav.about}
          </Link>
          <Link href={localePath(locale, "/contact")} className="text-white/80 hover:text-white">
            {dict.nav.contact}
          </Link>
        </nav>
        <div className="text-sm text-white/70">
          <p>Medellín, Colombia</p>
          <a
            href={whatsappHref(localePath(locale, "/contact"), dict.whatsapp.message)}
            className="mt-3 block text-white/80 hover:text-white"
          >
            WhatsApp
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="mt-2 block text-white/80 hover:text-white">
            Instagram
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-white sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {year} {dict.brand.name}. {dict.footer.rights}
          </p>
          <a
            href="https://cleopatrasolutions.com/"
            target="_blank"
            rel="noopener"
            className="underline-offset-4 transition hover:underline"
          >
            {dict.footer.made}
          </a>
        </div>
      </div>
    </footer>
  );
}
