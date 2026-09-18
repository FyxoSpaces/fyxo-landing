"use client";

import { useRef } from "react";
import Link from "next/link";

type NavLink = { href: string; label: string };

/**
 * Phone-width navigation: a spiral button that drops a glass sheet of the same
 * sections the desktop header shows. Uses the native popover (Esc and outside
 * taps close it); links close it explicitly since same-page anchors don't.
 */
export function MobileMenu({ links }: { links: NavLink[] }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const close = () => sheetRef.current?.hidePopover();

  return (
    <>
      <button type="button" className="menu-btn" popoverTarget="mobile-menu" aria-label="Menu">
        <svg viewBox="0 0 275 142" aria-hidden="true">
          <use href="#fx-spiral" />
        </svg>
      </button>

      <div id="mobile-menu" ref={sheetRef} className="menu-sheet" popover="auto">
        <nav aria-label="Mobile">
          <ol className="menu-list">
            {links.map((l, i) => (
              <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
                <Link href={l.href} onClick={close}>
                  <span className="menu-num">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </Link>
              </li>
            ))}
            <li style={{ "--i": links.length } as React.CSSProperties}>
              {/* Close first, then open the card: invoked from inside the sheet, the card
                  would count as nested in it and the sheet would stay open behind. */}
              <button
                type="button"
                className="menu-contact"
                onClick={() => {
                  close();
                  document.getElementById("contact-card")?.showPopover();
                }}
              >
                Get in touch
              </button>
            </li>
          </ol>
        </nav>
        <p className="menu-foot">Fyxo / enter the orbit</p>
      </div>
    </>
  );
}
