import type { Motorcycle, Helmet, SegmentKey } from "./catalogue";
import type { Locale } from "./i18n";

/**
 * Localized copy for the showroom floor. English lives on the catalogue records
 * themselves, so only the other locales need overriding here; every lookup
 * falls back to the English record when a slug is missing.
 */
export interface BikeCopy {
  name: string;
  segment: string;
  blurb: string;
  alt: string;
  /** Only set where the licence label itself differs from the English record. */
  licence?: string;
}

export interface HelmetCopy {
  name: string;
  type: string;
  blurb: string;
  alt: string;
}

type TranslatedLocale = Exclude<Locale, "en">;

const bikeCopy: Record<TranslatedLocale, Record<string, BikeCopy>> = {
  fr: {
    "vx-50-city": {
      name: "VX 50 City",
      segment: "Cyclomoteur",
      blurb:
        "La première clé. Automatique, 45 km/h, et assez légère pour se garer partout dans la médina.",
      alt: "Cyclomoteur VX 50 City crème et noir mat, vue trois quarts avant en studio",
      licence: "Sans permis",
    },
    "vx-125-city": {
      name: "VX 125 City",
      segment: "Scooter",
      blurb:
        "Un scooter de trajet pensé pour le trafic casablancais : poignée et c'est parti, roues de 17 pouces, 45 km/l.",
      alt: "Scooter VX 125 City blanc perle, vue trois quarts avant en studio",
    },
    "vx-125-s": {
      name: "VX 125 S",
      segment: "Street",
      blurb:
        "Un 125 de taille adulte, boîte six vitesses et phare LED rond. Accessible aux débutants, pas au format jouet.",
      alt: "Roadster 125 VX 125 S gris graphite mat, vue trois quarts avant en studio",
    },
    "vx-300-rally": {
      name: "VX 300 Rally",
      segment: "Trail",
      blurb:
        "Grande suspension, garde-boue haut, roues à rayons. Les cols de l'Atlas commencent à quarante minutes de la porte.",
      alt: "Trail VX 300 Rally rouge et blanc à pneus à crampons, vue trois quarts avant en studio",
    },
    "vx-400-n": {
      name: "VX 400 N",
      segment: "Roadster",
      blurb:
        "Le bon compromis urbain : assez de couple pour la rocade, 168 kg pour se faufiler au centre.",
      alt: "Roadster VX 400 N orange brûlé à double phare LED, vue trois quarts avant en studio",
    },
    "vx-650-adventure": {
      name: "VX 650 Adventure",
      segment: "Adventure",
      blurb:
        "Bulle de tourisme, réservoir de 20 litres, protection de carter en aluminium. Conçue pour Marrakech d'une traite.",
      alt: "Trail routier VX 650 Adventure blanc et bleu avec bulle haute et protection de carter",
    },
    "vx-700-cruiser": {
      name: "VX 700 Cruiser",
      segment: "Cruiser",
      blurb:
        "Selle basse, repose-pieds avancés, couple de V-twin. La route côtière vers Essaouira, à 90 km/h.",
      alt: "Cruiser VX 700 Cruiser noir brillant, échappement chromé et selle basse",
    },
    "vanta-890-r": {
      name: "VANTA 890 R",
      segment: "Roadster",
      blurb:
        "Le fleuron. Bicylindre parallèle de 889 cm³ dans un treillis chromoly — la moto rendue en 3D en haut de cette page.",
      alt: "Roadster VANTA 890 R carénage cobalt, vue trois quarts avant en studio",
    },
    "vx-1200-gt": {
      name: "VX 1200 GT",
      segment: "Routière sportive",
      blurb:
        "Transmission par arbre, valises intégrées, régulateur. En duo dans le Rif, sans chrono.",
      alt: "Routière sportive VX 1200 GT gris graphite avec valises latérales et bulle haute",
    },
  },
  ar: {
    "vx-50-city": {
      name: "VX 50 سيتي",
      segment: "دراجة صغيرة",
      blurb: "المفتاح الأول. أوتوماتيكية، 45 كم/س، وخفيفة بما يكفي لركنها في أي زقاق بالمدينة القديمة.",
      alt: "دراجة VX 50 سيتي بلون كريمي وأسود مطفي، منظر أمامي ثلاثي الأرباع في الاستوديو",
      licence: "بدون رخصة",
    },
    "vx-125-city": {
      name: "VX 125 سيتي",
      segment: "سكوتر",
      blurb: "سكوتر للتنقل اليومي مصمم لزحام الدار البيضاء: تسريع بلا تعشيق، عجلات 17 بوصة، 45 كم/لتر.",
      alt: "سكوتر VX 125 سيتي أبيض لؤلؤي، منظر أمامي ثلاثي الأرباع في الاستوديو",
    },
    "vx-125-s": {
      name: "VX 125 S",
      segment: "ستريت",
      blurb: "دراجة 125 بحجم كامل، ناقل ست سرعات ومصباح LED دائري. مرخّصة للمبتدئين، وليست لعبة صغيرة.",
      alt: "دراجة VX 125 S رمادية غرافيت مطفية، منظر أمامي ثلاثي الأرباع في الاستوديو",
    },
    "vx-300-rally": {
      name: "VX 300 رالي",
      segment: "تريل",
      blurb: "تعليق طويل، رفرف عالٍ، وعجلات مسنّنة. ممرات الأطلس تبعد أربعين دقيقة عن الباب.",
      alt: "دراجة VX 300 رالي حمراء وبيضاء بإطارات مسننة، منظر أمامي ثلاثي الأرباع في الاستوديو",
    },
    "vx-400-n": {
      name: "VX 400 N",
      segment: "نيكد",
      blurb: "الخيار الأمثل للمدينة: عزم يكفي للطريق الدائري، و168 كجم للتنقل في الوسط.",
      alt: "دراجة VX 400 N برتقالية محروقة بمصباح LED مزدوج، منظر أمامي ثلاثي الأرباع في الاستوديو",
    },
    "vx-650-adventure": {
      name: "VX 650 أدفنشر",
      segment: "أدفنشر",
      blurb: "زجاج سياحي، خزان 20 لترًا، وواقية محرك من الألومنيوم. مصممة للوصول إلى مراكش في جلسة واحدة.",
      alt: "دراجة VX 650 أدفنشر بيضاء وزرقاء بزجاج عالٍ وواقية محرك",
    },
    "vx-700-cruiser": {
      name: "VX 700 كروزر",
      segment: "كروزر",
      blurb: "مقعد منخفض، مساند أقدام أمامية، وعزم محرك V-twin. الطريق الساحلي إلى الصويرة، بسرعة 90 كم/س.",
      alt: "دراجة VX 700 كروزر سوداء لامعة بعادم كرومي ومقعد منخفض",
    },
    "vanta-890-r": {
      name: "VANTA 890 R",
      segment: "نيكد",
      blurb:
        "الرائدة. محرك توأم متوازٍ سعة 889 سم³ داخل هيكل شبكي — الدراجة المعروضة بالحجم الحي أعلى الصفحة.",
      alt: "دراجة VANTA 890 R بهيكل كوبالت، منظر أمامي ثلاثي الأرباع في الاستوديو",
    },
    "vx-1200-gt": {
      name: "VX 1200 GT",
      segment: "رياضية سياحية",
      blurb: "نقل بالعمود، حقائب مدمجة، ومثبّت سرعة. لرحلة ثنائية عبر الريف دون ساعة توقيت.",
      alt: "دراجة VX 1200 GT رمادية غرافيت بحقائب جانبية وزجاج عالٍ",
    },
  },
};

