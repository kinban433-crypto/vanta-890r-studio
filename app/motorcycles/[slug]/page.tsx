import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import FireButton from "@/components/FireButton";
import ScrollCraft from "@/components/ScrollCraft";
import { MOTORCYCLES, PRICE_NOTE, formatMAD } from "@/lib/catalogue";

type PageProps = { params: Promise<{ slug: string }> };

/** Params are read up front to prerender nine static pages; blocking is intended. */
export const instant = false;

export function generateStaticParams() {
  return MOTORCYCLES.map((bike) => ({ slug: bike.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const bike = MOTORCYCLES.find((model) => model.slug === slug);
  if (!bike) return { title: "Model not found — VANTA Moto" };

  return {
    title: `${bike.name} — VANTA Moto`,
    description: bike.blurb,
  };
}

export default async function MotorcyclePage({ params }: PageProps) {
  const { slug } = await params;
  const bike = MOTORCYCLES.find((model) => model.slug === slug);
  if (!bike) notFound();

  const position = MOTORCYCLES.indexOf(bike);
  const nextBike = MOTORCYCLES[(position + 1) % MOTORCYCLES.length];

  const specs = [
    { label: "Displacement", value: `${bike.cc} cc` },
    { label: "Peak power", value: bike.power },
    { label: "Wet weight", value: bike.weight },
    { label: "Licence", value: bike.licence },
    { label: "Category", value: bike.segment },
  ];

  return (
    <>
      <ScrollCraft />

      <header className="border-b border-white/10 bg-void/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-10">
          <Link href="/" className="flex shrink-0 items-baseline gap-2.5">
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-white">
              VANTA
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.3em] text-white/55 sm:inline">
              MOTO
            </span>
          </Link>

          <nav
            aria-label="Showroom"
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 sm:gap-8 sm:text-[10px] sm:tracking-[0.22em]"
          >
            <Link href="/#motorcycles" className="whitespace-nowrap transition hover:text-white">
              Motorcycles
            </Link>
            <Link href="/#helmets" className="whitespace-nowrap transition hover:text-white">
              Helmets
            </Link>
            <Link
              href="/#visit"
              className="whitespace-nowrap rounded-full border border-white/20 px-2.5 py-1.5 text-white/80 transition hover:border-white/60 hover:text-white sm:px-3.5"
            >
              Visit
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-14">
          <Link
            href="/#motorcycles"
            className="glass mb-7 inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/70 transition hover:text-white"
          >
            <span aria-hidden>←</span>
            Back to the showroom
          </Link>

          <nav aria-label="Breadcrumb" className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
            <Link href="/#motorcycles" className="transition hover:text-white">
              Motorcycles
            </Link>
            <span aria-hidden className="mx-2 text-white/25">
              /
            </span>
            <span className="text-white/70">{bike.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div
              data-parallax
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#0e1117]"
            >
              <Image
                src={bike.image}
                alt={bike.alt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                  {bike.segment}
                </span>
                {bike.flagship ? (
                  <span className="rounded-full bg-blue-600 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white">
                    Flagship
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col">
              <p className="eyebrow text-blue-400">
                / {String(position + 1).padStart(2, "0")} · On the floor
              </p>
              <h1 data-split className="type-display mt-4">
                {bike.name}
              </h1>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] tabular-nums text-white/45">
                {bike.cc} cc · {bike.power} · {bike.licence}
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">{bike.blurb}</p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-3xl font-medium tabular-nums leading-none tracking-tight text-white">
                  {formatMAD(bike.price)}
                  <span className="ml-2 align-baseline font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                    MAD
                  </span>
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                  {PRICE_NOTE} · Financing 12–48 months
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <FireButton href="/#visit" label="Claim a sunset ride" note="2 slots left this week" />
                <Link
                  href="/#motorcycles"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/20 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 transition hover:border-white/60 hover:text-white active:scale-[0.98]"
                >
                  All motorcycles
                </Link>
              </div>
            </div>
          </div>

          <section aria-labelledby="specs-title" className="mt-16 border-t border-white/10 pt-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 id="specs-title" data-split className="type-display-sm">
                Specification
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                {bike.name} · MY26
              </p>
            </div>

            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map((spec) => (
                <div key={spec.label} data-reveal className="bg-raised px-6 py-5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
                    {spec.label}
                  </dt>
                  <dd className="mt-2 text-sm tabular-nums text-white/85">{spec.value}</dd>
                </div>
              ))}
              <div data-reveal className="bg-raised px-6 py-5">
                <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
                  Price
                </dt>
                <dd className="mt-2 text-sm tabular-nums text-white/85">
                  {formatMAD(bike.price)} MAD
                </dd>
              </div>
            </dl>
          </section>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-[11px] leading-relaxed text-white/45">
              Every machine is registered, plated and available for a 20 km road loop from the
              showroom. Bring your licence and helmet; we will bring the bike.
            </p>
            <Link
              href={`/motorcycles/${nextBike.slug}`}
              className="group inline-flex items-center gap-3 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition hover:text-white sm:self-auto"
            >
              Next · {nextBike.name}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
