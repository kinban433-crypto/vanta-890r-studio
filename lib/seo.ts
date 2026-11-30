import type { Metadata } from "next";

import type { Motorcycle } from "./catalogue";
import { localizeBike } from "./catalogue-copy";
import { localizedPath } from "./locale-path";

export type SeoLocale = "en" | "fr" | "ar";

export const SITE_NAME = "VANTA Moto";
export const SITE_URL = "https://vanta-890r-studio.vercel.app";

const OG_LOCALES: Record<SeoLocale, string> = {
  en: "en_GB",
  fr: "fr_FR",
  ar: "ar_MA",
};

type HomeSeo = {
  title: string;
  description: string;
  path: string;
};

const HOME_SEO: Record<SeoLocale, HomeSeo> = {
  en: {
    title: "VANTA Moto — Motorcycle & Helmet Showroom, Casablanca",
    description:
      "A Casablanca showroom for motorcycles from 49 to 1 198 cc and ECE 22.06 helmets: mopeds, scooters, trail, adventure, cruiser and the 890 R flagship. Available in English, French and Arabic.",
    path: "/",
  },
  fr: {
    title: "VANTA Moto — Showroom motos et casques, Casablanca",
    description:
      "Un showroom à Casablanca pour des motos de 49 à 1 198 cm³ et des casques ECE 22.06 : mobylettes, scooters, trail, aventure, cruiser et la 890 R vedette. Disponible en anglais, français et arabe.",
    path: "/fr",
  },
  ar: {
    title: "VANTA Moto — معرض الدراجات والخوذات، الدار البيضاء",
    description:
      "معرض في الدار البيضاء للدراجات من 49 إلى 1 198 سم³ وخوذات ECE 22.06: دراجات صغيرة وسكوترات ودراجات طرق وعرة ورحلات وكروزر، والرائدة 890 R. متوفر بالإنجليزية والفرنسية والعربية.",
    path: "/ar",
  },
};

/** Title, description, Open Graph and hreflang alternates for one locale's home page. */
export function homeMetadata(locale: SeoLocale): Metadata {
  const seo = HOME_SEO[locale];

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.path,
      languages: {
        en: "/",
        fr: "/fr",
        ar: "/ar",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      url: seo.path,
      locale: OG_LOCALES[locale],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

/** Title, description, Open Graph and hreflang alternates for one model page. */
export function bikeMetadata(locale: SeoLocale, bike: Motorcycle): Metadata {
  const copy = localizeBike(locale, bike);
  const title = `${copy.name} — VANTA Moto`;
  const description = copy.blurb;
  const canonical = localizedPath(locale, `/motorcycles/${bike.slug}`);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `/motorcycles/${bike.slug}`,
        fr: `/fr/motorcycles/${bike.slug}`,
        ar: `/ar/motorcycles/${bike.slug}`,
        "x-default": `/motorcycles/${bike.slug}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: OG_LOCALES[locale],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
