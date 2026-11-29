import HelmetRange from "@/components/HelmetRange";
import HeroVideo from "@/components/HeroVideo";
import ProductSummary from "@/components/ProductSummary";
import ReservationForm from "@/components/ReservationForm";
import ScrollCraft from "@/components/ScrollCraft";
import Showroom from "@/components/Showroom";
import ShowroomHeader from "@/components/ShowroomHeader";
import StudioGallery from "@/components/StudioGallery";
import SunsetStory from "@/components/SunsetStory";

const KEY_METRICS = [
  {
    index: "01",
    label: "Displacement",
    value: "889",
    unit: "cc",
    sub: "Liquid-cooled parallel twin",
  },
  {
    index: "02",
    label: "Peak power",
    value: "119",
    unit: "hp",
    sub: "At 10,000 rpm",
  },
  {
    index: "03",
    label: "Wet weight",
    value: "189",
    unit: "kg",
    sub: "Ready to ride, 50/50 balance",
  },
  {
    index: "04",
    label: "Seat height",
    value: "815",
    unit: "mm",
    sub: "Upright naked ergonomics",
  },
];

const SPEC_GROUPS = [
  {
    index: "01",
    id: "engine",
    title: "Engine",
    rows: [
      { label: "Type", value: "Naked" },
      { label: "Configuration", value: "Four-stroke, parallel twin, DOHC, 8 valves" },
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
      { label: "Clutch", value: "Assist & slipper, cable actuated" },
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
];

export default function HomePage() {
  return (
    <main className="flex-1">
      <ScrollCraft />
      <ShowroomHeader />

      <HeroVideo />

      <ProductSummary />

      <Showroom />

      <HelmetRange />

      <SunsetStory />

      <StudioGallery />

      {/* Key metrics */}
      <section className="relative isolate overflow-hidden border-y border-white/10 bg-panel">
        <span
          aria-hidden
          className="type-monument pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 select-none text-white/[0.035]"
        >
          890
        </span>

        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
            Measured specification
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
            890 R · MY26
          </p>
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} data-reveal className="px-6 py-10 sm:px-8">
              <p className="font-mono text-[10px] tracking-[0.24em] text-blue-500/80">
                / {metric.index}
              </p>
              <p className="mt-6 font-mono text-4xl font-medium tabular-nums leading-none tracking-tight text-white sm:text-5xl">
                {metric.value}
                <span className="ml-1.5 align-baseline font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                  {metric.unit}
                </span>
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/55">{metric.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical sheet */}
      <section
        id="specifications"
        aria-labelledby="specifications-title"
        className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
      >
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-blue-400">Technical sheet</p>
            <h2 id="specifications-title" data-split className="type-display mt-4">
              Every number,
              <br />
              engineered in.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">
            A compact, high-torque twin wrapped in a visible steel lattice. Figures are quoted
            at the kerb, ready to ride, with a full 17-litre tank.
          </p>
        </div>

        <nav
          aria-label="Technical sheet sections"
          className="sticky top-14 z-30 -mx-6 mt-10 border-y border-white/10 bg-void/90 backdrop-blur-xl sm:-mx-10"
        >
          <div className="flex items-center gap-1 overflow-x-auto px-5 py-2 sm:px-9">
            <span className="hidden shrink-0 pr-3 font-mono text-[9px] uppercase tracking-[0.24em] text-white/40 sm:inline">
              Jump to
            </span>
            {SPEC_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#spec-${group.id}`}
                className="shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 transition hover:bg-white/[0.06] hover:text-white"
              >
                <span className="mr-1.5 tabular-nums text-white/35">{group.index}</span>
                {group.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {SPEC_GROUPS.map((group) => (
            <div
              key={group.title}
              id={`spec-${group.id}`}
              data-reveal
              className="scroll-mt-32 bg-raised p-7 transition-colors duration-300 hover:bg-[#10131a] sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-medium tracking-tight text-white">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] tracking-[0.22em] text-white/45">
                  / {group.index}
                </span>
              </div>

              <dl className="mt-6">
                {group.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-6 border-t border-white/[0.07] py-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                      {row.label}
                    </dt>
                    <dd className="text-right text-[13px] tabular-nums text-white/85">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            Colours — Cobalt Metallic · Obsidian Stealth · Rosso Corsa · Glacier White
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] tabular-nums text-white/45">
            96 900 MAD · Prix indicatif TTC
          </p>
        </div>
      </section>

      {/* Reservation */}
      <section id="visit" aria-labelledby="visit-title" className="border-t border-white/10 bg-panel">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
          <div className="lg:pt-2">
            <p className="eyebrow text-blue-400">Visit / test ride</p>
            <h2 id="visit-title" data-split className="type-display mt-4">
              Visit the
              <br />
              showroom.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Forty-five minutes, as many bikes as you like. Tell us your licence and budget in
              advance and we will have three machines and a helmet in your size staged when you
              arrive.
            </p>

            <dl className="mt-10 space-y-5 border-t border-white/10 pt-8">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  Showroom
                </dt>
                <dd className="mt-1.5 text-sm text-white/80">
                  14 Atelier Lane, Casablanca
                  <br />
                  Tuesday to Saturday · 9:00–19:00
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  On the floor
                </dt>
                <dd className="mt-1.5 text-sm text-white/80">
                  49 to 1 198 cc · helmets XS to XXL
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  Direct line
                </dt>
                <dd className="mt-1.5 text-sm tabular-nums text-white/80">
                  +212 5 22 55 89 00
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/50">
                  Included
                </dt>
                <dd className="mt-1.5 text-sm text-white/80">
                  Licence check, helmet fitting, 20 km road loop
                </dd>
              </div>
            </dl>
          </div>

          <ReservationForm />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-void">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-white">
              VANTA MOTO
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/45">
              Casablanca
            </span>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-white/45">
            Concept showroom. VANTA is a fictional marque; models, prices and helmet
            certifications are indicative. The 890 R geometry is CC0 studio artwork, normalized
            in-browser and rendered live with WebGL; every photograph is staged concept imagery.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/40">
            © 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
