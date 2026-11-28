# VANTA 890 R — Naked Sport Studio

A single-page showroom for **VANTA Moto**, a fictional motorcycle and helmet store in
Casablanca. Nine motorcycles line the floor — a 49 cc moped up to a 1 198 cc tourer — with four
ECE 22.06 helmets beside them, built like a Moroccan catalogue entry (category chips,
presentation copy, MAD prices, `Fiche technique`) and staged as a dark editorial studio.

The flagship **VANTA 890 R** is rendered live in-browser from a glTF model — no video, no
image-sequence scroll trick. Paint and frame colourways are live material swaps on the same
mesh; the rest of the range is studio photography.

> VANTA is a fictional marque. The model is CC0 studio artwork, the photography is concept
> imagery of that same virtual bike, and `96 900 MAD` is an indicative price
> (`Prix indicatif TTC`). Nothing here is a real product listing.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.4 (App Router), React 19 |
| Styling | Tailwind CSS 4 via `@tailwindcss/turbopack`, semantic tokens in `app/globals.css` |
| 3D | Three.js 0.187 + `GLTFLoader` / `MeshoptDecoder` |
| Scroll | GSAP 3.15 `ScrollTrigger` + Lenis smooth scrolling |
| Images | `next/image` with statically imported local assets |
| Type | Space Grotesk (display), Inter (body), JetBrains Mono (specs) |

Design rules, palette and accessibility notes live in [`DESIGN.md`](./DESIGN.md).

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Scripts: `npm run dev`, `npm run build`, `npm run start`,
`npm run lint`.

Two config details worth knowing before you touch the build:

- `next.config.ts` sets `cacheComponents: true`, so no prerendered component may read the
  clock or other request-time values at build time.
- `/models/*` is served with `Cache-Control: public, max-age=31536000, immutable`. If you
  replace the GLB, rename the file (or drop the header) or browsers will keep the old one.

## Page order

`app/page.tsx` composes the sections in this order:

1. `BikeScrollShowcase` — the 400vh sticky 3D stage and flagship spotlight (`#studio`)
2. `ProductSummary` — 890 R name, presentation, quick specs, price, CTAs (`#product`)
3. `Showroom` — the filterable motorcycle catalogue (`#motorcycles`)
4. `HelmetRange` — four helmets with fitment and certification (`#helmets`)
5. `StudioGallery` — six numbered frames of the flagship (`#gallery`)
6. Key metrics band
7. Technical sheet, six spec groups (`#specifications`)
8. Visit form and showroom details (`#visit`)
9. Footer with the concept disclaimer

## How the 3D stage works

`components/BikeScrollShowcase.tsx` is the only client component that touches WebGL.

**One canvas, one render loop.** A `WebGLRenderer` is created once on mount with ACES Filmic
tone mapping (exposure `1.05`), a soft PCF shadow map, and a camera at 38° FOV. All work
happens inside `requestAnimationFrame` and in refs. React state is only used for UI that has
to repaint (chapter index, active pin, selected paint), so scrolling never re-renders the
scene tree.

**Scroll drives a target, not the camera.** The stage is a `400vh` section with a
`sticky top-0 h-screen` inner viewport. A single `ScrollTrigger` writes its `0 → 1` progress
into `progressRef`. Four chapters (`SCROLL_CHAPTERS`) define camera position and look-at
targets, sampled at key times `0, 0.25, 0.5, 0.75, 1` with smoothstep interpolation
(`CAMERA_KEYS` / `poseAt`). The render loop damps the live camera toward that goal
(`1 - exp(-6 * dt)`), which is what makes the movement feel weighted rather than snapped.
Lenis is registered on the GSAP ticker and calls `ScrollTrigger.update`; both are skipped
when `prefers-reduced-motion` is set, in which case the camera goes straight to its goal.

**Model normalisation.** `lib/normalizeModel.ts` measures the loaded scene's bounding box and
returns a transform that scales the longest axis to `2.1` m, centres the X/Z footprint, and
seats the lowest point (the tyre contact patch) on `y = 0`. Nothing in the component assumes
the source file's units, so a replacement GLB frames itself. In development the same helper
logs the raw size, mesh names and material names to the console — useful when retuning
materials.