const helmetCopy: Record<TranslatedLocale, Record<string, HelmetCopy>> = {
  fr: {
    "aero-ff": {
      name: "Aero FF",
      type: "Intégral",
      blurb: "Coque issue du circuit, visière claire compatible Pinlock, doublure amovible et lavable.",
      alt: "Casque intégral Aero FF noir brillant à bande cobalt et visière sombre fermée",
    },
    "aero-modular": {
      name: "Aero Modular",
      type: "Modulable",
      blurb:
        "Mentonière relevable pour la chaleur urbaine, visière solaire escamotable, mousses de joues prêtes pour l'intercom.",
      alt: "Casque modulable Aero Modular gris mat à visière claire, vue trois quarts",
    },
    "trail-x": {
      name: "Trail X",
      type: "Tout-terrain",
      blurb: "Visière longue, lunettes et mousses lavables incluses. Se porte par-dessus un protège-cou.",
      alt: "Casque tout-terrain Trail X blanc à graphismes rouges, visière longue et lunettes",
    },
    "heritage-open": {
      name: "Heritage Open",
      type: "Jet",
      blurb: "Coque crème, liseré cuir, visière à pression. Pour les scooters et les trajets urbains.",
      alt: "Casque jet rétro Heritage Open crème à liseré cuir et bouton de visière chromé",
    },
  },
  ar: {
    "aero-ff": {
      name: "Aero FF",
      type: "كامل الوجه",
      blurb: "قشرة مستوحاة من الحلبات، قناع شفاف جاهز لـ Pinlock، وبطانة قابلة للفصل والغسل.",
      alt: "خوذة Aero FF كاملة سوداء لامعة بخط كوبالت وقناع داكن مغلق",
    },
    "aero-modular": {
      name: "Aero مودولار",
      type: "متغيرة",
      blurb:
        "حماية ذقن قابلة للرفع لحرارة المدينة، قناع شمسي قابل للسحب، ووسائد خدود جاهزة لجهاز الاتصال.",
      alt: "خوذة Aero مودولار رمادية مطفية بقناع شفاف، منظر جانبي ثلاثي الأرباع",
    },
    "trail-x": {
      name: "تريل X",
      type: "للطرق الوعرة",
      blurb: "حاجب طويل ونظارات ووسائد قابلة للغسل مرفقة. تتسع فوق دعامة الرقبة.",
      alt: "خوذة تريل X للطرق الوعرة بيضاء برسوم حمراء وحاجب طويل ونظارات",
    },
    "heritage-open": {
      name: "هيريتاج أوبن",
      type: "مفتوحة",
      blurb: "قشرة كريمية، حواف جلدية، وقناع بمشابك. للسكوترات والمشاوير القصيرة في المدينة.",
      alt: "خوذة هيريتاج أوبن المفتوحة كريمية بحواف جلدية ومشبك قناع كرومي",
    },
  },
};

