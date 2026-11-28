import type { StaticImageData } from "next/image";

import adventureImage from "@/assets/catalogue/adventure-650.jpg";
import cityImage from "@/assets/catalogue/city-125.jpg";
import cruiserImage from "@/assets/catalogue/cruiser-700.jpg";
import helmetFullFaceImage from "@/assets/catalogue/helmet-full-face.jpg";
import helmetModularImage from "@/assets/catalogue/helmet-modular.jpg";
import helmetOffroadImage from "@/assets/catalogue/helmet-offroad.jpg";
import helmetOpenImage from "@/assets/catalogue/helmet-open.jpg";
import mopedImage from "@/assets/catalogue/moped-50.jpg";
import naked400Image from "@/assets/catalogue/naked-400.jpg";
import scooterImage from "@/assets/catalogue/scooter-125.jpg";
import touringImage from "@/assets/catalogue/touring-1200.jpg";
import trailImage from "@/assets/catalogue/trail-300.jpg";
import flagshipImage from "@/assets/gallery/studio-three-quarter.jpg";

export type SegmentKey = "50-125" | "250-400" | "600-800" | "900-plus";

export interface Motorcycle {
  slug: string;
  name: string;
  segment: string;
  segmentKey: SegmentKey;
  cc: number;
  power: string;
  weight: string;
  licence: string;
  price: number;
  blurb: string;
  image: StaticImageData;
  alt: string;
  flagship?: boolean;
}

export interface Helmet {
  slug: string;
  name: string;
  type: string;
  certification: string;
  weight: string;
  sizes: string;
  price: number;
  blurb: string;
  image: StaticImageData;
  alt: string;
}

export const PRICE_NOTE = "Prix indicatif TTC";

/**
 * The showroom floor, ordered by displacement. Every card is a single
 * photograph plus catalogue data — there are no product detail routes in this
 * concept build, so enquiries funnel to `#visit`.
 */
export const MOTORCYCLES: Motorcycle[] = [
  {
    slug: "vx-50-city",
    name: "VX 50 City",
    segment: "Moped",
    segmentKey: "50-125",
    cc: 49,
    power: "3.4 hp",
    weight: "96 kg",
    licence: "Sans permis",
    price: 13900,
    blurb:
      "The first key. Automatic, 45 km/h, and light enough to park anywhere in the medina.",
    image: mopedImage,
    alt: "VX 50 City moped in cream and matte black, front three-quarter studio view",
  },
  {
    slug: "vx-125-city",
    name: "VX 125 City",
    segment: "Scooter",
    segmentKey: "50-125",
    cc: 125,
    power: "12.5 hp",
    weight: "122 kg",
    licence: "A1",
    price: 24900,
    blurb:
      "A commuter scooter built for Casablanca traffic: twist-and-go, 17-inch wheels, 45 km/l.",
    image: scooterImage,
    alt: "VX 125 City scooter in pearl white, front three-quarter studio view",
  },
  {
    slug: "vx-125-s",
    name: "VX 125 S",
    segment: "Street",
    segmentKey: "50-125",
    cc: 124,
    power: "13 hp",
    weight: "138 kg",
    licence: "A1",
    price: 27900,
    blurb: "A full-size 125 with a six-speed box and a round LED lamp. Learner-legal, not toy-sized.",
    image: cityImage,
    alt: "VX 125 S entry-level naked street bike in matte graphite grey, front three-quarter studio view",
  },
  {
    slug: "vx-300-rally",
    name: "VX 300 Rally",
    segment: "Trail",
    segmentKey: "250-400",
    cc: 292,
    power: "30 hp",
    weight: "158 kg",
    licence: "A",
    price: 56900,
    blurb:
      "Long travel, high fender, spoked wheels. The Atlas passes start forty minutes from the door.",
    image: trailImage,
    alt: "VX 300 Rally dual-sport motorcycle in red and white with knobby tyres, front three-quarter studio view",
  },
  {
    slug: "vx-400-n",
    name: "VX 400 N",
    segment: "Naked",
    segmentKey: "250-400",
    cc: 398,
    power: "44 hp",
    weight: "168 kg",
    licence: "A",
    price: 64900,
    blurb: "The city sweet spot: enough torque for the ring road, 168 kg to thread the centre.",
    image: naked400Image,
    alt: "VX 400 N naked motorcycle in burnt orange with twin LED headlight, front three-quarter studio view",
  },
  {
    slug: "vx-650-adventure",
    name: "VX 650 Adventure",
    segment: "Adventure",
    segmentKey: "600-800",
    cc: 649,
    power: "70 hp",
    weight: "208 kg",
    licence: "A",
    price: 89900,
    blurb:
      "Touring screen, 20-litre tank, aluminium sump guard. Built for Marrakech in one sitting.",
    image: adventureImage,
    alt: "VX 650 Adventure motorcycle in white and blue with tall windscreen and skid plate, front three-quarter studio view",
  },
  {
    slug: "vx-700-cruiser",
    name: "VX 700 Cruiser",
    segment: "Cruiser",
    segmentKey: "600-800",
    cc: 689,
    power: "73 hp",
    weight: "229 kg",
    licence: "A",
    price: 94500,
    blurb:
      "Low seat, forward pegs, V-twin torque. The coastal road to Essaouira, at 90 km/h.",
    image: cruiserImage,
    alt: "VX 700 Cruiser in gloss black with chrome exhaust and low seat, front three-quarter studio view",
  },
  {
    slug: "vanta-890-r",
    name: "VANTA 890 R",
    segment: "Naked",
    segmentKey: "900-plus",
    cc: 889,
    power: "119 hp",
    weight: "189 kg",
    licence: "A",
    price: 96900,
    blurb:
      "The flagship. 889 cc parallel twin in a chromoly trellis — the bike rendered live at the top of this page.",
    image: flagshipImage,
    alt: "VANTA 890 R naked sport bike in cobalt bodywork, three-quarter front studio view",
    flagship: true,
  },
  {
    slug: "vx-1200-gt",
    name: "VX 1200 GT",
    segment: "Sport-touring",
    segmentKey: "900-plus",
    cc: 1198,
    power: "150 hp",
    weight: "249 kg",
    licence: "A",
    price: 159000,
    blurb:
      "Shaft drive, integrated panniers, cruise control. Two-up across the Rif without a stopwatch.",
    image: touringImage,
    alt: "VX 1200 GT sport-touring motorcycle in graphite grey with side panniers and tall screen, front three-quarter studio view",
  },
];

