import { CardImages } from "./CardImages";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import type { Tour } from "@/data/tours";
import { formatUsd } from "@/lib/pricing";
import { delay } from "@/lib/reveal";

export type TourCardLabels = Dictionary["toursPage"] & Dictionary["tour"];

type TourCardProps = {
  tour: Tour;
  locale: Locale;
  labels: TourCardLabels;
  /** Position in its row, used to stagger the image reveal. */
  index?: number;
};

export function TourCard({ tour, locale, labels, index = 0 }: TourCardProps) {
  const href = localePath(locale, `/tours/${tour.slug}`);
  return (
    <Link
      href={href}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgba(109,18,48,0.45)]"
    >
      <div
        suppressHydrationWarning data-reveal="img"
        style={delay((index % 3) * 120)}
        className="relative aspect-[5/4] overflow-hidden bg-blush"
      >
        <CardImages images={tour.images} alt={tour.name[locale]} index={index} />
        {tour.category && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-burgundy">
            {tour.category[locale]}
          </span>
        )}
        {tour.durationHours !== undefined && (
          <span className="absolute bottom-4 right-4 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {tour.durationHours}h
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-2xl font-semibold leading-snug text-foreground">{tour.name[locale]}</h3>
        <p className="mt-2 text-sm font-medium text-burgundy">{tour.summary[locale]}</p>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted">{tour.description[locale]}</p>
        {tour.maxGuests !== undefined && (
          <p className="mt-4 text-xs font-semibold text-foreground/70">
            {labels.upTo.replace("{n}", String(tour.maxGuests))}
          </p>
        )}

        {tour.included && (
          <div className="mt-5 border-t border-line pt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">{labels.included}</p>
            <ul className="mt-3 space-y-2">
              {tour.included[locale].slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                  <span className="text-burgundy">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex-1" />

        <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
          <div>
            {tour.priceUsd !== undefined ? (
              <>
                <p className="text-xs uppercase tracking-widest text-muted">{labels.from}</p>
                <p className="text-xl font-bold text-burgundy">
                  {formatUsd(tour.priceUsd)} <span className="text-xs font-normal text-muted">{labels.perPerson}</span>
                </p>
              </>
            ) : (
              <p className="text-sm font-medium text-muted">{labels.priceOnWhatsApp}</p>
            )}
          </div>
          <span className="text-sm font-semibold text-burgundy transition group-hover:translate-x-1">
            {labels.details} →
          </span>
        </div>
      </div>
    </Link>
  );
}
