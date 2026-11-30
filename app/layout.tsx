import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import GarageGate from "@/components/GarageGate";
import SmoothScroll from "@/components/SmoothScroll";
import { LocaleProvider } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "VANTA Moto — Motorcycle & Helmet Showroom, Casablanca",
  description:
    "A Casablanca showroom for motorcycles from 49 to 1 198 cc and ECE 22.06 helmets: mopeds, scooters, trail, adventure, cruiser and the 890 R flagship. Available in English, French and Arabic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0b0d11] text-[#f5f7fa]">
        <LocaleProvider>
          <GarageGate />
          <SmoothScroll>{children}</SmoothScroll>
          <BackToTop />
        </LocaleProvider>
      </body>
    </html>
  );
}
