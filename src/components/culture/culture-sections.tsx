import Link from "next/link";
import { culture } from "@/content/culture";
import { ArrowRight } from "@/components/brand/icons";

export function CultureHero() {
  return (
    <header className="cu-hero">
      <p className="ab-kicker">{culture.kicker}</p>
      <h1 className="cu-title">{culture.title}</h1>
    </header>
  );
}

/** The seven pillars, threaded through spiral nodes like the practice orbit on the home page. */
export function Pillars() {
  return (
    <section className="ab-sec cu-sec" aria-label="Core cultural pillars">
      <ol className="cu-list">
        {culture.pillars.map((p, i) => (
          <li key={p.title} className={`cu-pillar tone-${culture.tones[i % culture.tones.length]}`}>
            <span className="cu-node" aria-hidden="true">
              <svg viewBox="0 0 275 142">
                <use href="#fx-spiral" />
              </svg>
            </span>
            <div className="cu-head ab-reveal">
              <span className="cu-num">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="cu-name">{p.title}</h2>
            </div>
            <p className="cu-body ab-reveal">{p.body}</p>
          </li>
        ))}
      </ol>

      <div className="ab-cta cu-cta ab-reveal">
        <button type="button" className="ab-btn" popoverTarget="contact-card">
          Get in touch
        </button>
        <Link className="ab-btn ab-btn--ghost" href="/about/">
          About Fyxo Spaces
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
