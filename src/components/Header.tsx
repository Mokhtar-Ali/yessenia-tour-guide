"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";

type HeaderProps = {
  locale: Locale;
  nav: Dictionary["nav"];
  brand: Dictionary["brand"];
};


function Flag({ code }: { code: Locale }) {
  if (code === "en") {
    return (
      <svg viewBox="0 0 28 20" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <rect width="28" height="20" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#b22234" />
        ))}
        <rect width="12" height="10.8" fill="#3c3b6e" />
        {[2, 6, 10].flatMap((x) => [2.2, 5.4, 8.6].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#fff" />))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 20" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="28" height="10" fill="#fcd116" />
      <rect y="10" width="28" height="5" fill="#003893" />
      <rect y="15" width="28" height="5" fill="#ce1126" />
    </svg>
  );
}

export function Header({ locale, nav, brand }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages that open with a dark burgundy hero: home, tours, tour detail. Header text is white there until you scroll.
  const darkHero = /^\/(en|es)(\/tours(\/.*)?|\/about)?$/.test(pathname);
  const light = darkHero && !scrolled && !open;

  const pathFor = (target: Locale) => pathname.replace(/^\/(en|es)/, `/${target}`) || `/${target}`;

  const links = [
    { href: localePath(locale), label: nav.home },
    { href: localePath(locale, "/tours"), label: nav.tours },
    { href: localePath(locale, "/about"), label: nav.about },
    { href: localePath(locale, "/contact"), label: nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white/90 shadow-[0_1px_0_var(--line)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href={localePath(locale)} className={`font-display relative top-1 -ml-3 rounded-full py-1.5 pl-2.5 pr-4 text-[1.7rem] font-semibold tracking-tight transition-colors sm:ml-0 sm:top-0 sm:p-0 sm:text-3xl ${light ? "bg-burgundy-deep/85 text-white backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none" : "text-burgundy"}`}>
          {brand.name}
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative py-2 text-[15px] font-bold tracking-wide transition-colors ${
                light
                  ? pathname === link.href
                    ? "text-white"
                    : "text-white/85 hover:text-white"
                  : pathname === link.href
                    ? "text-burgundy"
                    : "text-foreground/80 hover:text-burgundy"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-[3px] origin-left rounded-full transition-transform duration-300 ease-out ${
                  light ? "bg-white" : "bg-burgundy"
                } ${pathname === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
              />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-3 rounded-full border px-2 py-1.5 transition ${light ? "border-white/40" : "border-line"}`}
            role="group"
            aria-label="Language"
          >
            {(["en", "es"] as const).map((code) => (
              <Link
                key={code}
                href={pathFor(code)}
                aria-label={code === "en" ? "English" : "Español"}
                aria-current={locale === code ? "true" : undefined}
                className={`block h-8 w-8 overflow-hidden rounded-full transition ${
                  locale === code
                    ? `ring-2 ring-offset-2 ${light ? "ring-white ring-offset-transparent" : "ring-burgundy ring-offset-white"}`
                    : "opacity-55 hover:opacity-100"
                }`}
              >
                <Flag code={code} />
              </Link>
            ))}
          </div>
          <Link
            href={localePath(locale, "/tours")}
            className="btn-signal hidden rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-block"
          >
            {nav.book}
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className={`h-0.5 w-6 transition ${light ? "bg-white" : "bg-burgundy"} ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 transition ${light ? "bg-white" : "bg-burgundy"} ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 transition ${light ? "bg-white" : "bg-burgundy"} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg font-bold text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={localePath(locale, "/tours")}
            onClick={() => setOpen(false)}
            className="btn-signal mt-3 block rounded-full px-5 py-3 text-center font-semibold"
          >
            {nav.book}
          </Link>
        </nav>
      )}
    </header>
  );
}
