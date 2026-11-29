import Image, { type StaticImageData } from "next/image";

import cockpit from "@/assets/gallery/detail-cockpit.jpg";
import engine from "@/assets/gallery/detail-engine.jpg";
import trellis from "@/assets/gallery/detail-trellis.jpg";
import profile from "@/assets/gallery/studio-profile.jpg";
import rear from "@/assets/gallery/studio-rear.jpg";
import threeQuarter from "@/assets/gallery/studio-three-quarter.jpg";

interface StudioShot {
  index: string;
  label: string;
  caption: string;
  src: StaticImageData;
  alt: string;
}

const STUDIO_SHOTS: StudioShot[] = [
  {
    index: "01",
    label: "Three-quarter front",
    caption: "Cobalt bodywork, studio key light at 45° · 889 cc parallel twin",
    src: threeQuarter,
    alt: "Three-quarter front view of the VANTA 890 R naked sport bike in cobalt bodywork on a black studio floor",
  },
  {
    index: "02",
    label: "Three-quarter rear",
    caption: "Exposed subframe, piggyback shock and LED tail light",
    src: rear,
    alt: "Rear three-quarter view of the VANTA 890 R showing the cobalt tank, tail light and undertail exhaust",
  },
  {
    index: "03",
    label: "Side elevation",
    caption: "Cobalt bodywork · full side profile, wheels loaded",
    src: profile,
    alt: "Full side profile of the VANTA 890 R naked bike in cobalt bodywork against a black studio backdrop",
  },
  {
    index: "04",
    label: "Engine",
    caption: "889 cc twin · brushed crankcase covers",
    src: engine,
    alt: "Macro detail of the 889 cc parallel twin engine, brushed aluminium covers and machined bolts",
  },
  {
    index: "05",
    label: "Trellis",
    caption: "Chromoly lattice · crimson powder coat",
    src: trellis,
    alt: "Detail of the crimson chromoly trellis frame tubes, weld beads and rear piggyback shock",
  },
  {
    index: "06",
    label: "Cockpit",
    caption: "Tapered bar · 5-inch TFT, night mode",
    src: cockpit,
    alt: "Overhead view of the naked cockpit: tapered handlebar, machined triple clamp and five-inch TFT display",
  },
];

export default function StudioGallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-blue-400">Flagship / 890 R</p>
          <h2 id="gallery-title" data-split className="type-display mt-4">
            The flagship,
            <br />
            on the record.
          </h2>
        </div>
        <div className="max-w-sm">
          <p className="text-sm leading-relaxed text-white/60">
            Six frames of the 890 R from one studio session: the same bike, the same light, no
            retouching on panel gaps or welds.
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
            Gallery (6) · Photography — Marco
          </p>
        </div>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STUDIO_SHOTS.map((shot) => (
          <li key={shot.index} data-reveal className="group">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-raised">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                  {shot.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-white/40">
                  / {shot.index}
                </span>
              </figcaption>
              <p className="mt-1 text-xs leading-relaxed text-white/45">{shot.caption}</p>
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}
