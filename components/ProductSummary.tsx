"use client";

import { useLocale } from "@/lib/i18n";

const QUICK_SPECS = ["889 cc", "119 hp", "92 Nm", "189 kg"];

const COLOURS = ["Cobalt Metallic", "Obsidian Stealth", "Rosso Corsa", "Glacier White"];

export default function ProductSummary() {
  const { t } = useLocale();

  return (
    <section
      id="product"
      aria-labelledby="product-title"
      className="border-y border-white/10 bg-panel"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="flex flex-wrap items-center gap-3">
          <span className="glass rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
            Naked
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
            MY26 · Maroc
          </span>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <h2 id="product-title" data-split className="type-display">
              VANTA 890 R
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60">
              {t("product.body")}
            </p>

            <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] tabular-nums text-white/65">
              {QUICK_SPECS.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-blue-500" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
              Prix indicatif TTC
            </p>
            <p className="mt-2 font-mono text-4xl font-medium tabular-nums leading-none tracking-tight text-white sm:text-5xl">
              96 900
              <span className="ms-2 align-baseline font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                MAD
              </span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/50">
              Hors frais de mise en route. Financement disponible.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <a
                href="#visit"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-void transition hover:bg-accent hover:text-white active:scale-[0.98] lg:min-w-[13.5rem]"
              >
                {t("product.book")}
              </a>
              <a
                href="#specifications"
                className="glass inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/80 transition hover:text-white active:scale-[0.98] lg:min-w-[13.5rem]"
              >
                {t("product.spec")}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
              {t("product.colours")}
            </span>
            {COLOURS.map((colour) => (
              <span
                key={colour}
                className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70"
              >
                {colour}
              </span>
            ))}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            Casablanca studio · Essai sur rendez-vous
          </p>
        </div>
      </div>
    </section>
  );
}
