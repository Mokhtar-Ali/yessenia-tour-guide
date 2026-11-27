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
  const wa = whatsappHref(localePath(locale, "/contact"), dict.whatsapp.message);
  const link = "group inline-flex items-center gap-2 text-lg font-medium text-white/80 transition hover:text-white";
  const arrow = <span aria-hidden="true" className="-translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>;
  const circle =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:-translate-y-0.5 hover:border-white hover:text-white";
  return (
    <footer className="relative overflow-hidden bg-burgundy-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-20 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-5xl font-semibold leading-none">{dict.brand.name}</p>
          <p className="mt-5 max-w-xs text-lg text-white/70">{dict.brand.tagline}</p>
          <div className="mt-8 flex gap-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram" className={circle}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={wa} aria-label="WhatsApp" className={circle}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.2l-4.5 1.3z" />
                <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z" />
              </svg>
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{dict.footer.explore}</p>
          <ul className="mt-6 space-y-4">
            <li><Link href={localePath(locale, "/tours")} className={link}>{dict.nav.tours} {arrow}</Link></li>
            <li><Link href={`${localePath(locale, "/tours")}#itinerary`} className={link}>{dict.featured.makeItinerary} {arrow}</Link></li>
            <li><Link href={localePath(locale, "/about")} className={link}>{dict.nav.about} {arrow}</Link></li>
            <li><Link href={localePath(locale, "/contact")} className={link}>{dict.nav.contact} {arrow}</Link></li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{dict.nav.contact}</p>
          <ul className="mt-6 space-y-4">
            <li><a href={wa} className={link}>WhatsApp {arrow}</a></li>
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={link}>Instagram {arrow}</a></li>
            <li className="text-lg text-white/55">Medellín, Colombia</li>
          </ul>
        </div>

        <div className="md:text-right">
          <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white/80 transition hover:-translate-y-0.5 hover:border-white hover:text-white">
            {dict.footer.top} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="font-display pointer-events-none select-none whitespace-nowrap px-5 pb-6 text-center text-[10.5vw] font-semibold leading-[1.1] text-white/[0.05] sm:px-8"
      >
        {dict.brand.name}
      </p>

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
