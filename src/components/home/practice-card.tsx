import Link from "next/link";
import type { Practice } from "@/content/practices";
import { Lockup } from "@/components/brand/lockup";
import { ArrowRight, Chevron } from "@/components/brand/icons";

/** Home page card; the list expands on hover and grows its column on wide screens. */
export function PracticeCard({ practice: p }: { practice: Practice }) {
  return (
    <Link className={`v glass v--${p.id}`} href={p.href}>
      <h2 className="sr">{p.name}</h2>
      <Lockup word={p.id} className="v-lockup" />
      <p className="v-lede">{p.summary}</p>
      <span className="v-trigger">
        {p.offer.label}
        <Chevron className="v-chev" />
      </span>
      <div className="v-drop">
        <div>
          <ul className="v-list">
            {p.offer.items.map((item) => (
              <li key={item.title}>{item.title}</li>
            ))}
          </ul>
        </div>
      </div>
      <span className="v-go">
        <b>{`Go to ${p.name}`}</b>
        <ArrowRight />
      </span>
    </Link>
  );
}
