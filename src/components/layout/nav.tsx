import Link from "next/link";
import { contactHref, site } from "@/content/site";
import { Lockup } from "@/components/brand/lockup";
import { MobileMenu } from "./mobile-menu";

// Section anchors on the home page; the leading "/" keeps them working from practice pages.
const links = [
  { href: "/#verticals", label: "Products" },
  { href: "/#about", label: "About us" },
  { href: "/#culture", label: "Culture" },
];

export function Nav() {
  return (
    <nav className="nav glass" aria-label="Main">
      <Link className="nav-mark" href="/" aria-label="Fyxo home">
        <Lockup className="nav-lockup" />
        {/* Phones show the wordmark alone; the spiral lives on the menu button there. */}
        <svg className="nav-word" viewBox="318 0 382 142" aria-hidden="true">
          <use href="#fx-fyxo" />
        </svg>
      </Link>
      <div className="nav-links">
        {links.map((l) => (
          <Link key={l.href} className="hide-sm" href={l.href}>
            {l.label}
          </Link>
        ))}
        {/* Native popover: opens without JS, closes on Esc or an outside click. */}
        <button type="button" className="is-cta hide-sm" popoverTarget="contact-card">
          Get in touch
        </button>
        <MobileMenu links={links} />
      </div>

      <div id="contact-card" className="contact-card" popover="auto" aria-labelledby="contact-title">
        <div className="contact-head">
          <p id="contact-title">Get in touch</p>
          <button
            type="button"
            className="contact-close"
            popoverTarget="contact-card"
            popoverTargetAction="hide"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <dl className="contact-list">
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={site.phone.href}>{site.phone.label}</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={contactHref}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Studio</dt>
            <dd>{site.address}</dd>
          </div>
        </dl>
      </div>
    </nav>
  );
}
