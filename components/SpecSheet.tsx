"use client";

import { useLocale } from "@/lib/i18n";

export interface SpecGroup {
  index: string;
  id: string;
  title: string;
  rows: { label: string; value: string }[];
}

export default function SpecSheet({ groups }: { groups: SpecGroup[] }) {
  const { t } = useLocale();

  return (
    <section
      id="specifications"
      aria-labelledby="specifications-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-blue-400">{t("specs.eyebrow")}</p>
          <h2 id="specifications-title" data-split className="type-display mt-4">
            {t("specs.title1")}
            <br />
            {t("specs.title2")}
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/60">{t("specs.body")}</p>
      </div>

      <nav
        aria-label="Technical sheet sections"
        className="glass sticky top-14 z-30 -mx-6 mt-8 rounded-none border-x-0 px-0 sm:-mx-10"
      >
        <div className="flex items-center gap-1 overflow-x-auto px-5 py-2 sm:px-9">
          <span className="hidden shrink-0 pe-3 font-mono text-[9px] uppercase tracking-[0.24em] text-white/40 sm:inline">
            {t("specs.jump")}
          </span>
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#spec-${group.id}`}
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 transition hover:bg-white/[0.06] hover:text-white"
            >
              <span className="me-1.5 tabular-nums text-white/35">{group.index}</span>
              {group.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="mt-2 divide-y divide-white/[0.08] border-b border-white/10">
        {groups.map((group) => (
          <section key={group.id} id={`spec-${group.id}`} className="scroll-mt-32 py-7">
            <div className="grid gap-5 sm:grid-cols-[190px_1fr] sm:gap-10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] tabular-nums tracking-[0.2em] text-white/30">
                  {group.index}
                </span>
                <h3 className="font-display text-lg font-medium tracking-tight text-white">
                  {group.title}
                </h3>
              </div>

              <dl className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {group.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] py-1.5 last:border-b-0"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      {row.label}
                    </dt>
                    <dd className="text-right text-[13px] tabular-nums text-white/85">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          Colours — Cobalt Metallic · Obsidian Stealth · Rosso Corsa · Glacier White
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] tabular-nums text-white/45">
          96 900 MAD · Prix indicatif TTC
        </p>
      </div>
    </section>
  );
}