export const HELMETS: Helmet[] = [
  {
    slug: "aero-ff",
    name: "Aero FF",
    type: "Full-face",
    certification: "ECE 22.06",
    weight: "1 450 g",
    sizes: "XS–XXL",
    price: 1890,
    blurb: "Track-derived shell, Pinlock-ready clear visor, removable washable liner.",
    image: helmetFullFaceImage,
    alt: "Aero FF full-face helmet in gloss black with a cobalt stripe and closed dark visor",
  },
  {
    slug: "aero-modular",
    name: "Aero Modular",
    type: "Modular",
    certification: "ECE 22.06",
    weight: "1 690 g",
    sizes: "S–XXL",
    price: 2490,
    blurb: "Flip-up chin bar for city heat, drop-down sun visor, comms-ready cheek pads.",
    image: helmetModularImage,
    alt: "Aero Modular touring helmet in matte grey with a clear visor, side three-quarter studio view",
  },
  {
    slug: "trail-x",
    name: "Trail X",
    type: "Off-road",
    certification: "ECE 22.06",
    weight: "1 380 g",
    sizes: "S–XL",
    price: 2190,
    blurb: "Peak, goggles and washable cheek pads included. Fits over a neck brace.",
    image: helmetOffroadImage,
    alt: "Trail X off-road helmet in white with red graphics, long peak and goggles",
  },
  {
    slug: "heritage-open",
    name: "Heritage Open",
    type: "Open-face",
    certification: "ECE 22.06",
    weight: "1 050 g",
    sizes: "XS–XL",
    price: 1290,
    blurb: "Cream shell, leather trim, snap visor. For scooters and short city runs.",
    image: helmetOpenImage,
    alt: "Heritage Open retro open-face helmet in cream with brown leather trim and chrome visor snap",
  },
];

export const SEGMENTS: { key: SegmentKey | "all"; label: string }[] = [
  { key: "all", label: "All models" },
  { key: "50-125", label: "50–125 cc" },
  { key: "250-400", label: "250–400 cc" },
  { key: "600-800", label: "600–800 cc" },
  { key: "900-plus", label: "900+ cc" },
];

/** Deterministic thousands spacing — no locale data, so SSR and hydration agree. */
export function formatMAD(value: number) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
