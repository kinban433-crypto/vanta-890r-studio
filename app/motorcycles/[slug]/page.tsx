import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MotorcycleDetail from "@/components/MotorcycleDetail";
import { MOTORCYCLES } from "@/lib/catalogue";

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

  return <MotorcycleDetail bike={bike} nextBike={nextBike} position={position} />;
}
