"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import flagship from "@/assets/gallery/studio-three-quarter.jpg";
import { useLocale } from "@/lib/i18n";

type Stage = "idle" | "closed" | "opening" | "done";

const STORAGE_KEY = "vanta:entered";

/**
 * First-visit garage door: the shutter lifts on “Enter” and reveals the bike
 * behind it. Rendered only after mount, so the page works without JS and
 * returning visitors in the same session skip it entirely.
 */
export default function GarageGate() {
  const { t } = useLocale();
  const [stage, setStage] = useState<Stage>("idle");

  useEffect(() => {
    const id = window.setTimeout(() => {
      setStage(window.sessionStorage.getItem(STORAGE_KEY) === "1" ? "done" : "closed");
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (stage !== "closed" && stage !== "opening") return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [stage]);

  if (stage === "idle" || stage === "done") return null;

  const enter = () => {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    setStage("opening");
    window.setTimeout(() => setStage("done"), 1150);
  };

  return (
    <div
      className={`fixed inset-0 z-[80] overflow-hidden bg-void transition-opacity duration-500 ${
        stage === "opening" ? "pointer-events-none" : ""
      }`}
    >
      {/* What sits behind the shutter. */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,rgba(37,99,235,0.28),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 top-[12%] sm:top-[8%]">
          <Image
            src={flagship}
            alt="VANTA 890 R in the Casablanca showroom"
            fill
            priority
            sizes="100vw"
            className="object-contain object-bottom"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
      </div>

      {/* The shutter. */}
      <div
        className={`absolute inset-0 z-10 origin-top transition-transform duration-[1100ms] ease-[cubic-bezier(.72,0,.28,1)] ${
          stage === "opening" ? "-translate-y-[102%]" : "translate-y-0"
        }`}
      >
        <div className="garage-door absolute inset-0" />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-white/45">
            {t("gate.eyebrow")}
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.4rem,8vw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
            VANTA
            <span className="ml-3 align-baseline font-mono text-[clamp(0.7rem,1.4vw,1rem)] uppercase tracking-[0.4em] text-blue-400">
              MOTO
            </span>
          </h1>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">{t("gate.body")}</p>

          <button
            type="button"
            onClick={enter}
            className="glass mt-9 inline-flex min-h-12 items-center gap-3 rounded-full px-7 py-3 font-mono text-[10px] uppercase tracking-[0.24em] text-white transition hover:bg-white/15 active:scale-[0.98]"
          >
            {t("gate.enter")}
            <span aria-hidden>→</span>
          </button>

          <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.26em] text-white/35">
            {t("gate.hint")}
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-transparent via-[#fb923c]/70 to-transparent" />
      </div>
    </div>
  );
}
