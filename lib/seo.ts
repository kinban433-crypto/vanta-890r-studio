import type { Metadata } from "next";

export type SeoLocale = "en" | "fr" | "ar";

export const SITE_NAME = "VANTA Moto";
export const SITE_URL = "https://vanta-890r-studio.vercel.app";

type HomeSeo = {
  title: string;
  description: string;
  ogLocale: string;
  path: string;
};

const HOME_SEO: Record<SeoLocale, HomeSeo> = {
  en: {
    title: "VANTA Moto — Motorcycle & Helmet Showroom, Casablanca",
    description:
      "A Casablanca showroom for motorcycles from 49 to 1 198 cc and ECE 22.06 helmets: mopeds, scooters, trail, adventure, cruiser and the 890 R flagship. Available in English, French and Arabic.",
    ogLocale: "en_GB",
    path: "/",
  },
  fr: {
    title: "VANTA Moto — Showroom motos et casques, Casablanca",
    description:
      "Un showroom à Casablanca pour des motos de 49 à 1 198 cm³ et des casques ECE 22.06 : mobylettes, scooters, trail, aventure, cruiser et la 890 R vedette. Disponible en anglais, français et arabe.",
    ogLocale: "fr_FR",
    path: "/fr",
  },
  ar: {
    title: "VANTA Moto — معرض الدراجات والخوذات، الدار البيضاء",
    description:
      "معرض في الدار البيضاء للدراجات من 49 إلى 1 198 سم³ وخوذات ECE 22.06: دراجات صغيرة وسكوترات ودراجات طرق وعرة ورحلات وكروزر، والرائدة 890 R. متوفر بالإنجليزية والفرنسية والعربية.",
    ogLocale: "ar_MA",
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
      locale: seo.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}
