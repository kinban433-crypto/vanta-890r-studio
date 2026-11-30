import type { Metadata } from "next";
import { notFound } from "next/navigation";

import LocaleRoute from "@/components/LocaleRoute";
import MotorcycleDetail from "@/components/MotorcycleDetail";
import { MOTORCYCLES } from "@/lib/catalogue";
import { bikeMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

/** Params are read up front to prerender nine static pages; blocking is intended. */
export const instant = false;

export function generateStaticParams() {
  return MOTORCYCLES.map((bike) => ({ slug: bike.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const bike = MOTORCYCLES.find((model) => model.slug === slug);
  if (!bike) return { title: "Modèle introuvable — VANTA Moto" };

  return bikeMetadata("fr", bike);
}

export default async function FrenchMotorcyclePage({ params }: PageProps) {
  const { slug } = await params;
  const bike = MOTORCYCLES.find((model) => model.slug === slug);
  if (!bike) notFound();

  const position = MOTORCYCLES.indexOf(bike);
  const nextBike = MOTORCYCLES[(position + 1) % MOTORCYCLES.length];

  return (
    <>
      <LocaleRoute locale="fr" />
      <MotorcycleDetail bike={bike} nextBike={nextBike} position={position} />
    </>
  );
}