**Materials are retuned, not re-authored.** `tuneMaterials` walks the glTF and matches on mesh
and material names (`tank and tail`, `bodywork`, `trellis`, `gold anodised`, `tyre rubber`,
`seat`, etc.). Bodywork and trellis are `MeshPhysicalMaterial`s: their baked texture map is
dropped so the swatch hex drives an exact clearcoated paint. The four body paints and three
trellis finishes are plain data at the top of the file, so adding a colourway is a one-line
addition.

**Lighting.** `buildStudioEnvironment` renders a tiny scene of emissive panels (overhead key,
cool fill, warm rim) through `PMREMGenerator` to produce the IBL — no HDR file to download.
A directional key light casts real shadows, with a radial-gradient `CanvasTexture` underneath
as a soft contact shadow.

**Hotspot pins are DOM, not sprites.** Each of the four pins has an anchor authored in raw
model space. Every frame `toNormalizedPoint` maps it through the normalisation transform,
projects it with the camera, and writes `translate3d(...)` plus opacity onto the matching
button. That keeps the pins as real focusable buttons (`aria-label`, `aria-pressed`) that the
browser hit-tests, with their own 44 px touch target via a pseudo-element. Selecting a pin
locks the camera to that part's pose and opens the spec drawer; scrolling with velocity closes
it and hands control back to the scroll chapters.

**Responsive framing.** On narrow viewports the camera distance is multiplied by
`1.1 / aspect` (capped at `2.1`) so the whole bike stays in frame instead of being cropped.

### Coordinate debugging

Add `?debug=1` to the URL. A hint appears in the bottom-right of the stage, and clicking the
bike raycasts under the cursor, logs the hit point and copies the `[x, y, z]` coordinate to the
clipboard. That is how the four hotspot anchors in `HOTSPOTS` were placed — paste the value
into a pin's `pin` field.

## Gallery and images

The six photographs are **static imports**, not files in `public/`:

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

To use real photography, replace the six files with the same names and aspect ratio (4:3,
roughly 1600×1200 or larger), then update the matching `caption` and `alt` — the layout does
not need other changes. Adding or removing a frame means also editing the `Gallery (6)` label
and the count in the section copy.

The showroom and helmet cards use a second set of stills in `assets/catalogue/`
(`moped-50`, `scooter-125`, `city-125`, `trail-300`, `naked-400`, `adventure-650`,
`cruiser-700`, `touring-1200`, plus four `helmet-*` frames). They are imported by
`lib/catalogue.ts`, which is the single place to edit a model's name, engine size, power,
weight, licence, price and copy. The flagship card reuses
`assets/gallery/studio-three-quarter.jpg`.

## The 3D model

```
public/models/bike.glb   # ~1.6 MB, meshopt-compressed glTF
```

The stage loads it from `/models/bike.glb` (`MODEL_URL` in `BikeScrollShowcase.tsx`; the
`modelUrl` prop overrides it). It is served as `model/gltf-binary` and cached immutably.

To swap it:

1. Export a glTF-binary with a roughly forward-facing, upright bike. Units do not matter —
   normalisation rescales it — but a coherent origin and no baked camera or lights do.
2. Keep or add mesh/material names that contain the tags `tuneMaterials` matches, otherwise
   the paint swatches and frame finishes will not find their materials. Log the audit output
   in `npm run dev` to see what names you actually have.
3. Drop the file in `public/models/` and point `MODEL_URL` at it (or use a new filename, which
   also avoids the immutable cache). Target well under 3 MB — it is decoded on the main thread
   on mobile.
4. Re-place the four hotspot pins with `?debug=1`.

## Deployment

Deployed on Vercel from `main`:
<https://vanta-890r-studio-kinban433-1816.vercel.app>

The project is linked to GitHub with automatic production deployments disabled, so pushing to
`main` does not redeploy; trigger a deployment from the Vercel dashboard or CLI after a push.
