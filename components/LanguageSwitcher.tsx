"use client";

import { usePathname, useRouter } from "next/navigation";

import { LOCALES, useLocale, type Locale } from "@/lib/i18n";

const LABELS: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
};

/** Home page URLs per language; detail pages keep their own path. */
const PATHS: Record<Locale, string> = {
  en: "/",
  fr: "/fr",
  ar: "/ar",
};

const HOME_PATHS = new Set(Object.values(PATHS));

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const select = (code: Locale) => {
    setLocale(code);
    if (!HOME_PATHS.has(pathname)) return;

    const hash = window.location.hash;
    const target = `${PATHS[code]}${hash}`;
    if (target !== `${pathname}${hash}`) router.push(target);
  };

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
            onClick={() => select(code)}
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
