"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { STUDIO_SHOT_COPY } from "@/lib/gallery-copy";
import { useLocale } from "@/lib/i18n";

import cockpit from "@/assets/gallery/detail-cockpit.jpg";
import engine from "@/assets/gallery/detail-engine.jpg";
import trellis from "@/assets/gallery/detail-trellis.jpg";
import profile from "@/assets/gallery/studio-profile.jpg";
import rear from "@/assets/gallery/studio-rear.jpg";
import threeQuarter from "@/assets/gallery/studio-three-quarter.jpg";

const STUDIO_IMAGES = [threeQuarter, rear, profile, engine, trellis, cockpit];

export default function StudioGallery() {
  const { locale, t } = useLocale();
  const copies = STUDIO_SHOT_COPY[locale];
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = (index: number) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setOpenIndex(index);
  };

  const close = () => {
    setOpenIndex(null);
    openerRef.current?.focus();
  };

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenIndex(null);
        openerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const root = dialogRef.current;
      if (!root) return;

      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);

      if (focusables.length === 0) {
        event.preventDefault();
        root.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (!root.contains(active)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
        return;
      }

      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex]);

  const shot =
    openIndex === null
      ? null
      : {
          ...copies[openIndex],
          index: String(openIndex + 1).padStart(2, "0"),
          src: STUDIO_IMAGES[openIndex],
        };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-blue-400">{t("gallery.eyebrow")}</p>
          <h2 id="gallery-title" data-split className="type-display mt-4">
            {t("gallery.title1")}
            <br />
            {t("gallery.title2")}
          </h2>
        </div>
        <div className="max-w-sm">
          <p className="text-sm leading-relaxed text-white/60">{t("gallery.body")}</p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
            {t("gallery.meta")}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-blue-400/80">
            {t("gallery.hint")}
          </p>
        </div>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {copies.map((copy, index) => (
          <li key={index} data-reveal className="group">
            <figure>
              <div
                className="scan-frame relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-raised"
                onDoubleClick={() => open(index)}
                title={t("gallery.openTitle")}
              >
                <Image
                  src={STUDIO_IMAGES[index]}
                  alt={copy.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span aria-hidden className="scan-beam z-10" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                  {copy.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-white/40">
                  / {String(index + 1).padStart(2, "0")}
                </span>
              </figcaption>
              <div className="mt-1 flex items-start justify-between gap-4">
                <p className="text-xs leading-relaxed text-white/45">{copy.caption}</p>
                <button
                  type="button"
                  onClick={() => open(index)}
                  className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45 underline decoration-white/20 underline-offset-4 transition hover:text-white"
                >
                  {t("gallery.expand")}
                </button>
              </div>
            </figure>
          </li>
        ))}
      </ol>

      {shot ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${shot.label} — ${t("gallery.viewerLabel")}`}
          tabIndex={-1}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <div
            className="lightbox-pop relative w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-contain"
                priority
              />
              <span aria-hidden className="lightbox-scan" />
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </div>

            <div className="mt-4 flex items-start justify-between gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#fb923c]">
                  {shot.index} / {shot.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">{shot.caption}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={t("gallery.closeLabel")}
                className="shrink-0 rounded-full border border-white/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 transition hover:border-white/70 hover:text-white"
              >
                {t("gallery.close")} ✕
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
