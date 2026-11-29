"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

const en = {
  "nav.motorcycles": "Motorcycles",
  "nav.helmets": "Helmets",
  "nav.specs": "Specs",
  "nav.visit": "Visit",
  "gate.eyebrow": "Casablanca · Corniche",
  "gate.title": "The garage is open.",
  "gate.body":
    "Nine motorcycles, four helmets and a sunset test ride on the Corniche. Step inside.",
  "gate.enter": "Enter the garage",
  "gate.hint": "Scroll to ride · Helmets XS–XXL",
  "hero.eyebrow": "Corniche · 18:42 · Sea air",
  "hero.title1": "Casablanca ends.",
  "hero.title2": "The road begins.",
  "hero.body":
    "The whole licence ladder under one roof — 49 cc commuters to the 1 198 cc tourer — and a sunset test ride down the Corniche before you decide.",
  "hero.cta": "Claim a sunset ride",
  "hero.browse": "Browse 9 models",
  "contact.whatsapp": "WhatsApp",
  "contact.email": "Email",
  "product.eyebrow": "Flagship / 890 R",
  "product.body":
    "The 890 R (2026) is a naked roadster built around an 889 cm³ parallel twin: 119 hp at 10,000 rpm and 92 Nm from 6,500 rpm, held in a chromoly trellis. A 815 mm seat and 189 kg ready to ride keep it usable in the city and honest on the open road.",
  "product.book": "Book a test ride",
  "product.spec": "Full spec sheet",
  "product.colours": "Colours",
  "showroom.eyebrow": "Motorcycles",
  "showroom.title1": "Nine machines,",
  "showroom.title2": "49 to 1 198 cc.",
  "showroom.body":
    "One floor, the whole licence ladder. Mopeds and commuters at the front, the flagship and a 1200 tourer at the back. Every bike is registered, plated and ready for a road test from the showroom.",
  "showroom.hint": "Double-click a machine to inspect it",
  "showroom.view": "View model",
  "showroom.inStock": "in stock",
  "helmets.eyebrow": "Helmets",
  "helmets.title1": "Every head,",
  "helmets.title2": "properly fitted.",
  "helmets.body":
    "Full-face, modular, off-road and open-face, XS to XXL. We fit in the shop: twenty minutes, pressure points checked, visor and comms mounted before you leave.",
  "helmets.try": "Try on",
  "sunset.eyebrow": "Sunset ride",
  "sunset.title": "Photography, then the words.",
  "sunset.body":
    "Four frames from the coast, shot at golden hour. Scroll it slowly — the light does most of the talking.",
  "sunset.c1": "The heat lifts off the asphalt.",
  "sunset.c1b":
    "Traffic thins, the lighthouse comes on, and the Atlantic turns the colour of a heated brake disc.",
  "sunset.c2": "Sixty kilometres, no stopwatch.",
  "sunset.c2b":
    "Coast road, empty lane, a full tank. Take the 650 Adventure or the 1200 GT and let the twin settle into a rhythm.",
  "sunset.c3": "Park it under the sodium lights.",
  "sunset.c3b":
    "Ninety kilograms of commuter or two hundred and forty of tourer — either way it fits the medina.",
  "gallery.eyebrow": "Flagship / 890 R",
  "gallery.title1": "The flagship,",
  "gallery.title2": "on the record.",
  "gallery.hint": "Double-click a frame to open it",
  "specs.eyebrow": "Technical sheet",
  "specs.title1": "Every number,",
  "specs.title2": "engineered in.",
  "specs.body":
    "A compact, high-torque twin wrapped in a visible steel lattice. Figures are quoted at the kerb, ready to ride, with a full 17-litre tank.",
  "specs.jump": "Jump to",
  "visit.eyebrow": "Visit / test ride",
  "visit.title1": "Visit the",
  "visit.title2": "showroom.",
  "visit.body":
    "Forty-five minutes, as many bikes as you like. Tell us your licence and budget in advance and we will have three machines and a helmet in your size staged when you arrive.",
  "viewer.radiology": "Radiology",
  "viewer.reset": "Reset view",
  "viewer.zoom": "Zoom",
  "viewer.hint": "Drag to tilt · scroll or + / − to zoom",
  "common.backToTop": "Back to top",
  "common.language": "Language",
  "common.available": "Available in English, French and Arabic",
} as const;

type Key = keyof typeof en;

