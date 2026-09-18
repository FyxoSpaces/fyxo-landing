import { Fragment } from "react";
import Link from "next/link";
import { practices } from "@/content/practices";
import { contactHref, site } from "@/content/site";

export function Footer() {
  return (
    <div className="foot-wrap" id="culture">
      <footer className="foot glass">
        <div className="foot-grid">
          <dl>
            <dt>Email</dt>
            <dd>
              <a href={contactHref}>{site.email}</a>
            </dd>
          </dl>
          <dl>
            <dt>Studio</dt>
            <dd>{site.studio}</dd>
          </dl>
          <dl>
            <dt>Practices</dt>
            <dd>
              {practices.map((p, i) => (
                <Fragment key={p.id}>
                  {i > 0 && ", "}
                  <Link href={p.href}>{p.navLabel}</Link>
                </Fragment>
              ))}
            </dd>
          </dl>
          <dl>
            <dt>Product</dt>
            <dd>
              <a href={site.product.href}>{site.product.label}</a>
            </dd>
          </dl>
        </div>
        <p className="foot-legal">
          © {new Date().getFullYear()} {site.legalName}. Made in Hyderabad, India.
        </p>
      </footer>
    </div>
  );
}
