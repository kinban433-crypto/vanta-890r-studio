"use client";

import { useEffect, useState } from "react";

import { useLocale } from "@/lib/i18n";

export default function BackToTop() {
  const { t } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 900);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("common.backToTop")}
      className={`glass fixed bottom-5 end-5 z-50 inline-flex h-11 items-center gap-2 rounded-full px-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/80 transition-all duration-300 hover:text-white ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <span aria-hidden>↑</span>
      {t("common.backToTop")}
    </button>
  );
}
