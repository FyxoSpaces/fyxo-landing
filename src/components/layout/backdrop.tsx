import { preload } from "react-dom";

const BACKDROP_SRC = "/images/backdrop.webp";

/** Fixed photo backdrop with drifting colour blobs, tinted per page via data-accent. */
export function Backdrop() {
  // Fetch the photo alongside the HTML instead of waiting for the stylesheet.
  preload(BACKDROP_SRC, { as: "image", fetchPriority: "high" });

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-img" />
      <span className="blob blob--a" />
      <span className="blob blob--b" />
      <span className="blob blob--c" />
    </div>
  );
}
