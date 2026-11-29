# VANTA Studio — DESIGN.md

Design intent: a cinema-dark product studio where the motorcycle is the only photograph and
typography carries the brand. Inspired by the automotive DESIGN.md entries in
`VoltAgent/awesome-claude-design` (cinema-black canvas, monumental display type, zero chrome)
and implemented against the design-system skills in `bergside/awesome-design-skills` /
`bergside/typeui` (`premium`, `sleek`, `editorial`, `dramatic`) — semantic tokens, explicit
states, WCAG 2.2 AA, reduced motion, 44 px touch targets.

## 1. Visual theme & atmosphere

Dark studio, editorial pacing, no decorative chrome. Hairline rules instead of shadows,
letterspaced mono labels for metadata, one giant ghost numeral as the only ornament.
Density: spacious (24/32/40 px section rhythm). Mood: quiet, engineered, expensive.

## 2. Colour palette & roles

| Token | Value | Role |
| --- | --- | --- |
| `--color-void` | `#0B0D11` | Page canvas |
| `--color-panel` | `#0D1016` | Alternating section bands |
| `--color-raised` | `#12151C` | Cards, form, spec cells |
| `--color-ink` | `#F5F7FA` | Primary text |
| `--color-accent` | `#2563EB` | Cobalt: focus rings, active pin, primary hover |
| `--color-signal` | `#DC2626` | Crimson: chassis finish, errors only |

Rules: never pure `#000`; text on `void` must reach 4.5:1 — secondary copy uses
`text-white/55` or brighter, metadata labels never below `/45`. Accent is interaction-only;
it never fills a decorative block.

## 3. Typography

- Display — Space Grotesk (`--font-display`), 500 weight, tracking `-0.035em`.
- Body — Inter (`--font-sans`), 14–16 px, line-height 1.6–1.75.
- Specs/labels — JetBrains Mono (`--font-mono`), 9–10 px, uppercase, tracking `0.2–0.3em`;
  all figures use `tabular-nums`.

Utilities (defined in `app/globals.css`): `.type-display` (fluid `clamp(2.5rem, 5.2vw, 4.25rem)`),
`.type-display-sm`, `.type-monument` (ghost numeral), `.eyebrow`.
One display scale for every section headline — no ad-hoc `text-5xl`.

## 4. Components

- **Hotspot pin** — pill, mono 10 px label; hit area extended 8 px beyond the visual via a
  pseudo-element (≥44 px on touch); `aria-pressed`, visible cobalt focus ring, `active:scale-95`.
- **Spec drawer** — `role="dialog"`, `aria-label`, frosted `bg-panel/95`, single "Resume scroll"
  action, closes on scroll velocity.
- **Swatch** — 20 px colour disc with a 20 px invisible hit pad, `aria-pressed`, `active:scale-95`;
  state announced through a polite live region.
- **Form field** — `bg-white/[0.03]`, hairline border, hover border `/20`, focus border
  `blue-500/70` + ring `/25`, inline error with `role="alert"` and `aria-describedby`.
- **Buttons** — pill, mono uppercase, `min-h-11`; hover flips to accent, `active:scale-[0.98]`,
  `disabled:opacity-50`.

All interactive elements share one global `:focus-visible` ring (2 px cobalt, 3 px offset).

## 5. Layout & spacing

8 pt rhythm: 8/12/16/24/32/40. Container `max-w-6xl` + `px-6 sm:px-10`, sections
`py-24 sm:py-32`. Metrics: 2 columns on mobile, 4 on `sm`. Specs: 1 → 2 columns with 1 px
hairline gutters. Reservation: single column, 0.85fr/1fr at `lg`.

## 6. Product presentation (motorbikes.ma model)

The product reads like a Moroccan catalogue entry, in this site's own skin:
category chip (`Naked`) → model name as the page `<h1>` → one-paragraph presentation with
output/torque/seat/weight → inline quick specs → price block (`96 900 MAD`, labelled
`Prix indicatif TTC`, `Hors frais de mise en route`) with two CTAs (`#reserve`,
`#specifications`) → colours line. The `Fiche technique` grid then follows the catalogue
taxonomy: Engine, Transmission, Suspension, Braking, Wheels & tyres, Dimensions & weight,
with a footer row carrying colours and price again. Gallery uses the same `Galerie (6)`
counter and numbered captions as the source catalogue.

## 7. Depth & elevation

No drop shadows on content. Depth comes from three surface values plus `backdrop-blur` on
floating studio UI. The sunset film supplies its own light; overlays are `bg-black/55`–`bg-panel/95`.

## 8. Do / don't

- Do keep the bike as the only subject: the sunset film plus the studio photographs of the same
  bike (`assets/gallery`). No lifestyle models beyond the single rider in the hero footage.
- Photography section: uniform 1 px hairline frames on `bg-raised`, mono index labels, copy
  captions at `/45`; hover is a 1.03 image scale plus a bottom scrim, disabled under
  `prefers-reduced-motion`.
- Do express hierarchy with type size, weight and letterspacing.
- Don't introduce a third accent colour, gradients on text, or glassmorphism outside the hero and
  sticky header overlays.
- Don't go below `text-white/45` for text; don't use raw hex values in components — use tokens.
- Don't animate layout properties; animate opacity/transform only, and disable under
  `prefers-reduced-motion` (camera damping and smooth scrolling included).

## 9. Responsive behaviour

Mobile: chapter card docks to the bottom (above the colourway bar), nav collapses to the
wordmark, 3D camera distance scales by `1.1 / aspect` so the bike stays in frame, pins keep
44 px hit areas. Breakpoints: `sm` 640, `md` 768, `lg` 1024. Touch targets ≥44 px everywhere.

## 10. QA checklist

- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` clean.
- [ ] All text ≥4.5:1 on its surface (spot-check `/45` labels).
- [ ] Tab through stage, pins, swatches, form: visible ring on every stop.
- [ ] Pins, drawer and swatches reachable and operable with keyboard only.
- [ ] Reduced-motion profile: no smooth scroll, camera snaps, no pulsing hint.
- [ ] No horizontal scroll at 360 px; spec grid and form stack cleanly.
- [ ] Tokens only in new components (`bg-panel`, `bg-raised`, `text-ink`, `bg-accent`).
