import type { PracticeId } from "@/content/practices";
import { Backdrop } from "./backdrop";
import { Nav } from "./nav";
import { Footer } from "./footer";

/**
 * Page chrome: backdrop, nav, hero, footer. `accent` picks the page's colour
 * scheme (see [data-accent] in globals.css) and the active nav item.
 * `ambient` is a decorative layer stretched behind the whole page.
 */
export function SiteFrame({
  accent,
  hero,
  ambient,
  children,
}: {
  accent: "home" | PracticeId;
  hero: React.ReactNode;
  ambient?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div data-accent={accent} className={ambient ? "has-ambient" : undefined}>
      <Backdrop />
      {ambient}
      <div className="shell">
        <Nav />
        {hero}
      </div>
      {children}
      <Footer />
    </div>
  );
}
