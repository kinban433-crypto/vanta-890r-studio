"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "Motorcycles", href: "#motorcycles" },
  { label: "Helmets", href: "#helmets" },
  { label: "Visit", href: "#visit" },
];

export default function ShowroomHeader() {
  const [visible, setVisible] = useState(false);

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
          <span className="font-display text-sm font-semibold tracking-[0.22em] text-white">
            VANTA
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.3em] text-white/55 sm:inline">
            MOTO
          </span>
        </a>

        <nav
          aria-label="Showroom"
          className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 sm:gap-8 sm:text-[10px] sm:tracking-[0.22em]"
        >
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap transition hover:text-white ${
                index === LINKS.length - 1
                  ? "rounded-full border border-white/20 px-2.5 py-1.5 text-white/80 hover:border-white/60 sm:px-3.5"
                  : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
