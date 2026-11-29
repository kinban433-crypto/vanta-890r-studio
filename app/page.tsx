"use client";

import ContactButtons from "@/components/ContactButtons";
import HelmetRange from "@/components/HelmetRange";
import HeroVideo from "@/components/HeroVideo";
import ProductSummary from "@/components/ProductSummary";
import ReservationForm from "@/components/ReservationForm";
import ScrollCraft from "@/components/ScrollCraft";
import Showroom from "@/components/Showroom";
import ShowroomHeader from "@/components/ShowroomHeader";
import SpecSheet from "@/components/SpecSheet";
import StudioGallery from "@/components/StudioGallery";
import SunsetStory from "@/components/SunsetStory";
import { useLocale } from "@/lib/i18n";
import { KEY_METRICS, SPEC_SHEET } from "@/lib/spec-sheet";

export default function HomePage() {
  const { locale, t } = useLocale();
  const metrics = KEY_METRICS[locale];
  const specGroups = SPEC_SHEET[locale];

  return (
    <main className="flex-1">
      <ScrollCraft />
      <ShowroomHeader />

      <HeroVideo />

      <ProductSummary />

      <Showroom />

      <HelmetRange />

      <SunsetStory />

      <StudioGallery />

      {/* Key metrics */}
      <section className="relative isolate overflow-hidden border-y border-white/10 bg-panel">
        <span
          aria-hidden
          className="type-monument pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 select-none text-white/[0.035]"
        >
          890
        </span>

        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
            {t("metrics.eyebrow")}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
            890 R · MY26
          </p>
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.index} data-reveal className="px-6 py-10 sm:px-8">
              <p className="font-mono text-[10px] tracking-[0.24em] text-blue-500/80">
                / {metric.index}
              </p>
              <p className="mt-6 font-mono text-4xl font-medium tabular-nums leading-none tracking-tight text-white sm:text-5xl">
                {metric.value}
                <span className="ms-1.5 align-baseline font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                  {metric.unit}
                </span>
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/55">{metric.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <SpecSheet groups={specGroups} />

      {/* Reservation */}
      <section id="visit" aria-labelledby="visit-title" className="border-t border-white/10 bg-panel">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
          <div className="lg:pt-2">
            <p className="eyebrow text-blue-400">{t("visit.eyebrow")}</p>
            <h2 id="visit-title" data-split className="type-display mt-4">
              {t("visit.title1")}
              <br />
              {t("visit.title2")}
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">{t("visit.body")}</p>

            <ContactButtons className="mt-8" />

            <dl className="mt-10 space-y-5 border-t border-white/10 pt-8">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  Showroom
                </dt>
                <dd className="mt-1.5 text-sm text-white/80">
                  14 Atelier Lane, Casablanca
                  <br />
                  Tuesday to Saturday · 9:00–19:00
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  On the floor
                </dt>
                <dd className="mt-1.5 text-sm text-white/80">
                  49 to 1 198 cc · helmets XS to XXL
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  Direct line
                </dt>
                <dd className="mt-1.5 text-sm tabular-nums text-white/80">
                  +212 5 22 55 89 00
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  Included
                </dt>
                <dd className="mt-1.5 text-sm text-white/80">
                  Licence check, helmet fitting, 20 km road loop
                </dd>
              </div>
            </dl>
          </div>

          <ReservationForm />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-void">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-base font-semibold tracking-[0.22em] text-white">
              VANTA MOTO
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/45">
              Casablanca
            </span>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-white/45">
            Concept showroom. VANTA is a fictional marque; models, prices and helmet
            certifications are indicative. Every photograph is staged concept imagery.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">© 2026</p>
        </div>
      </footer>
    </main>
  );
}