export const SEGMENT_LABELS: Record<Locale, Record<SegmentKey | "all", string>> = {
  en: {
    all: "All models",
    "50-125": "50–125 cc",
    "250-400": "250–400 cc",
    "600-800": "600–800 cc",
    "900-plus": "900+ cc",
  },
  fr: {
    all: "Tous les modèles",
    "50-125": "50–125 cm³",
    "250-400": "250–400 cm³",
    "600-800": "600–800 cm³",
    "900-plus": "900+ cm³",
  },
  ar: {
    all: "كل الموديلات",
    "50-125": "50–125 سم³",
    "250-400": "250–400 سم³",
    "600-800": "600–800 سم³",
    "900-plus": "900+ سم³",
  },
};

export const COLOURS: Record<Locale, string[]> = {
  en: ["Cobalt Metallic", "Obsidian Stealth", "Rosso Corsa", "Glacier White"],
  fr: ["Cobalt métallisé", "Noir obsidienne", "Rosso Corsa", "Blanc glacier"],
  ar: ["كوبالت معدني", "أسود أوبسيديان", "روسو كورسا", "أبيض جليدي"],
};

export function localizeBike(locale: Locale, bike: Motorcycle): BikeCopy {
  if (locale === "en") {
    return { name: bike.name, segment: bike.segment, blurb: bike.blurb, alt: bike.alt };
  }

  const copy = bikeCopy[locale][bike.slug];
  return {
    name: copy?.name ?? bike.name,
    segment: copy?.segment ?? bike.segment,
    blurb: copy?.blurb ?? bike.blurb,
    alt: copy?.alt ?? bike.alt,
    licence: copy?.licence ?? bike.licence,
  };
}

export function localizeHelmet(locale: Locale, helmet: Helmet): HelmetCopy {
  if (locale === "en") {
    return { name: helmet.name, type: helmet.type, blurb: helmet.blurb, alt: helmet.alt };
  }

  const copy = helmetCopy[locale][helmet.slug];
  return copy ?? { name: helmet.name, type: helmet.type, blurb: helmet.blurb, alt: helmet.alt };
}
