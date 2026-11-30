"use client";

import { useEffect } from "react";

import { useLocale, type Locale } from "@/lib/i18n";

/**
 * Applies a localized route's language (/fr, /ar) once, so the page renders in
 * the language its metadata advertises. It reads the stored value rather than
 * the live one, so picking another language in the switcher is never undone.
 */
export default function LocaleRoute({ locale }: { locale: Locale }) {
  const { setLocale } = useLocale();

  useEffect(() => {
    if (window.localStorage.getItem("vanta:locale") !== locale) setLocale(locale);
  }, [locale, setLocale]);

  return null;
}
