import type { Locale } from "./i18n";

export interface SpecGroup {
  index: string;
  id: string;
  title: string;
  rows: { label: string; value: string }[];
}

export interface KeyMetric {
  index: string;
  label: string;
  value: string;
  unit: string;
  sub: string;
}

export const SPEC_SHEET: Record<Locale, SpecGroup[]> = {
  en: [
    {
      index: "01",
      id: "engine",
      title: "Engine",
      rows: [
        { label: "Type", value: "Naked" },
        { label: "Configuration", value: "Parallel twin, DOHC, 8 valves" },
        { label: "Displacement", value: "889 cc" },
        { label: "Bore × stroke", value: "90.7 × 68.8 mm" },
        { label: "Compression", value: "13.5:1" },
        { label: "Cooling", value: "Liquid cooled" },
        { label: "Fuel system", value: "43 mm throttle bodies" },
        { label: "Power", value: "119 hp at 10,000 rpm" },
        { label: "Max torque", value: "92 Nm at 6,500 rpm" },
        { label: "Fuel / tank", value: "Petrol · 17.0 L" },
      ],
    },
    {
      index: "02",
      id: "transmission",
      title: "Transmission",
      rows: [
        { label: "Gearbox", value: "6-speed" },
        { label: "Clutch", value: "Assist & slipper, cable" },
        { label: "Final drive", value: "Chain 520, 16:41" },
        { label: "Quickshifter", value: "Up & down, standard" },
      ],
    },
    {
      index: "03",
      id: "suspension",
      title: "Suspension",
      rows: [
        { label: "Front", value: "43 mm USD fork, TiN coated" },
        { label: "Front travel", value: "140 mm" },
        { label: "Rear", value: "Piggyback monoshock" },
        { label: "Rear travel", value: "130 mm" },
        { label: "Adjustment", value: "Preload, compression, rebound" },
      ],
    },
    {
      index: "04",
      id: "braking",
      title: "Braking",
      rows: [
        { label: "Front brake", value: "Dual 320 mm floating discs" },
        { label: "Calipers", value: "Radial four-piston" },
        { label: "Rear brake", value: "240 mm disc, two-piston" },
        { label: "ABS", value: "Cornering ABS, switchable" },
        { label: "Rider aids", value: "3 ride modes, traction control" },
      ],
    },
    {
      index: "05",
      id: "wheels",
      title: "Wheels & tyres",
      rows: [
        { label: "Front tyre", value: "120/70 ZR17" },
        { label: "Rear tyre", value: "180/55 ZR17" },
        { label: "Wheels", value: "Cast alloy, 5-spoke" },
        { label: "Front rim", value: "17 × 3.50 in" },
        { label: "Rear rim", value: "17 × 5.50 in" },
      ],
    },
    {
      index: "06",
      id: "dimensions",
      title: "Dimensions & weight",
      rows: [
        { label: "Length", value: "2,060 mm" },
        { label: "Wheelbase", value: "1,435 mm" },
        { label: "Seat height", value: "815 mm" },
        { label: "Ground clearance", value: "145 mm" },
        { label: "Rake / trail", value: "24.5° / 98 mm" },
        { label: "Wet weight", value: "189 kg" },
        { label: "Display", value: "5-inch TFT" },
      ],
    },
  ],
  fr: [
    {
      index: "01",
      id: "engine",
      title: "Moteur",
      rows: [
        { label: "Type", value: "Roadster" },
        { label: "Architecture", value: "Bicylindre parallèle, DOHC, 8 soupapes" },
        { label: "Cylindrée", value: "889 cm³" },
        { label: "Alésage × course", value: "90,7 × 68,8 mm" },
        { label: "Taux de compression", value: "13,5:1" },
        { label: "Refroidissement", value: "Liquide" },
        { label: "Alimentation", value: "Corps papillons de 43 mm" },
        { label: "Puissance", value: "119 ch à 10 000 tr/min" },
        { label: "Couple maxi", value: "92 Nm à 6 500 tr/min" },
        { label: "Carburant / réservoir", value: "Essence · 17,0 L" },
      ],
    },
    {
      index: "02",
      id: "transmission",
      title: "Transmission",
      rows: [
        { label: "Boîte", value: "6 vitesses" },
        { label: "Embrayage", value: "Assisté et antidribble, câble" },
        { label: "Transmission finale", value: "Chaîne 520, 16:41" },
        { label: "Shifter", value: "Montée et descente, série" },
      ],
    },
    {
      index: "03",
      id: "suspension",
      title: "Suspension",
      rows: [
        { label: "Avant", value: "Fourche inversée 43 mm, traitée TiN" },
        { label: "Débattement avant", value: "140 mm" },
        { label: "Arrière", value: "Amortisseur unique à bonbonne" },
        { label: "Débattement arrière", value: "130 mm" },
        { label: "Réglages", value: "Précharge, compression, détente" },
      ],
    },
    {
      index: "04",
      id: "braking",
      title: "Freinage",
      rows: [
        { label: "Frein avant", value: "Double disque flottant 320 mm" },
        { label: "Étriers", value: "Radiaux 4 pistons" },
        { label: "Frein arrière", value: "Disque 240 mm, 2 pistons" },
        { label: "ABS", value: "ABS en courbe, déconnectable" },
        { label: "Aides au pilotage", value: "3 modes de conduite, contrôle de traction" },
      ],
    },
    {
      index: "05",
      id: "wheels",
      title: "Roues et pneus",
      rows: [
        { label: "Pneu avant", value: "120/70 ZR17" },
        { label: "Pneu arrière", value: "180/55 ZR17" },
        { label: "Jantes", value: "Alliage coulé, 5 branches" },
        { label: "Jante avant", value: "17 × 3,50 po" },
        { label: "Jante arrière", value: "17 × 5,50 po" },
      ],
    },
    {
      index: "06",
      id: "dimensions",
      title: "Dimensions et poids",
      rows: [
        { label: "Longueur", value: "2 060 mm" },
        { label: "Empattement", value: "1 435 mm" },
        { label: "Hauteur de selle", value: "815 mm" },
        { label: "Garde au sol", value: "145 mm" },
        { label: "Chasse / déport", value: "24,5° / 98 mm" },
        { label: "Poids tous pleins faits", value: "189 kg" },
        { label: "Écran", value: "TFT 5 pouces" },
      ],
    },
  ],
  ar: [
    {
      index: "01",
      id: "engine",
      title: "المحرك",
      rows: [
        { label: "النوع", value: "نيكد" },
        { label: "البنية", value: "توأم متوازٍ، DOHC، 8 صمامات" },
        { label: "السعة", value: "889 سم³" },
        { label: "القطر × الشوط", value: "90.7 × 68.8 مم" },
        { label: "نسبة الانضغاط", value: "13.5:1" },
        { label: "التبريد", value: "سائل" },
        { label: "نظام الوقود", value: "جسم خنق 43 مم" },
        { label: "القدرة", value: "119 حصانًا عند 10 000 دورة" },
        { label: "أقصى عزم", value: "92 نيوتن متر عند 6 500 دورة" },
        { label: "الوقود / الخزان", value: "بنزين · 17.0 لتر" },
      ],
    },
    {
      index: "02",
      id: "transmission",
      title: "نقل الحركة",
      rows: [
        { label: "علبة السرعة", value: "6 سرعات" },
        { label: "القابض", value: "مساعد وانزلاقي، كابل" },
        { label: "النقل النهائي", value: "سلسلة 520، 16:41" },
        { label: "الناقل السريع", value: "صعود ونزول، قياسي" },
      ],
    },
    {
      index: "03",
      id: "suspension",
      title: "التعليق",
      rows: [
        { label: "الأمامي", value: "شوكة مقلوبة 43 مم بطلاء TiN" },
        { label: "المشوار الأمامي", value: "140 مم" },
        { label: "الخلفي", value: "ممتص صدمات أحادي بخزان" },
        { label: "المشوار الخلفي", value: "130 مم" },
        { label: "الضبط", value: "التحميل المسبق، الانضغاط، الارتداد" },
      ],
    },
    {
      index: "04",
      id: "braking",
      title: "الفرملة",
      rows: [
        { label: "الفرامل الأمامية", value: "قرصان عائمان 320 مم" },
        { label: "الملاقط", value: "شعاعية رباعية المكابس" },
        { label: "الفرامل الخلفية", value: "قرص 240 مم، مكبان" },
        { label: "ABS", value: "ABS في المنعطفات، قابل للإيقاف" },
        { label: "مساعدات السائق", value: "3 أوضاع قيادة، تحكم في الجر" },
      ],
    },
    {
      index: "05",
      id: "wheels",
      title: "العجلات والإطارات",
      rows: [
        { label: "الإطار الأمامي", value: "120/70 ZR17" },
        { label: "الإطار الخلفي", value: "180/55 ZR17" },
        { label: "العجلات", value: "سبيكة مصبوبة، 5 أذرع" },
        { label: "الجنط الأمامي", value: "17 × 3.50 بوصة" },
        { label: "الجنط الخلفي", value: "17 × 5.50 بوصة" },
      ],
    },
    {
      index: "06",
      id: "dimensions",
      title: "الأبعاد والوزن",
      rows: [
        { label: "الطول", value: "2 060 مم" },
        { label: "قاعدة العجلات", value: "1 435 مم" },
        { label: "ارتفاع المقعد", value: "815 مم" },
        { label: "الخلوص الأرضي", value: "145 مم" },
        { label: "الميل / المسار", value: "24.5° / 98 مم" },
        { label: "الوزن جاهزة", value: "189 كجم" },
        { label: "الشاشة", value: "TFT 5 بوصة" },
      ],
    },
  ],
};

