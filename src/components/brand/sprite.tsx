import { SPRITE_DEFS } from "./sprite-defs";

// Symbol library for the logo, rendered once per page. <Lockup> and the spark
// field reference its groups with <use href="#fx-…">.
export function Sprite() {
  return (
    <svg
      className="sprite"
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
    >
      <defs dangerouslySetInnerHTML={{ __html: SPRITE_DEFS }} />
    </svg>
  );
}
