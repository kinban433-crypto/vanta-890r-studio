import Image from "next/image";

import Typewriter from "./Typewriter";

const CHAPTERS = [
  {
    index: "01",
    eyebrow: "18:40 · Boulevard de la Corniche",
    title: "The heat lifts off the asphalt.",
    body: "Traffic thins, the lighthouse comes on, and the Atlantic turns the colour of a heated brake disc. This is the hour the showroom empties and the road fills.",
  },
  {
    index: "02",
    eyebrow: "20:10 · The road to El Jadida",
    title: "Sixty kilometres, no stopwatch.",
    body: "Coast road, empty lane, a full tank. Take the 650 Adventure or the 1200 GT and let the twin settle into a rhythm. We hand over the keys at six.",
  },
  {
    index: "03",
    eyebrow: "22:30 · Back in the city",
    title: "Park it under the sodium lights.",
    body: "Ninety kilograms of commuter or two hundred and forty of tourer — either way it fits the medina. Helmets off, engine ticking as it cools.",
  },
];

export default function SunsetStory() {
  return (
    <section id="sunset" aria-labelledby="sunset-title" className="border-t border-white/10 bg-panel">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-[#fb923c]">Sunset ride</p>
            <h2 id="sunset-title" data-split className="type-display mt-4">
              Photography, then the words.
            </h2>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-white/55">
              <span aria-hidden className="text-[#fb923c]">
                ›{" "}
              </span>
              <Typewriter
                className="text-white/80"
                phrases={[
                  "Traffic thins at 18:40.",
                  "The coast road empties.",
                  "The Atlantic turns copper.",
                ]}
              />
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">
            Three hours on the coast, shot at golden hour. Scroll it slowly — the light does
            most of the talking.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div
              data-parallax
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0e1117] sm:aspect-[4/3] lg:aspect-[4/5]"
            >
              <Image
                src="/video/casablanca-sunset-poster.jpg"
                alt="Motorcyclist riding a coastal road at sunset, warm orange sky and sea haze behind the bike"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,13,17,0.85)_100%)]" />
              <p className="absolute bottom-4 left-4 right-4 font-mono text-[9px] uppercase tracking-[0.24em] text-white/70">
                Corniche, Casablanca · golden hour
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-16 sm:gap-20 lg:gap-28 lg:pt-6">
            {CHAPTERS.map((chapter) => (
              <article key={chapter.index} data-reveal className="border-t border-white/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#fb923c]">
                  {chapter.index} / {chapter.eyebrow}
                </p>
                <h3 data-reveal className="type-display-sm mt-4 text-white">
                  {chapter.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
