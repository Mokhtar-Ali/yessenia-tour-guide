"use client";

import { useRef, useState } from "react";
import type { Tour } from "@/data/tours";
import type { Locale } from "@/lib/i18n";
import { TourCard, type TourCardLabels } from "./TourCard";

type ToursCarouselProps = {
  tours: Tour[];
  locale: Locale;
  labels: TourCardLabels;
};

/** Swipeable, snap-scrolling row of tour cards with previous/next buttons. */
export function ToursCarousel({ tours, locale, labels }: ToursCarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  function update() {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  function scrollByPage(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  const arrow =
    "flex h-12 w-12 items-center justify-center rounded-full border border-burgundy text-xl text-burgundy transition hover:bg-burgundy hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-burgundy";

  return (
    <div>
      <div className="mb-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => scrollByPage(-1)}
          disabled={!canPrev}
          className={arrow}
          aria-label={locale === "es" ? "Anterior" : "Previous"}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByPage(1)}
          disabled={!canNext}
          className={arrow}
          aria-label={locale === "es" ? "Siguiente" : "Next"}
        >
          →
        </button>
      </div>

      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-6 pt-4 sm:-mx-8 sm:px-8"
      >
        {tours.map((tour, index) => (
          <div key={tour.slug} className="flex w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <TourCard tour={tour} locale={locale} labels={labels} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