const fr: Record<Key, string> = {
  "nav.motorcycles": "Motos",
  "nav.helmets": "Casques",
  "nav.specs": "Fiche technique",
  "nav.visit": "Visite",
  "gate.eyebrow": "Casablanca · Corniche",
  "gate.title": "Le garage est ouvert.",
  "gate.body":
    "Neuf motos, quatre casques et un essai au coucher du soleil sur la Corniche. Entrez.",
  "gate.enter": "Entrer dans le garage",
  "gate.hint": "Faites défiler · Casques XS–XXL",
  "hero.eyebrow": "Corniche · 18:42 · Air marin",
  "hero.title1": "Casablanca s'arrête.",
  "hero.title2": "La route commence.",
  "hero.body":
    "Toute l'échelle du permis sous un même toit — du 49 cm³ au 1 198 cm³ — et un essai au coucher du soleil sur la Corniche avant de décider.",
  "hero.cta": "Réserver un essai au coucher du soleil",
  "hero.browse": "Voir les 9 modèles",
  "contact.whatsapp": "WhatsApp",
  "contact.email": "E-mail",
  "product.eyebrow": "Fleuron / 890 R",
  "product.body":
    "La 890 R (2026) est un roadster naked construit autour d'un bicylindre parallèle de 889 cm³ : 119 ch à 10 000 tr/min et 92 Nm dès 6 500 tr/min, dans un treillis chromoly. Selle à 815 mm et 189 kg tous pleins faits : utilisable en ville, honnête sur la route.",
  "product.book": "Réserver un essai",
  "product.spec": "Fiche complète",
  "product.colours": "Coloris",
  "showroom.eyebrow": "Motos",
  "showroom.title1": "Neuf machines,",
  "showroom.title2": "de 49 à 1 198 cm³.",
  "showroom.body":
    "Un seul plateau, toute l'échelle du permis. Les 50 et 125 devant, le fleuron et le tourer 1200 au fond. Chaque moto est immatriculée et prête pour un essai depuis le showroom.",
  "showroom.hint": "Double-cliquez sur une machine pour l'inspecter",
  "showroom.view": "Voir le modèle",
  "showroom.inStock": "en stock",
  "helmets.eyebrow": "Casques",
  "helmets.title1": "Chaque tête,",
  "helmets.title2": "correctement ajustée.",
  "helmets.body":
    "Intégraux, modulables, tout-terrain et jet, du XS au XXL. L'ajustement se fait en boutique : vingt minutes, points de pression vérifiés, visière et intercom posés avant de partir.",
  "helmets.try": "Essayer",
  "sunset.eyebrow": "Balade au coucher du soleil",
  "sunset.title": "La photographie, puis les mots.",
  "sunset.body":
    "Quatre images de la côte, prises à l'heure dorée. Faites défiler lentement — la lumière parle d'elle-même.",
  "sunset.c1": "La chaleur quitte l'asphalte.",
  "sunset.c1b":
    "Le trafic se vide, le phare s'allume, et l'Atlantique prend la couleur d'un disque de frein chauffé.",
  "sunset.c2": "Soixante kilomètres, sans chrono.",
  "sunset.c2b":
    "Route côtière, voie libre, plein d'essence. Prenez la 650 Adventure ou la 1200 GT et laissez le bicylindre trouver son rythme.",
  "sunset.c3": "Garez-la sous les lampes au sodium.",
  "sunset.c3b":
    "Quatre-vingt-seize kilos de citadine ou deux cent quarante de routière — dans les deux cas, elle tient dans la médina.",
  "gallery.eyebrow": "Fleuron / 890 R",
  "gallery.title1": "Le fleuron,",
  "gallery.title2": "en images.",
  "gallery.hint": "Double-cliquez sur une image pour l'ouvrir",
  "specs.eyebrow": "Fiche technique",
  "specs.title1": "Chaque chiffre,",
  "specs.title2": "pensé à la conception.",
  "specs.body":
    "Un bicylindre compact et coupleux dans un treillis d'acier visible. Chiffres donnés tous pleins faits, réservoir de 17 litres.",
  "specs.jump": "Aller à",
  "visit.eyebrow": "Visite / essai",
  "visit.title1": "Venez au",
  "visit.title2": "showroom.",
  "visit.body":
    "Quarante-cinq minutes, autant de motos que vous voulez. Indiquez votre permis et votre budget à l'avance : trois machines et un casque à votre taille seront prêts à votre arrivée.",
  "viewer.radiology": "Radiologie",
  "viewer.reset": "Réinitialiser",
  "viewer.zoom": "Zoom",
  "viewer.hint": "Glissez pour incliner · molette ou + / − pour zoomer",
  "common.backToTop": "Haut de page",
  "common.language": "Langue",
  "common.available": "Disponible en anglais, français et arabe",
};

