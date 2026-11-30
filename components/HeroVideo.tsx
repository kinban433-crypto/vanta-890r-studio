"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import ContactButtons from "./ContactButtons";
import FireButton from "./FireButton";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLocale } from "@/lib/i18n";

// Filenames carry a short content hash: /video/* is cached immutable for a year, so new
// footage gets a new hash, a new URL and a guaranteed fresh download.
const HERO_POSTER = "/video/casablanca-sunset-poster-c8f64810.jpg";
const HERO_SRC_4K = "/video/casablanca-sunset-4k-10386ff9.mp4";
const HERO_SRC_1080 = "/video/casablanca-sunset-1080p-fa814652.mp4";

/** Wide viewports get the 4K master; narrow screens stream the 5 MB 1080p cut. */
const WIDE_VIEWPORT = "(min-width: 1024px)";

export default function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLocale();
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    setSrc(window.matchMedia(WIDE_VIEWPORT).matches ? HERO_SRC_4K : HERO_SRC_1080);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-media]",
        { yPercent: 0, scale: 1.02 },
        {
          yPercent: 14,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.to("[data-hero-copy]", {
        yPercent: -16,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-void"
    >
      <div data-hero-media className="absolute inset-0 -z-10 will-change-transform">
        <video
          className="h-full w-full object-cover"
          src={src}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,17,0.82)_0%,rgba(11,13,17,0.25)_34%,rgba(11,13,17,0.55)_68%,#0b0d11_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_20%,transparent_35%,rgba(11,13,17,0.75)_100%)]" />
      </div>

      <header className="relative z-20 flex items-start justify-between gap-4 px-6 pt-6 sm:px-10">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold leading-none tracking-[0.2em] text-white sm:text-4xl">
              VANTA
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.34em] text-white/60 sm:inline">
              MOTO
            </span>
          </div>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.3em] text-white/50">
            {t("hero.tagline")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-7 font-mono text-[10px] uppercase tracking-[0.22em] text-white/70 lg:flex">
            <a href="#motorcycles" className="transition hover:text-white">
              {t("nav.motorcycles")}
            </a>
            <a href="#helmets" className="transition hover:text-white">
              {t("nav.helmets")}
            </a>
            <a
              href="#visit"
              className="rounded-full border border-white/25 px-4 py-2 text-white/85 transition hover:border-white/70 hover:text-white"
            >
              {t("nav.visit")}
            </a>
          </nav>
          <LanguageSwitcher />
        </div>
      </header>

      <div className="relative z-20 px-6 pb-8 sm:px-10 sm:pb-14">
        <div data-hero-copy className="mx-auto max-w-6xl">
          <p className="eyebrow mt-8 flex items-center gap-3 text-[#fb923c] sm:mt-0">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
            {t("hero.eyebrow")}
          </p>

          <h1
            id="hero-title"
            className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,7.4vw,6rem)] font-medium leading-[0.96] tracking-[-0.04em] text-white sm:mt-6"
          >
            {t("hero.title1")}
            <br />
            <span className="text-[#fb923c]">{t("hero.title2")}</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-[15px]">
            {t("hero.body")}
          </p>

          <div className="mt-6 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-5">
            <FireButton href="#visit" label={t("hero.cta")} note={t("hero.note")} />
            <a
              href="#motorcycles"
              className="glass inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 transition hover:text-white active:scale-[0.98]"
            >
              {t("hero.browse")}
              <span aria-hidden>↓</span>
            </a>
          </div>

          <ContactButtons className="mt-4" />
        </div>

        <div className="mx-auto mt-7 flex max-w-6xl items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[9px] uppercase tracking-[0.26em] text-white/45 sm:mt-10">
          <span>{t("gate.hint")}</span>
          <span className="hidden sm:inline">{t("hero.credit")}</span>
        </div>
      </div>
    </section>
  );
}
