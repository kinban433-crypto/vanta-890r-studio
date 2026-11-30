import type { Locale } from "./i18n";

/** Prefixes an in-app path with its locale segment; English stays at the root. */
export function localizedPath(locale: Locale, path: string) {
  return locale === "en" ? path : `/${locale}${path}`;
}
