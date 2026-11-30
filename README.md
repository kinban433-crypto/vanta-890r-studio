# VANTA Moto — Motorcycle & Helmet Showroom, Casablanca

A showroom for **VANTA Moto**, a fictional motorcycle and helmet store in Casablanca. Nine
motorcycles line the floor — a 49 cc moped up to a 1 198 cc tourer — with four ECE 22.06
helmets beside them, built like a Moroccan catalogue entry (category chips, presentation copy,
MAD prices, `Fiche technique`) and staged as a dark editorial studio.

The page opens on a full-screen sunset ride film down the Corniche, driven by Lenis smooth
scrolling and GSAP `ScrollTrigger`: the footage drifts and the headline lifts away as you
scroll. Every motorcycle has its own detail page at `/motorcycles/[slug]`.

> VANTA is a fictional marque. The photography is concept imagery of a virtual bike and
> `96 900 MAD` is an indicative price (`Prix indicatif TTC`). Nothing here is a real product
> listing. Closure shot: Pexels, free licence (Pavel Danilyuk).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.4 (App Router), React 19 |
| Styling | Tailwind CSS 4 via `@tailwindcss/turbopack`, semantic tokens in `app/globals.css` |
| Scroll | GSAP 3.15 `ScrollTrigger` + Lenis smooth scrolling |
| Media | `next/image` for stills, `public/video/*.mp4` for the hero film |
| Type | Space Grotesk (display), Inter (body), JetBrains Mono (specs) |

Design rules, palette and accessibility notes live in [`DESIGN.md`](./DESIGN.md).

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Scripts: `npm run dev`, `npm run build`, `npm run start`,
`npm run lint`.

One config detail worth knowing before you touch the build: `next.config.ts` sets
`cacheComponents: true`, so no prerendered component may read the clock or other request-time
values at build time.

## Page order

`app/page.tsx` composes the sections in this order:

1. `HeroVideo` — full-viewport Lenis film hero, wordmark, nav and the fire CTA (`#hero`)
2. `ProductSummary` — 890 R name, presentation, quick specs, price, CTAs (`#product`)
3. `Showroom` — the filterable motorcycle catalogue, cards link to detail pages (`#motorcycles`)
4. `HelmetRange` — four helmets with fitment and certification (`#helmets`)
5. `SunsetStory` — sticky photograph beside three scroll-revealed chapters (`#sunset`)
6. `StudioGallery` — six numbered frames of the flagship (`#gallery`)
7. Key metrics band
8. Technical sheet, six spec groups (`#specifications`)
9. Visit form and showroom details (`#visit`)
10. Footer with the concept disclaimer

`ShowroomHeader` fades in at the top once the hero has scrolled away, so the catalogue and the
visit form stay one click anywhere below the film.

## The hero film

`components/HeroVideo.tsx` renders a muted, looping `<video>` with a poster frame, wrapped in
two gradient scrims so white type stays legible over any part of the footage. On scroll,
`[data-hero-media]` drifts and scales while `[data-hero-copy]` lifts and fades — both are
scrubbed `ScrollTrigger`s, skipped entirely under `prefers-reduced-motion`.

```
public/video/
├── casablanca-sunset-4k-10386ff9.mp4      # 4K UHD 3840×2160, 20 s, ~24 MB, Pexels licence
├── casablanca-sunset-1080p-fa814652.mp4   # 1920×1080, 20 s, ~5 MB — narrow screens
└── casablanca-sunset-poster-c8f64810.jpg  # 2560 px first paint + reduced-data fallback
```

`HeroVideo.tsx` picks the file on mount from `(min-width: 1024px)`: wide viewports get the
3840×2160 master, phones and tablets stream the 5 MB 1080p cut, so a phone never pulls the
24 MB hero. The poster renders immediately and stays up until that choice is applied.

`next.config.ts` sends `/video/:path*` with `Cache-Control: public, max-age=31536000,
immutable`, so the film is fetched once per browser and never re-validated. Each filename
therefore ends in a short hash of its own bytes (`sha256sum public/video/*`, first 8 hex
characters). To swap the footage: re-encode, rename the file with its new hash, and update
`HERO_SRC_4K` / `HERO_SRC_1080` / `HERO_POSTER` in `HeroVideo.tsx`. A new hash means a new
URL, so returning visitors download the new film instead of the cached old one — never reuse
an existing hashed name for different content. Keep both H.264 so mobile decoders stay
happy; the parallax crop is why the desktop cut stays 4K.

## Smooth scrolling and scroll craft

`components/SmoothScroll.tsx` mounts one Lenis instance for the whole app in `app/layout.tsx`,
registers it on the GSAP ticker and calls `ScrollTrigger.update` on every scroll. With
`prefers-reduced-motion` it never starts, and the browser scrolls natively.

`components/ScrollCraft.tsx` picks up data attributes in the server-rendered markup:

| Attribute | Effect |
| --- | --- |
| `data-split` | headline splits into words and reveals them with a stagger |
| `data-reveal` | element fades and lifts as it enters the viewport |
| `data-parallax` | the `img`/`video` inside drifts against the scroll |

Only server-rendered text should carry `data-split`: splitting mutates the DOM, which is safe
as long as React does not re-render that subtree. Client components that re-render (the
filtered grid) use `data-reveal` on the list items instead.

## The fire CTA

`components/FireButton.tsx` is the urgency action used in the hero and on every detail page.
It links into the visit form and carries the "2 slots left this week" line. The flame gradient
and pulse are `.fire-btn` / `.fire-spark` in `app/globals.css`, with the animation disabled
under reduced motion.

## Catalogue and detail pages

`lib/catalogue.ts` is the single source of truth: name, segment, engine size, power, weight,
licence, price, blurb, image and alt text, plus `formatMAD` and the filter segments.

`app/motorcycles/[slug]/page.tsx` statically generates one page per model
(`generateStaticParams`), with its own metadata, photograph, price and specification grid.
Unknown slugs 404. The "Next · model" link cycles through the floor.

## Gallery and images

The six flagship photographs are **static imports**, not files in `public/`:

```
assets/gallery/
├── studio-three-quarter.jpg   # 01 three-quarter front
├── studio-rear.jpg            # 02 three-quarter rear
├── studio-profile.jpg         # 03 side elevation
├── detail-engine.jpg          # 04 engine
├── detail-trellis.jpg         # 05 trellis frame
└── detail-cockpit.jpg         # 06 cockpit / TFT
```

`components/StudioGallery.tsx` imports each one and holds the caption, alt text and index in
`STUDIO_SHOTS`. Because they are imported, Next hashes and optimises them at build time and
generates the `blurDataURL` used for the placeholder; the grid requests them at
`(min-width: 1024px) 360px, (min-width: 640px) 48vw, 100vw`.

The showroom and helmet cards use a second set of stills in `assets/catalogue/`
(`moped-50`, `scooter-125`, `city-125`, `trail-300`, `naked-400`, `adventure-650`,
`cruiser-700`, `touring-1200`, plus four `helmet-*` frames). The flagship card reuses
`assets/gallery/studio-three-quarter.jpg`.

To use real photography, replace the files with the same names and aspect ratios and update
the matching captions and alt text; the layout does not need other changes.

## Deployment

Deployed on Vercel from `main`:
<https://vanta-890r-studio-kinban433-1816.vercel.app>

The project is linked to GitHub with automatic production deployments disabled, so pushing to
`main` does not redeploy; trigger a deployment from the Vercel dashboard or CLI after a push.