const ar: Record<Key, string> = {
  "nav.motorcycles": "الدراجات",
  "nav.helmets": "الخوذات",
  "nav.specs": "المواصفات",
  "nav.visit": "الزيارة",
  "gate.eyebrow": "الدار البيضاء · الكورنيش",
  "gate.title": "المرآب مفتوح.",
  "gate.body": "تسع دراجات وأربع خوذات وجولة تجريبية عند الغروب على الكورنيش. تفضل بالدخول.",
  "gate.enter": "ادخل المرآب",
  "gate.hint": "مرّر للأسفل · خوذات XS–XXL",
  "hero.eyebrow": "الكورنيش · 18:42 · هواء البحر",
  "hero.title1": "تنتهي الدار البيضاء.",
  "hero.title2": "تبدأ الطريق.",
  "hero.body":
    "كل رخص القيادة تحت سقف واحد — من 49 سم³ إلى 1 198 سم³ — وجولة تجريبية عند الغروب على الكورنيش قبل أن تقرر.",
  "hero.cta": "احجز جولة عند الغروب",
  "hero.browse": "تصفح 9 موديلات",
  "contact.whatsapp": "واتساب",
  "contact.email": "البريد",
  "product.eyebrow": "الرائد / 890 R",
  "product.body":
    "الـ 890 R (2026) دراجة عارية بمحرك توأم متوازٍ سعة 889 سم³: 119 حصانًا عند 10 000 دورة و92 نيوتن متر من 6 500 دورة، داخل هيكل فولاذي شبكي. مقعد بارتفاع 815 مم ووزن 189 كجم جاهزة للقيادة.",
  "product.book": "احجز جولة تجريبية",
  "product.spec": "المواصفات الكاملة",
  "product.colours": "الألوان",
  "showroom.eyebrow": "الدراجات",
  "showroom.title1": "تسع دراجات،",
  "showroom.title2": "من 49 إلى 1 198 سم³.",
  "showroom.body":
    "طابق واحد يغطي كل الرخص. الدراجات الصغيرة في المقدمة، والرائدة والـ 1200 في الخلف. كل دراجة مسجلة وجاهزة للتجربة من المعرض.",
  "showroom.hint": "انقر نقرًا مزدوجًا على أي دراجة لفحصها",
  "showroom.view": "عرض الموديل",
  "showroom.inStock": "متوفرة",
  "helmets.eyebrow": "الخوذات",
  "helmets.title1": "لكل رأس،",
  "helmets.title2": "خوذة مناسبة.",
  "helmets.body":
    "كاملة ومتغيرة وطرق وعرة ومفتوحة، من XS إلى XXL. القياس يتم في المعرض: عشرون دقيقة، فحص نقاط الضغط، وتركيب القناع وجهاز الاتصال قبل المغادرة.",
  "helmets.try": "جرّبها",
  "sunset.eyebrow": "جولة الغروب",
  "sunset.title": "الصورة أولًا، ثم الكلام.",
  "sunset.body": "أربع صور من الساحل في الساعة الذهبية. مرّر ببطء — الضوء يقول الباقي.",
  "sunset.c1": "الحرارة ترتفع عن الإسفلت.",
  "sunset.c1b": "تخف الحركة، يضيء الفنار، ويأخذ الأطلسي لون قرص فرامل ساخن.",
  "sunset.c2": "ستون كيلومترًا، بلا ساعة توقيت.",
  "sunset.c2b": "طريق ساحلي، حارة فارغة، خزان ممتلئ. خذ الـ 650 Adventure أو الـ 1200 GT ودع المحرك يجد إيقاعه.",
  "sunset.c3": "أوقفها تحت أضواء الصوديوم.",
  "sunset.c3b": "ستة وتسعون كيلوغرامًا أو مئتان وأربعون — في الحالتين تتسع لها المدينة القديمة.",
  "gallery.eyebrow": "الرائد / 890 R",
  "gallery.title1": "الرائد،",
  "gallery.title2": "في الصور.",
  "gallery.hint": "انقر نقرًا مزدوجًا على أي صورة لفتحها",
  "specs.eyebrow": "المواصفات الفنية",
  "specs.title1": "كل رقم،",
  "specs.title2": "محسوب بدقة.",
  "specs.body": "محرك توأم مدمج وعالي العزم داخل هيكل فولاذي ظاهر. الأرقام جاهزة للقيادة بخزان سعة 17 لترًا.",
  "specs.jump": "انتقل إلى",
  "visit.eyebrow": "الزيارة / التجربة",
  "visit.title1": "زُر",
  "visit.title2": "المعرض.",
  "visit.body":
    "خمس وأربعون دقيقة، وبأي عدد من الدراجات تريده. أخبرنا برخصتك وميزانيتك مسبقًا وسنجهز ثلاث دراجات وخوذة بمقاسك عند وصولك.",
  "viewer.radiology": "أشعة",
  "viewer.reset": "إعادة الضبط",
  "viewer.zoom": "تكبير",
  "viewer.hint": "اسحب للإمالة · مرّر أو + / − للتكبير",
  "common.backToTop": "إلى الأعلى",
  "common.language": "اللغة",
  "common.available": "متوفر بالإنجليزية والفرنسية والعربية",
};

const DICTIONARIES: Record<Locale, Record<Key, string>> = { en, fr, ar };

export type CopyKey = Key;

interface LocaleValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: Key) => string;
}

const LocaleContext = createContext<LocaleValue | null>(null);

const STORAGE_KEY = "vanta:locale";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readLocale(): Locale {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved && (LOCALES as readonly string[]).includes(saved) ? (saved as Locale) : "en";
}

function setStoredLocale(next: Locale) {
  window.localStorage.setItem(STORAGE_KEY, next);
  listeners.forEach((listener) => listener());
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => "en" as Locale);

  const dir = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo<LocaleValue>(
    () => ({
      locale,
      dir,
      setLocale: setStoredLocale,
      t: (key) => DICTIONARIES[locale][key] ?? en[key],
    }),
    [locale, dir]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
