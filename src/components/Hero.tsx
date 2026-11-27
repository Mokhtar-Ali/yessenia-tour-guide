"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { media } from "@/lib/media";
import { delay } from "@/lib/reveal";
import { Words } from "./words";

type HeroProps = {
  locale: Locale;
  hero: Dictionary["hero"];
  itineraryLabel: string;
};

export function Hero({ locale, hero, itineraryLabel }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const shift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-burgundy-deep lg:items-center">
      {/* TODO: replace this gradient with a hero video or photo of Medellín */}
      <motion.div
        style={{ y: shift }}
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,#8f1b43_0%,#6d1230_35%,#470a1e_70%,#1a0309_100%)]"
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-24 top-1/4 -z-10 h-[34rem] w-[34rem] rounded-full bg-white/10 blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <p
        aria-hidden="true"
        className="font-display pointer-events-none absolute -bottom-[0.06em] left-[-0.02em] -z-[5] select-none whitespace-nowrap text-[20vw] font-semibold leading-none text-white/[0.045]"
      >
        Say Yes
      </p>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-12 pt-[50svh] sm:px-8 sm:pb-16 lg:grid-cols-1 lg:pb-20 lg:pt-32">
        <div className="relative z-20">
        <p
          suppressHydrationWarning data-reveal="up"
          className="mb-4 inline-block lg:mb-6 rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-white/80"
        >
          {hero.eyebrow}
        </p>

        <h1 className="font-display max-w-5xl lg:max-w-[46%] text-[clamp(2.25rem,5.6vw,6rem)] font-light leading-[1.04] text-white">
          <Words text={hero.title} emphasis="Medellín" />
        </h1>

        <p suppressHydrationWarning data-reveal="up" style={delay(500)} className="mt-5 max-w-xl text-base lg:mt-8 lg:text-lg leading-relaxed text-white/80">
          {hero.subtitle}
        </p>

        <div suppressHydrationWarning data-reveal="up" style={delay(650)} className="mt-7 flex flex-wrap gap-3 lg:mt-10 lg:gap-4">
          <Link
            href={localePath(locale, "/tours")}
            className="btn-signal rounded-full px-8 py-4 font-semibold"
          >
            {hero.cta}
          </Link>
          <Link
            href={`${localePath(locale, "/tours")}#itinerary`}
            className="hidden rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10 lg:inline-block"
          >
            {itineraryLabel}
          </Link>
        </div>
        </div>

        <div
          suppressHydrationWarning data-reveal="img"
          style={delay(300)}
          className="absolute inset-x-0 -top-[50px] bottom-0 -z-[1] lg:inset-y-0 lg:left-auto lg:right-0 lg:z-10 lg:w-[56%]"
        >
          <Image
            src={media("about me.jpeg")}
            alt="Yessenia"
            fill
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover object-[65%_0%] lg:object-[45%_38%] lg:[mask-image:linear-gradient(to_top,transparent_0,black_14%),linear-gradient(to_right,transparent_0,black_38%)] lg:[mask-composite:intersect] lg:[-webkit-mask-composite:source-in]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(71,10,30,0.5)_0%,rgba(71,10,30,0)_20%,rgba(71,10,30,0)_36%,rgba(71,10,30,0.9)_56%,#470a1e_100%)] lg:hidden" />
        </div>
      </div>
    </section>
  );
}
