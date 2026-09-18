import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { work, type Product, type WorkImage } from "@/content/work";
import { ArrowRight } from "@/components/brand/icons";
// import wall from "@/assets/work/wall.webp"; // Fyxo Visualiser (hidden)
import skin from "@/assets/work/skin.webp";
import restart from "@/assets/work/restart.webp";
import clara from "@/assets/work/clara.webp";
import steth from "@/assets/work/steth.webp";
import hello from "@/assets/work/hello.webp";
import connect from "@/assets/work/connect.webp";

const covers: Record<WorkImage, StaticImageData> = { /* wall, */ skin, restart, clara, steth, hello, connect };

export function WorkHero() {
  return (
    <header className="cu-hero">
      <p className="ab-kicker">{work.kicker}</p>
      <h1 className="cu-title pw-title">{work.title}</h1>
      <p className="ab-lede">{work.body}</p>
    </header>
  );
}

/**
 * Product grid with CSS-only filters: each chip is a radio, and :has() in
 * globals.css hides cards whose data-tags don't include the checked filter.
 */
export function WorkGrid() {
  return (
    <section className="ab-sec pw" aria-label="Products">
      <fieldset className="pw-filters">
        <legend className="sr">Filter products</legend>
        {work.filters.map((f) => (
          <label key={f.id} className="pw-chip">
            <input type="radio" name="pw-filter" id={`pw-f-${f.id}`} defaultChecked={f.id === "all"} />
            <span>{f.label}</span>
          </label>
        ))}
      </fieldset>

      <ul className="pw-grid">
        {work.products.map((p) => {
          const wide = "featured" in p && p.featured === true;
          return (
            <li key={p.name} className={`pw-card tone-${p.tone}${wide ? " pw-card--wide" : ""}`} data-tags={p.tags.join(" ")}>
              <ProductCard product={p} wide={wide} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ProductCard({ product: p, wide }: { product: Product; wide: boolean }) {
  const body = (
    <>
      <div className="pw-cover">
        <Image
          className="pw-img"
          src={covers[p.image.key]}
          alt={p.image.alt}
          sizes={wide ? "(min-width: 760px) 92vw, 100vw" : "(min-width: 760px) 46vw, 100vw"}
          loading={wide ? "eager" : "lazy"}
        />
      </div>
      <p className="pw-cat">{p.category}</p>
      <h2 className="pw-name">{p.name}</h2>
      <p className="pw-body">{p.body}</p>
      {(p.href || ("ctaPlaceholder" in p && p.ctaPlaceholder)) && (
        <span className="pw-go">
          View product
          <ArrowRight />
        </span>
      )}
    </>
  );

  if (!p.href) return <div className="pw-inner">{body}</div>;

  // Live product sites open in a new tab so visitors keep their place here.
  if (p.href.startsWith("http")) {
    return (
      <a className="pw-inner" href={p.href} target="_blank" rel="noopener noreferrer">
        {body}
        <span className="sr"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link className="pw-inner" href={p.href}>
      {body}
    </Link>
  );
}
