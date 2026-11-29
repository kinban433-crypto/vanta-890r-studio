"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

/**
 * Client-side scroll craft for server-rendered sections:
 *  - [data-split]   headline animates word by word
 *  - [data-reveal]  element fades and lifts into place
 *  - [data-parallax] photo inside the container drifts as it passes
 *
 * Only server-rendered copy should carry data-split: splitting mutates the DOM,
 * which is safe as long as React does not re-render that subtree.
 */
export default function ScrollCraft() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const splitOriginals: { node: Element; html: string }[] = [];

    const splitWords = (root: HTMLElement) => {
      splitOriginals.push({ node: root, html: root.innerHTML });

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.data.trim()) textNodes.push(node);
      }

      const words: HTMLSpanElement[] = [];
      textNodes.forEach((node) => {
        const fragment = document.createDocumentFragment();
        node.data.split(/(\s+)/).forEach((chunk) => {
          if (!chunk) return;
          if (/^\s+$/.test(chunk)) {
            fragment.appendChild(document.createTextNode(chunk));
            return;
          }
          const span = document.createElement("span");
          span.textContent = chunk;
          span.style.display = "inline-block";
          span.style.willChange = "transform, opacity";
          fragment.appendChild(span);
          words.push(span);
        });
        node.replaceWith(fragment);
      });

      return words;
    };

    const context = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((heading) => {
        const words = splitWords(heading);
        if (!words.length) return;
        gsap.set(words, { yPercent: 110, opacity: 0 });
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.035,
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        });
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
      splitOriginals.forEach(({ node, html }) => {
        node.innerHTML = html;
      });
      context.revert();
    };
  }, []);

  return null;
}
