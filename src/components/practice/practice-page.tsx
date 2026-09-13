import Link from "next/link";
import { practices, type Practice } from "@/content/practices";
import { SiteFrame } from "@/components/layout/site-frame";
import { Lockup } from "@/components/brand/lockup";
import { SparkField } from "@/components/brand/spark-field";
import { ArrowLeft, ArrowRight } from "@/components/brand/icons";

/** Shared template for the /design, /build and /connect pages. */
export function PracticePage({ practice: p }: { practice: Practice }) {
  const others = practices.filter((o) => o.id !== p.id);

  return (
    <SiteFrame accent={p.id} hero={<PracticeHero practice={p} />}>
      <main>
        <section className="sec">
          <SectionHeading
            label={p.offer.label}
            title={p.offer.title}
            intro={p.offer.intro}
          />
          <div className="cards">
            {p.offer.items.map((item) => (
              <article key={item.title} className="card glass">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sec">
          <SectionHeading label={p.process.label} title={p.process.title} />
          <div className="steps">
            {p.process.items.map((item, i) => (
              <article key={item.title} className="step glass">
                <p className="step-n">{String(i + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sec">
          <div className="cta glass">
            <div>
              <h2>{p.cta.title}</h2>
              <p>{p.cta.body}</p>
            </div>
            <a className="btn" href={p.cta.action.href}>
              {p.cta.action.label}
              <ArrowRight />
            </a>
          </div>
        </section>

        <section className="sec">
          <SectionHeading
            label="The other practices"
            title="Fyxo works across three."
          />
          <div className="cross">
            {others.map((o) => (
              <Link key={o.id} className={`xc glass v--${o.id}`} href={o.href}>
                <Lockup word={o.id} className="xc-lockup" />
                <p>{o.summary}</p>
                <span className="xc-go">
                  {`Go to ${o.name}`}
                  <ArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

function PracticeHero({ practice: p }: { practice: Practice }) {
  return (
    <header className="vhero">
      <SparkField />
      <div className="vhero-copy">
        <Link className="back" href="/">
          <ArrowLeft />
          All practices
        </Link>
        <Lockup word={p.id} className="vhero-lockup" />
        <h1>{p.hero.title}</h1>
        <p className="sub">{p.hero.body}</p>
      </div>
    </header>
  );
}

function SectionHeading({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <>
      <p className="sec-label">{label}</p>
      <h2 className="sec-title">{title}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </>
  );
}
