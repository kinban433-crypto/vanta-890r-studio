"use client";

import Image from "next/image";
import Link from "next/link";

import FireButton from "@/components/FireButton";
import ScrollCraft from "@/components/ScrollCraft";
import { PRICE_NOTE, formatMAD, type Motorcycle } from "@/lib/catalogue";
import { localizeBike } from "@/lib/catalogue-copy";
import { useLocale } from "@/lib/i18n";
import { localizedPath } from "@/lib/locale-path";

/** Detail view for one catalogue machine; localized on the client. */
export default function MotorcycleDetail({
  bike,
  nextBike,
  position,
}: {
  bike: Motorcycle;
  nextBike: Motorcycle;
  position: number;
}) {
  const { locale, t } = useLocale();
  const copy = localizeBike(locale, bike);
  const home = localizedPath(locale, "/");

  const specs = [
    { label: t("detail.displacement"), value: `${bike.cc} cc` },
    { label: t("detail.power"), value: bike.power },
    { label: t("detail.weight"), value: bike.weight },
    { label: t("detail.licence"), value: copy.licence ?? bike.licence },
    { label: t("detail.category"), value: copy.segment },
  ];

  return (
    <>
      <ScrollCraft />

      <header className="border-b border-white/10 bg-void/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-10">
          <Link href={home} className="flex shrink-0 items-baseline gap-2.5">
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-white">
              VANTA
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.3em] text-white/55 sm:inline">
              MOTO
            </span>
          </Link>

          <nav
            aria-label={t("nav.showroom")}
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 sm:gap-8 sm:text-[10px] sm:tracking-[0.22em]"
          >
            <Link href={`${home}#motorcycles`} className="whitespace-nowrap transition hover:text-white">
              {t("nav.motorcycles")}
            </Link>
            <Link href={`${home}#helmets`} className="whitespace-nowrap transition hover:text-white">
              {t("nav.helmets")}
            </Link>
            <Link
              href={`${home}#visit`}
              className="whitespace-nowrap rounded-full border border-white/20 px-2.5 py-1.5 text-white/80 transition hover:border-white/60 hover:text-white sm:px-3.5"
            >
              {t("nav.visit")}
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-14">
          <Link
            href={`${home}#motorcycles`}
            className="glass mb-7 inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70 transition hover:text-white"
          >
            <span aria-hidden>←</span>
            {t("detail.back")}
          </Link>

          <nav
            aria-label={t("nav.breadcrumb")}
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40"
          >
            <Link href={`${home}#motorcycles`} className="transition hover:text-white">
              {t("nav.motorcycles")}
            </Link>
            <span aria-hidden className="mx-2 text-white/25">
              /
            </span>
            <span className="text-white/70">{copy.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div
              data-parallax
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0e1117]"
            >
              <Image
                src={bike.image}
                alt={copy.alt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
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

            <div className="flex flex-col">
              <p className="eyebrow text-blue-400">
                / {String(position + 1).padStart(2, "0")} · {t("detail.onFloor")}
              </p>
              <h1 data-split className="type-display mt-4">
                {copy.name}
              </h1>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] tabular-nums text-white/45">
                {bike.cc} cc · {bike.power} · {copy.licence ?? bike.licence}
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">{copy.blurb}</p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-3xl font-medium tabular-nums leading-none tracking-tight text-white">
                  {formatMAD(bike.price)}
                  <span className="ml-2 align-baseline font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    MAD
                  </span>
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                  {t("detail.priceNote")}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <FireButton href={`${home}#visit`} label={t("detail.claim")} note={t("detail.slots")} />
                <Link
                  href={`${home}#motorcycles`}
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/20 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 transition hover:border-white/60 hover:text-white active:scale-[0.98]"
                >
                  {t("detail.all")}
                </Link>
              </div>
            </div>
          </div>

          <section aria-labelledby="specs-title" className="mt-16 border-t border-white/10 pt-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 id="specs-title" data-split className="type-display-sm">
                {t("detail.specification")}
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                {copy.name} · MY26
              </p>
            </div>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map((spec) => (
                <div key={spec.label} data-reveal className="bg-raised px-6 py-5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
                    {spec.label}
                  </dt>
                  <dd className="mt-2 text-sm tabular-nums text-white/85">{spec.value}</dd>
                </div>
              ))}
              <div data-reveal className="bg-raised px-6 py-5">
                <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
                  {t("detail.price")}
                </dt>
                <dd className="mt-2 text-sm tabular-nums text-white/85">
                  {formatMAD(bike.price)} MAD
                </dd>
                <dd className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
                  {PRICE_NOTE}
                </dd>
              </div>
            </dl>
          </section>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-[11px] leading-relaxed text-white/45">
              {t("detail.roadNote")}
            </p>
            <Link
              href={localizedPath(locale, `/motorcycles/${nextBike.slug}`)}
              className="group inline-flex items-center gap-3 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition hover:text-white sm:self-auto"
            >
              {t("detail.next")} · {localizeBike(locale, nextBike).name}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
