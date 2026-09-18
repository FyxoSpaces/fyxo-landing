import Link from "next/link";
import { about } from "@/content/about";
import { practices } from "@/content/practices";
import { AnimatedMark } from "@/components/brand/animated-mark";
import { Lockup } from "@/components/brand/lockup";
import { ArrowRight } from "@/components/brand/icons";
import { COIL_VIEWBOX, LEFT_COIL, RIGHT_COIL } from "@/components/brand/coils";

const nameOf = (id: string) => practices.find((p) => p.id === id)?.name ?? id;

export function AboutHero() {
  return (
    <header className="ab-hero" id="about">
      <div className="ab-hero-copy">
        <p className="ab-kicker">{about.kicker}</p>
        <h1 className="ab-title">
          Fyxo Spaces is a technology company that{" "}
          <span className="tone-design ab-tint">designs</span>,{" "}
          <span className="tone-build ab-tint">builds</span> and{" "}
          <span className="tone-connect ab-tint">connects</span> digital products.
        </h1>
        <p className="ab-lede">{about.body}</p>
      </div>
      <AnimatedMark className="ab-mark" />
    </header>
  );
}

/** "Design. Build. Connect." and the idea-to-impact flow each practice advances. */
export function Narrative() {
  const [idea, ...rest] = about.flow;

  return (
    <section className="ab-sec" aria-labelledby="ab-narrative">
      <p className="ab-kicker ab-reveal">{about.philosophyLabel}</p>
      <h2 className="ab-words" id="ab-narrative">
        {about.chapters.map((c) => (
          <span key={c.id} className={`tone-${c.id}`}>
            {c.id[0].toUpperCase() + c.id.slice(1)}.
          </span>
        ))}
      </h2>

      <ol className="ab-flow" aria-label="From idea to impact">
        <li className="ab-station">
          <i aria-hidden="true" />
          <span>{idea}</span>
        </li>
        {about.chapters.map((c, i) => (
          <li key={c.id} className="ab-step">
            <span className={`ab-seg tone-${c.id}`}>
              <b>{nameOf(c.id).replace("Fyxo ", "")}</b>
            </span>
            <span className="ab-station">
              <i aria-hidden="true" />
              <span>{rest[i]}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** One chapter per practice; the left column stays pinned while its chapter scrolls. */
export function Philosophy() {
  return (
    <section className="ab-sec ab-chapters" aria-label="How each practice works">
      {about.chapters.map((c, i) => (
        <article key={c.id} className={`ab-chapter tone-${c.id}`}>
          <div className="ab-aside">
            <p className="ab-num">{String(i + 1).padStart(2, "0")}</p>
            <Lockup word={c.id} className="ab-lockup" />
            <p className="ab-shift">
              <span>{c.from}</span>
              <i aria-hidden="true" />
              <span className="sr"> to </span>
              <span>{c.to}</span>
            </p>
          </div>
          <div className="ab-reveal">
            <h3 className="ab-statement">{c.statement}</h3>
            {"body" in c && c.body && <p className="ab-body">{c.body}</p>}
            <ul className="ab-tags">
              {c.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link className="ab-more" href={`/${c.id}`}>
              {`Explore ${nameOf(c.id)}`}
              <ArrowRight />
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}

/** Closing: the double coil draws itself as it scrolls in, over the three-line creed. */
export function Manifesto() {
  return (
    <section className="ab-sec ab-manifesto" aria-labelledby="ab-creed">
      <svg className="ab-coil" viewBox={COIL_VIEWBOX} aria-hidden="true">
        <defs>
          <linearGradient id="ab-coil-grad" gradientUnits="userSpaceOnUse" x1="0" x2="258" y1="0" y2="0">
            <stop offset="0" stopColor="var(--design-lt)" />
            <stop offset=".5" stopColor="var(--build-lt)" />
            <stop offset="1" stopColor="var(--connect-lt)" />
          </linearGradient>
        </defs>
        <path className="ab-coil-a" pathLength={1} d={LEFT_COIL} />
        <path className="ab-coil-b" pathLength={1} d={RIGHT_COIL} />
      </svg>

      <h2 className="ab-creed" id="ab-creed">
        {about.manifesto.map((m) => (
          <span key={m.id} className="ab-reveal">
            We <b className={`tone-${m.id} ab-tint`}>{m.verb}</b> {m.object}
          </span>
        ))}
      </h2>

      <div className="ab-cta ab-reveal">
        <button type="button" className="ab-btn" popoverTarget="contact-card">
          Get in touch
        </button>
        <Link className="ab-btn ab-btn--ghost" href="/#verticals">
          See the practices
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
