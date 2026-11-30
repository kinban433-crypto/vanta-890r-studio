import type { Locale } from "@/lib/i18n";

export interface StudioShotCopy {
  label: string;
  caption: string;
  alt: string;
}

/** Studio gallery frames, keyed by locale and ordered like the images. */
export const STUDIO_SHOT_COPY: Record<Locale, StudioShotCopy[]> = {
  en: [
    {
      label: "Three-quarter front",
      caption: "Cobalt bodywork, studio key light at 45° · 889 cc parallel twin",
      alt: "Three-quarter front view of the VANTA 890 R naked sport bike in cobalt bodywork on a black studio floor",
    },
    {
      label: "Three-quarter rear",
      caption: "Exposed subframe, piggyback shock and LED tail light",
      alt: "Rear three-quarter view of the VANTA 890 R showing the cobalt tank, tail light and undertail exhaust",
    },
    {
      label: "Side elevation",
      caption: "Cobalt bodywork · full side profile, wheels loaded",
      alt: "Full side profile of the VANTA 890 R naked bike in cobalt bodywork against a black studio backdrop",
    },
    {
      label: "Engine",
      caption: "889 cc twin · brushed crankcase covers",
      alt: "Macro detail of the 889 cc parallel twin engine, brushed aluminium covers and machined bolts",
    },
    {
      label: "Trellis",
      caption: "Chromoly lattice · crimson powder coat",
      alt: "Detail of the crimson chromoly trellis frame tubes, weld beads and rear piggyback shock",
    },
    {
      label: "Cockpit",
      caption: "Tapered bar · 5-inch TFT, night mode",
      alt: "Overhead view of the naked cockpit: tapered handlebar, machined triple clamp and five-inch TFT display",
    },
  ],
  fr: [
    {
      label: "Trois-quarts avant",
      caption: "Carrosserie cobalt, lumière clé à 45° · bicylindre 889 cm³",
      alt: "Vue trois-quarts avant de la VANTA 890 R, roadster naked à carrosserie cobalt sur un sol de studio noir",
    },
    {
      label: "Trois-quarts arrière",
      caption: "Boucle arrière apparente, amortisseur à bonbonne et feu LED",
      alt: "Vue trois-quarts arrière de la VANTA 890 R montrant le réservoir cobalt, le feu arrière et l'échappement sous la selle",
    },
    {
      label: "Profil",
      caption: "Carrosserie cobalt · profil complet, roues en appui",
      alt: "Profil complet de la VANTA 890 R naked à carrosserie cobalt sur fond de studio noir",
    },
    {
      label: "Moteur",
      caption: "Bicylindre 889 cm³ · carters brossés",
      alt: "Détail macro du bicylindre parallèle 889 cm³, carters aluminium brossé et vis usinées",
    },
    {
      label: "Treillis",
      caption: "Treillis chromoly · peinture poudre cramoisie",
      alt: "Détail des tubes du treillis chromoly cramoisi, cordons de soudure et amortisseur arrière",
    },
    {
      label: "Poste de conduite",
      caption: "Guidon conique · TFT 5 pouces, mode nuit",
      alt: "Vue plongeante sur le poste de conduite : guidon conique, té usiné et écran TFT de cinq pouces",
    },
  ],
  ar: [
    {
      label: "ثلاثة أرباع أمامي",
      caption: "هيكل كوبالت، ضوء رئيسي بزاوية 45° · توأم 889 سم³",
      alt: "منظر أمامي ثلاثي الأرباع لدراجة VANTA 890 R الرياضية بهيكل كوبالت على أرضية استوديو سوداء",
    },
    {
      label: "ثلاثة أرباع خلفي",
      caption: "إطار خلفي مكشوف، ممتص صدمات وضوء خلفي LED",
      alt: "منظر خلفي ثلاثي الأرباع للـ VANTA 890 R يظهر خزان الكوبالت والضوء الخلفي والعادم تحت المقعد",
    },
    {
      label: "منظر جانبي",
      caption: "هيكل كوبالت · ملف جانبي كامل، عجلات محمّلة",
      alt: "ملف جانبي كامل لدراجة VANTA 890 R بهيكل كوبالت أمام خلفية استوديو سوداء",
    },
    {
      label: "المحرك",
      caption: "توأم 889 سم³ · أغطية مبيت مصقولة",
      alt: "تفصيل قريب للمحرك التوأم المتوازي 889 سم³ وأغطية الألومنيوم المصقول والبراغي المشغولة",
    },
    {
      label: "الهيكل الشبكي",
      caption: "شبكة كرومولي · طلاء قرمزي",
      alt: "تفصيل أنابيب الهيكل الشبكي القرمزي ولحاماتها وممتص الصدمات الخلفي",
    },
    {
      label: "المقصورة",
      caption: "مقود مخروطي · شاشة TFT بخمس بوصات، وضع ليلي",
      alt: "منظر علوي للمقصورة: مقود مخروطي وكرسي تثليث مشغول وشاشة TFT بخمس بوصات",
    },
  ],
};
