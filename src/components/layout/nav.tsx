import Link from "next/link";
import { practices, type PracticeId } from "@/content/practices";
import { contactHref } from "@/content/site";
import { Lockup } from "@/components/brand/lockup";

export function Nav({ current }: { current?: PracticeId }) {
  return (
    <nav className="nav glass" aria-label="Main">
      <Link className="nav-mark" href="/" aria-label="Fyxo home">
        <Lockup />
      </Link>
      <div className="nav-links">
        {practices.map((p) => (
          <Link
            key={p.id}
            className="hide-sm"
            href={p.href}
            aria-current={p.id === current ? "page" : undefined}
          >
            {p.navLabel}
          </Link>
        ))}
        <a className="is-cta" href={contactHref}>
          Get in touch
        </a>
      </div>
    </nav>
  );
}
