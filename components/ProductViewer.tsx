"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { formatMAD, type Motorcycle } from "@/lib/catalogue";
import { localizeBike } from "@/lib/catalogue-copy";
import { useLocale } from "@/lib/i18n";

/**
 * Product inspection modal: the machine tilts in 3D under the pointer, zooms,
 * and can be switched to a radiology pass (desaturated, high-contrast, scanned).
 */
export default function ProductViewer({ bike, onClose }: { bike: Motorcycle; onClose: () => void }) {
  const { locale, t } = useLocale();
  const copy = localizeBike(locale, bike);
  const [zoom, setZoom] = useState(1);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [radiology, setRadiology] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);

  const clampZoom = (value: number) => Math.min(2.6, Math.max(1, Number(value.toFixed(2))));

  useEffect(() => {
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "+" || event.key === "=") setZoom((z) => clampZoom(z + 0.2));
      if (event.key === "-") setZoom((z) => clampZoom(z - 0.2));
      if (event.key === "r" || event.key === "R") setRadiology((value) => !value);
    };

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((-y * 14).toFixed(1)), y: Number((x * 18).toFixed(1)) });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${copy.name} — ${t("viewer.dialog")}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="lightbox-pop glass w-full max-w-5xl overflow-hidden rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
            {copy.segment} · {bike.cc} cc · {t("viewer.radiology")}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("viewer.closeLabel")}
            className="rounded-full border border-white/25 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 transition hover:border-white/70 hover:text-white"
          >
            {t("viewer.close")} ✕
          </button>
        </div>

        <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
          <div
            className="relative aspect-[4/3] overflow-hidden bg-black"
            onPointerMove={onPointerMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            onWheel={(event) => setZoom((z) => clampZoom(z - event.deltaY * 0.001))}
          >
            <div
              className="absolute inset-0 transition-transform duration-150 ease-out will-change-transform"
              style={{
                transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${zoom})`,
              }}
            >
              <Image
                src={bike.image}
                alt={copy.alt}
                fill
                priority
                sizes="(min-width: 1024px) 760px, 100vw"
                className={`object-cover transition-[filter] duration-300 ${radiology ? "radiology" : ""}`}
              />
            </div>

            {radiology ? (
              <>
                <span aria-hidden className="radiology-grid pointer-events-none absolute inset-0 opacity-50" />
                <span aria-hidden className="radiology-scan pointer-events-none absolute inset-x-0" />
              </>
            ) : null}

            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/60 backdrop-blur-md">
              {Math.round(zoom * 100)}%
            </span>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 p-5 lg:border-l lg:border-t-0">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight text-white">
                {copy.name}
              </h2>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                {bike.cc} cc · {bike.power} · {bike.weight}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-white/55">{copy.blurb}</p>

            <dl className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em]">
              <div>
                <dt className="text-white/40">{t("viewer.zoom")}</dt>
                <dd className="mt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => clampZoom(z - 0.2))}
                    aria-label={t("viewer.zoomOut")}
                    className="h-8 w-8 rounded-full border border-white/20 text-white/80 transition hover:border-white/60 hover:text-white"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => clampZoom(z + 0.2))}
                    aria-label={t("viewer.zoomIn")}
                    className="h-8 w-8 rounded-full border border-white/20 text-white/80 transition hover:border-white/60 hover:text-white"
                  >
                    +
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-white/40">{t("viewer.radiology")}</dt>
                <dd className="mt-1">
                  <button
                    type="button"
                    onClick={() => setRadiology((value) => !value)}
                    aria-pressed={radiology}
                    className={`h-8 rounded-full border px-3 font-mono text-[9px] uppercase tracking-[0.16em] transition ${
                      radiology
                        ? "border-blue-500 bg-blue-600/80 text-white"
                        : "border-white/20 text-white/70 hover:border-white/60 hover:text-white"
                    }`}
                  >
                    {radiology ? t("viewer.xrayOn") : t("viewer.xrayOff")}
                  </button>
                </dd>
              </div>
            </dl>

            <p className="text-[10px] leading-relaxed tracking-wide text-white/35">
              {t("viewer.hint")}
            </p>

            <p className="mt-auto font-mono text-lg tabular-nums text-white">
              {formatMAD(bike.price)}
              <span className="ml-1.5 align-baseline text-[9px] uppercase tracking-[0.16em] text-white/45">
                MAD
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
