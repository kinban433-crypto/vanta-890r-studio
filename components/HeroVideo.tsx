"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import FireButton from "./FireButton";

const NAV = [
  { label: "Motorcycles", href: "#motorcycles" },
  { label: "Helmets", href: "#helmets" },
  { label: "Visit", href: "#visit" },
];

export default function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-media]",
        { yPercent: 0, scale: 1.02 },
        {
          yPercent: 14,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.to("[data-hero-copy]", {
        yPercent: -16,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-void"
    >
      <div data-hero-media className="absolute inset-0 -z-10 will-change-transform">
        <video
          className="h-full w-full object-cover"
          src="/video/casablanca-sunset.mp4"
          poster="/video/casablanca-sunset-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,13,17,0.82)_0%,rgba(11,13,17,0.25)_34%,rgba(11,13,17,0.55)_68%,#0b0d11_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_20%,transparent_35%,rgba(11,13,17,0.75)_100%)]" />
      </div>

      <header className="relative z-20 flex items-start justify-between gap-6 px-6 pt-6 sm:px-10">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-lg font-semibold tracking-[0.22em] text-white">
              VANTA
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
              MOTO
            </span>
          </div>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.34em] text-white/50">
            Motorcycles &amp; helmets · Casablanca
          </p>
        </div>

        <nav className="hidden items-center gap-7 font-mono text-[10px] uppercase tracking-[0.22em] text-white/70 sm:flex">
          {NAV.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={
                index === NAV.length - 1
                  ? "rounded-full border border-white/25 px-4 py-2 text-white/85 backdrop-blur-md transition hover:border-white/70 hover:text-white"
                  : "transition hover:text-white"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="relative z-20 px-6 pb-8 sm:px-10 sm:pb-14">
        <div data-hero-copy className="mx-auto max-w-6xl">
          <p className="eyebrow mt-8 flex items-center gap-3 text-[#fb923c] sm:mt-0">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
            Corniche · 18:42 · Sea air
          </p>

          <h1
            id="hero-title"
            className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,7.4vw,6rem)] font-medium leading-[0.96] tracking-[-0.04em] text-white sm:mt-6"
          >
            Casablanca ends.
            <br />
            <span className="text-[#fb923c]">The road begins.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-[15px]">
            The whole licence ladder under one roof — 49 cc commuters to the 1 198 cc tourer —
            and a sunset test ride down the Corniche before you decide.
          </p>

          <div className="mt-6 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
            <FireButton href="#visit" label="Claim a sunset ride" note="2 slots left this week" />
            <a
              href="#motorcycles"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-md transition hover:border-white/70 hover:text-white active:scale-[0.98]"
            >
              Browse 9 models
              <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-7 flex max-w-6xl items-center justify-between gap-4 border-t border-white/15 pt-4 font-mono text-[9px] uppercase tracking-[0.26em] text-white/45 sm:mt-10">
          <span>Scroll to ride · Helmets XS–XXL</span>
          <span className="hidden sm:inline">Film · Pexels / Pavel Danilyuk</span>
        </div>
      </div>
    </section>
  );
}
