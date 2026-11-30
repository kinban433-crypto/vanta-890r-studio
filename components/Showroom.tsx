"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import {
  MOTORCYCLES,
  PRICE_NOTE,
  SEGMENTS,
  formatMAD,
  type Motorcycle,
  type SegmentKey,
} from "@/lib/catalogue";
import { SEGMENT_LABELS, localizeBike } from "@/lib/catalogue-copy";
import { useLocale } from "@/lib/i18n";
import { localizedPath } from "@/lib/locale-path";
import ProductViewer from "./ProductViewer";

type Filter = SegmentKey | "all";

export default function Showroom() {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const [inspected, setInspected] = useState<Motorcycle | null>(null);

  const bikes =
    filter === "all" ? MOTORCYCLES : MOTORCYCLES.filter((bike) => bike.segmentKey === filter);

  return (
    <section
      id="motorcycles"
      aria-labelledby="motorcycles-title"
      className="border-t border-white/10 bg-void"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-blue-400">{t("showroom.eyebrow")}</p>
            <h2 id="motorcycles-title" className="type-display mt-4">
              {t("showroom.title1")}
              <br />
              {t("showroom.title2")}
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-white/60">{t("showroom.body")}</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-400/80">
              {t("showroom.hint")}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={t("showroom.filter")}
            className="flex flex-wrap gap-2"
          >
            {SEGMENTS.map((segment) => {
              const active = filter === segment.key;
              return (
                <button
                  key={segment.key}
                  type="button"
                  onClick={() => setFilter(segment.key)}
                  aria-pressed={active}
                  className={`min-h-9 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition active:scale-[0.98] ${
                    active
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {SEGMENT_LABELS[locale][segment.key]}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="font-mono text-[10px] uppercase tracking-[0.22em] tabular-nums text-white/45"
          >
            {bikes.length} {t("showroom.inStock")}
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => {
            const copy = localizeBike(locale, bike);

            return (
              <li key={bike.slug} data-reveal>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-raised transition-colors duration-300 hover:border-white/25">
                  <div
                    className="relative aspect-[4/3] cursor-zoom-in overflow-hidden bg-[#0e1117]"
                    onDoubleClick={() => setInspected(bike)}
                    title={t("showroom.hint")}
                  >
                    <Image
                      src={bike.image}
                      alt={copy.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                        {copy.segment}
                      </span>
                      {bike.flagship ? (
                        <span className="rounded-full bg-blue-600 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white">
                          {t("showroom.flagship")}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-medium tracking-tight text-white">
                        {copy.name}
                      </h3>
                      <span className="font-mono text-[10px] tabular-nums tracking-[0.18em] text-white/40">
                        {bike.cc} cc
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-white/50">{copy.blurb}</p>

                    <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                      <div className="flex gap-1.5">
                        <dt className="text-white/40">{t("showroom.power")}</dt>
                        <dd className="tabular-nums text-white/80">{bike.power}</dd>
                      </div>
                      <div className="flex gap-1.5">
                        <dt className="text-white/40">{t("showroom.weight")}</dt>
                        <dd className="tabular-nums text-white/80">{bike.weight}</dd>
                      </div>
                      <div className="flex gap-1.5">
                        <dt className="text-white/40">{t("showroom.licence")}</dt>
                        <dd className="text-white/80">{copy.licence ?? bike.licence}</dd>
                      </div>
                    </dl>

                    <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/[0.07] pt-4">
                      <div>
                        <p className="font-mono text-base font-medium tabular-nums leading-none tracking-tight text-white">
                          {formatMAD(bike.price)}
                          <span className="ml-1.5 align-baseline font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                            MAD
                          </span>
                        </p>
                        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                          {PRICE_NOTE}
                        </p>
                      </div>
                      <Link
                        href={localizedPath(locale, `/motorcycles/${bike.slug}`)}
                        className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-full border border-white/20 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/75 transition hover:border-white/60 hover:text-white active:scale-[0.98]"
                      >
                        {t("showroom.view")}
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 border-t border-white/10 pt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-white/40">
          {t("showroom.stockNote")}
        </p>
      </div>

      {inspected ? (
        <ProductViewer bike={inspected} onClose={() => setInspected(null)} />
      ) : null}
    </section>
  );
}