export const KEY_METRICS: Record<Locale, KeyMetric[]> = {
  en: [
    {
      index: "01",
      label: "Displacement",
      value: "889",
      unit: "cc",
      sub: "Liquid-cooled parallel twin",
    },
    { index: "02", label: "Peak power", value: "119", unit: "hp", sub: "At 10,000 rpm" },
    { index: "03", label: "Wet weight", value: "189", unit: "kg", sub: "Ready to ride, 50/50 balance" },
    { index: "04", label: "Seat height", value: "815", unit: "mm", sub: "Upright naked ergonomics" },
  ],
  fr: [
    {
      index: "01",
      label: "Cylindrée",
      value: "889",
      unit: "cm³",
      sub: "Bicylindre parallèle refroidi par liquide",
    },
    { index: "02", label: "Puissance maxi", value: "119", unit: "ch", sub: "À 10 000 tr/min" },
    {
      index: "03",
      label: "Poids tous pleins faits",
      value: "189",
      unit: "kg",
      sub: "Prête à rouler, équilibre 50/50",
    },
    { index: "04", label: "Hauteur de selle", value: "815", unit: "mm", sub: "Ergonomie roadster droite" },
  ],
  ar: [
    { index: "01", label: "السعة", value: "889", unit: "سم³", sub: "توأم متوازٍ مبرّد بالسائل" },
    { index: "02", label: "أقصى قدرة", value: "119", unit: "حصان", sub: "عند 10 000 دورة" },
    { index: "03", label: "الوزن جاهزة", value: "189", unit: "كجم", sub: "جاهزة للقيادة، توازن 50/50" },
    { index: "04", label: "ارتفاع المقعد", value: "815", unit: "مم", sub: "وضعية قيادة مستقيمة" },
  ],
};
