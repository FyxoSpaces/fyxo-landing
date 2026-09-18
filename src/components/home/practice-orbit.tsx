import Link from "next/link";
import { practices } from "@/content/practices";
import { ArrowRight } from "@/components/brand/icons";

/**
 * Home navigation to the three practices: one row each, threaded together
 * through spinning spiral nodes like the mark's single continuous line.
 */
export function PracticeOrbit() {
  return (
    <section className="orbit" id="verticals" aria-labelledby="orbit-title">
      <div className="orbit-head">
        <div>
          <p className="orbit-kicker">Enter the orbit</p>
          <h2 className="orbit-title" id="orbit-title">
            Three practices, drawn as one line.
          </h2>
        </div>
      </div>

      <ol className="orbit-list">
        {practices.map((p, i) => (
          <li key={p.id} className={`orbit-row orbit-row--${p.id}`}>
            <Link className="orbit-link" href={p.href} aria-label={`${p.name}: ${p.summary}`}>
              <span className="orbit-node" aria-hidden="true">
                <svg viewBox="0 0 275 142">
                  <use href="#fx-spiral" />
                </svg>
              </span>
              <span className="orbit-name">
                <span className="orbit-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="orbit-word">{p.navLabel}</span>
              </span>
              <span className="orbit-meta">
                <span className="orbit-sum">{p.summary}</span>
                <span className="orbit-items">
                  {p.offer.items.map((item) => item.title).join(" · ")}
                </span>
              </span>
              <span className="orbit-go" aria-hidden="true">
                <ArrowRight />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
