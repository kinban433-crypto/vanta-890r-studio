"use client";

import { LOCALES, useLocale } from "@/lib/i18n";

const LABELS: Record<(typeof LOCALES)[number], string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
};

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t("common.language")}
      title={t("common.available")}
      className={`glass inline-flex items-center gap-0.5 rounded-full p-0.5 ${className}`}
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`min-h-8 rounded-full px-2.5 font-mono text-[9px] uppercase tracking-[0.14em] transition ${
              active ? "bg-white text-void" : "text-white/60 hover:text-white"
            }`}
          >
            {LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
