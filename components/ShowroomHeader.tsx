"use client";

import { useEffect, useState } from "react";

import { useLocale } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

export default function ShowroomHeader() {
  const { t } = useLocale();
  const [visible, setVisible] = useState(false);

  const links = [
    { label: t("nav.motorcycles"), href: "#motorcycles" },
    { label: t("nav.helmets"), href: "#helmets" },
    { label: t("nav.visit"), href: "#visit" },
  ];

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const update = () => {
      setVisible(hero.getBoundingClientRect().bottom <= 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      inert={!visible}
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-void/85 backdrop-blur-xl transition-[opacity,transform] duration-300 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-10">
        <a href="#hero" className="flex shrink-0 items-baseline gap-2.5">
          <span className="font-display text-base font-semibold tracking-[0.2em] text-white sm:text-lg">
            VANTA
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.3em] text-white/55 sm:inline">
            MOTO
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <nav
            aria-label={t("nav.showroom")}
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 sm:gap-8 sm:text-[10px] sm:tracking-[0.22em]"
          >
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap transition hover:text-white ${
                  index === links.length - 1
                    ? "rounded-full border border-white/20 px-2.5 py-1.5 text-white/80 hover:border-white/60 sm:px-3.5"
                    : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
