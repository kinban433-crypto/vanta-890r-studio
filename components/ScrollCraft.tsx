"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

/**
 * Client-side scroll craft:
 *  - [data-split]   headline lifts into place
 *  - [data-reveal]  element fades and lifts into place
 *  - [data-parallax] photo inside the container drifts as it passes
 *
 * Headlines are animated as a whole rather than split into word spans: the copy
 * is localized, so React re-renders it on every language change and must stay
 * in charge of those text nodes.
 */
export default function ScrollCraft() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((heading) => {
        gsap.fromTo(
          heading,
          { yPercent: 14, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 90%", once: true },
          }
        );
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 34,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });

      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((frame) => {
        const media = frame.querySelector("img, video");
        if (!media) return;
        gsap.fromTo(
          media,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.08,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(refresh);
      context.revert();
    };
  }, []);

  return null;
}
