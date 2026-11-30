import type { Metadata } from "next";

import HomePage from "@/components/HomePage";
import LocaleRoute from "@/components/LocaleRoute";
import { homeMetadata } from "@/lib/seo";

export const metadata: Metadata = homeMetadata("ar");

export default function ArabicHomePage() {
  return (
    <>
      <LocaleRoute locale="ar" />
      <HomePage />
    </>
  );
}
