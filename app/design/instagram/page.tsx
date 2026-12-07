import type { Metadata } from "next";

import {
  DESIGN_LIST,
  INSTAGRAM_SIZE,
  SLIDES_PER_COMMITTEE,
  STAY_TUNED,
  STAY_TUNED_SLIDES,
  STAY_TUNED_VARIANTS,
} from "@/design/instagram/data";

export const metadata: Metadata = {
  title: "Instagram design studio",
  robots: { index: false, follow: false },
};

function SlideCard({ slug, name, slide, variant }: { slug: string; name: string; slide: number; variant?: number }) {
  const query = variant ? `?v=${variant}` : "";
  const src = `/api/design/instagram/${slug}/${slide}${query}`;

  return (
    <figure className="card">
      <a href={src} target="_blank" rel="noreferrer">
        <img
          src={src}
          alt={`${name} ${variant ? `variant ${variant} ` : ""}slide ${slide}`}
          width={INSTAGRAM_SIZE.width}
          height={INSTAGRAM_SIZE.height}
          loading="lazy"
        />
      </a>
      <figcaption className="card-meta">
        <span>{name} · 0{slide}</span>
        <a href={src} target="_blank" rel="noreferrer">Open PNG</a>
      </figcaption>
    </figure>
  );
}

export default function StudioPage() {
  return (
    <main className="shell">
      <p className="eyebrow">Code-rendered design engine</p>
      <h1>One image. Every story.</h1>
      <p className="lede">
        Edit the copy and image paths in <code className="code">design/instagram/data.ts</code>. Every post is rendered
        live at {INSTAGRAM_SIZE.width}×{INSTAGRAM_SIZE.height}. Use <code className="code">pnpm export</code> to save
        the current designs as PNG files.
      </p>

      <section className="section" aria-labelledby="committees-title">
        <div className="section-head">
          <div>
            <p className="section-kicker">Committee series</p>
            <h2 id="committees-title">Single-image posts</h2>
          </div>
          <p className="section-kicker">{SLIDES_PER_COMMITTEE} slide per committee</p>
        </div>
        <div className="grid">
          {DESIGN_LIST.map((design) => (
            <SlideCard key={design.slug} slug={design.slug} name={design.name} slide={1} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="teasers-title">
        <div className="section-head">
          <div>
            <p className="section-kicker">Standalone teaser</p>
            <h2 id="teasers-title">Stay tuned</h2>
          </div>
          <p className="section-kicker">{STAY_TUNED_VARIANTS} background variants</p>
        </div>
        <div className="grid">
          {Array.from({ length: STAY_TUNED_SLIDES }, (_, index) => index + 1).map((slide) => (
            <SlideCard key={slide} slug={STAY_TUNED.slug} name="Stay tuned" slide={slide} />
          ))}
        </div>
        <p className="section-kicker" style={{ marginTop: "1rem" }}>
          Add <code className="code">?v=2</code> to a teaser URL to switch the background variant.
        </p>
      </section>
    </main>
  );
}
