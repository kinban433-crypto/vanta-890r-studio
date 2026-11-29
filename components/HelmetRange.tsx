"use client";

import Image from "next/image";

import { HELMETS, PRICE_NOTE, formatMAD } from "@/lib/catalogue";
import { localizeHelmet } from "@/lib/catalogue-copy";
import { useLocale } from "@/lib/i18n";

export default function HelmetRange() {
  const { locale, t } = useLocale();

  return (
    <section
      id="helmets"
      aria-labelledby="helmets-title"
      className="border-t border-white/10 bg-panel"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-blue-400">{t("helmets.eyebrow")}</p>
            <h2 id="helmets-title" data-split className="type-display mt-4">
              {t("helmets.title1")}
              <br />
              {t("helmets.title2")}
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-white/60">{t("helmets.body")}</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
              {t("helmets.count")}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HELMETS.map((helmet, index) => {
            const copy = localizeHelmet(locale, helmet);

            return (
              <li key={helmet.slug} data-reveal>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-raised transition-colors duration-300 hover:border-white/25">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0e1117]">
                    <Image
                      src={helmet.image}
                      alt={copy.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                      {copy.type}
                    </span>
                    <span className="absolute right-3 top-3 font-mono text-[10px] tabular-nums tracking-[0.18em] text-white/50">
                      / 0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-medium tracking-tight text-white">
                      {copy.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/50">{copy.blurb}</p>

                    <dl className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-white/40">{t("helmets.certification")}</dt>
                        <dd className="text-white/80">{helmet.certification}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-white/40">{t("helmets.weight")}</dt>
                        <dd className="tabular-nums text-white/80">{helmet.weight}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-white/40">{t("helmets.sizes")}</dt>
                        <dd className="tabular-nums text-white/80">{helmet.sizes}</dd>
                      </div>
                    </dl>

                    <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/[0.07] pt-4">
                      <div>
                        <p className="font-mono text-base font-medium tabular-nums leading-none tracking-tight text-white">
                          {formatMAD(helmet.price)}
                          <span className="ml-1.5 align-baseline font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                            MAD
                          </span>
                        </p>
                        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                          {PRICE_NOTE}
                        </p>
                      </div>
                      <a
                        href="#visit"
                        className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full border border-white/20 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/75 transition hover:border-white/60 hover:text-white active:scale-[0.98]"
                      >
                        {t("helmets.try")}
                      </a>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 border-t border-white/10 pt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white/40">
          {t("helmets.footnote")}
        </p>
      </div>
    </section>
  );
}
