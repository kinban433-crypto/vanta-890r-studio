"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { useLocale } from "@/lib/i18n";

import one from "@/assets/sunset/sunset-1.jpg";
import two from "@/assets/sunset/sunset-2.jpg";
import three from "@/assets/sunset/sunset-3.jpg";
import four from "@/assets/sunset/sunset-4.jpg";

const SLIDES = [
  { src: one, alt: "Two riders on the Casablanca corniche at sunset, ocean and palms behind" },
  { src: two, alt: "Motorcycle parked by a lighthouse on the Atlantic shore at golden hour" },
  { src: three, alt: "Palm-lined seafront boulevard at dusk with a motorcycle passing" },
  { src: four, alt: "Hassan II Mosque silhouette at sunset, rider facing the Atlantic" },
];

const HOLD_MS = 5200;

export default function SunsetSlideshow() {
  const { t } = useLocale();
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setActive((index) => (index + 1) % SLIDES.length), HOLD_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0e1117] sm:aspect-[4/3] lg:aspect-[4/5]">
      {SLIDES.map((slide, index) => {
        const current = index === active;
        return (
          <div
            key={index}
            aria-hidden={!current}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
              current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              style={
                current && !reducedMotion
                  ? { animation: "ken-burns 7s ease-out both" }
                  : undefined
              }
            />
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,13,17,0.85)_100%)]" />

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/70">
          {t("sunset.photoCaption")}
        </p>
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${t("sunset.photo")} ${index + 1}`}
              aria-pressed={index === active}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
