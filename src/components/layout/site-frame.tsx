import type { PracticeId } from "@/content/practices";
import { Backdrop } from "./backdrop";
import { Nav } from "./nav";
import { Footer } from "./footer";

/**
 * Page chrome: backdrop, nav, hero, footer. `accent` picks the page's colour
 * scheme (see [data-accent] in globals.css) and the active nav item.
 */
export function SiteFrame({
  accent,
  hero,
  children,
}: {
  accent: "home" | PracticeId;
  hero: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div data-accent={accent}>
      <Backdrop />
      <div className="shell">
        <Nav current={accent === "home" ? undefined : accent} />
        {hero}
      </div>
      {children}
      <Footer />
    </div>
  );
}
