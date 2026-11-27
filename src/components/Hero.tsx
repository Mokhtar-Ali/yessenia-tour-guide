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
};

export function Hero({ locale, hero }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const shift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-burgundy-deep">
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

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative z-20">
        <p
          data-reveal="up"
          className="mb-6 inline-block rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-white/80"
        >
          {hero.eyebrow}
        </p>

        <h1 className="font-display max-w-5xl text-[clamp(2.75rem,5.6vw,6rem)] font-light leading-[1.04] text-white">
          <Words text={hero.title} emphasis="Medellín" />
        </h1>

        <p data-reveal="up" style={delay(500)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
          {hero.subtitle}
        </p>

        <div data-reveal="up" style={delay(650)} className="mt-10 flex flex-wrap gap-4">
          <Link
            href={localePath(locale, "/tours")}
            className="btn-signal rounded-full px-8 py-4 font-semibold"
          >
            {hero.cta}
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className="rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            {hero.cta2}
          </Link>
        </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-sm lg:-ml-24 lg:max-w-none">
          <div
            data-reveal="img"
            style={delay(300)}
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/25"
          >
            <Image
              src={media("about me.jpeg")}
              alt="Yessenia"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
