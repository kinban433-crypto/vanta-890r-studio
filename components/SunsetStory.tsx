"use client";

import SunsetSlideshow from "./SunsetSlideshow";
import Typewriter from "./Typewriter";
import { useLocale } from "@/lib/i18n";

const CHAPTERS = [
  { index: "01", eyebrow: "18:40 · Boulevard de la Corniche", title: "sunset.c1", body: "sunset.c1b" },
  { index: "02", eyebrow: "20:10 · The road to El Jadida", title: "sunset.c2", body: "sunset.c2b" },
  { index: "03", eyebrow: "22:30 · Back in the city", title: "sunset.c3", body: "sunset.c3b" },
] as const;

export default function SunsetStory() {
  const { t } = useLocale();

  return (
    <section id="sunset" aria-labelledby="sunset-title" className="border-t border-white/10 bg-panel">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-[#fb923c]">{t("sunset.eyebrow")}</p>
            <h2 id="sunset-title" data-split className="type-display mt-4">
              {t("sunset.title")}
            </h2>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
              <span aria-hidden className="text-[#fb923c]">
                ›{" "}
              </span>
              <Typewriter
                className="text-white/80"
                phrases={[
                  "Traffic thins at 18:40.",
                  "The coast road empties.",
                  "The Atlantic turns copper.",
                ]}
              />
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">{t("sunset.body")}</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SunsetSlideshow />
          </div>

          <div className="flex flex-col gap-16 sm:gap-20 lg:gap-28 lg:pt-6">
            {CHAPTERS.map((chapter) => (
              <article key={chapter.index} data-reveal className="border-t border-white/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#fb923c]">
                  {chapter.index} / {chapter.eyebrow}
                </p>
                <h3 data-reveal className="type-display-sm mt-4 text-white">
                  {t(chapter.title)}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
                  {t(chapter.body)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
