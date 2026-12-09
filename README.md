# Design Engine

Code-rendered social media posts built with Next.js and `next/og`. Edit one data file, preview the result, and export PNGs at 1080×1350.

![Committee post preview](./preview.jpg)

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000/design/instagram`.

To export the current designs:

```bash
pnpm dev        # terminal 1
pnpm export     # terminal 2
```

PNGs are written to `out/`.

## Customize

- **Brand text and logo:** `BRAND` in `design/instagram/data.ts`.
- **Committees:** `COMMITTEE_DESIGNS` and `DESIGN_LIST` in `design/instagram/data.ts`.
- **Layout and type scale:** `design/instagram/render.tsx`.
- **Teaser posts:** `design/instagram/stay-tuned.tsx` and `STAY_TUNED`.
- **Images and fonts:** `public/design/instagram/` and `public/fonts/`.

Each committee is a single post: cover title, subtitle, agenda, and footer in one 1080×1350 image. The renderer intentionally keeps small labels at 24–26 px so they remain legible when the post is viewed on a phone.

Four image/tone variants are available via the `tone` query parameter:

```text
/api/design/instagram/disec/1?tone=blue           # original image, blue
/api/design/instagram/disec/1?tone=commons-blue   # Wikimedia image, blue
/api/design/instagram/disec/1?tone=mid            # Wikimedia image, 50/50 blend
/api/design/instagram/disec/1?tone=natural        # Wikimedia image, natural
```

`pnpm export` writes all four sets as `out/blue-*.png`, `out/commons-blue-*.png`, `out/mid-*.png`, and `out/natural-*.png`.

## Adding a committee

Add an entry to `COMMITTEE_DESIGNS`:

```ts
"my-committee": {
  slug: "my-committee",
  order: "07",
  abbr: "MY COMMITTEE",
  name: "My Committee",
  kicker: "General Assembly · My Committee",
  image: "/design/instagram/my-committee.jpg",
  coverTitleSize: 160,
  coverSubtitle: "A SHORT SUBTITLE",
  titleLines: ["MY COMMITTEE"],
  slideTwoKicker: "UNUSED",
  slideTwoTitle: ["UNUSED"],
  motto: "A short motto",
  agenda: ["First topic", "Second topic", "Third topic"],
  agendaDetails: ["", "", ""],
  accent: INSTAGRAM_COLORS.blueLight,
},
```

Then add the slug to `DESIGN_LIST`. Image should be 1080×1350 (or larger, portrait); `object-fit: cover` handles the rest.

## Image credits

See `ATTRIBUTION.md`.

## License

MIT. The MUNAIR name, logo, and original committee images are not covered by the MIT license.
