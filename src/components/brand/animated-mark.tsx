const SPIRAL_VIDEO = "/Glowing_double_spiral_converging_1080p_20260918134135.mp4";

/**
 * The spiral mark alone, played from the same clip as AnimatedLockup. The
 * luma-key filter turns the clip's black into transparency; reduced-motion
 * users get the static sprite spiral instead.
 */
export function AnimatedMark({ className }: { className?: string }) {
  return (
    <span className={`amark ${className ?? ""}`} aria-hidden="true">
      <svg className="sprite" focusable="false">
        <filter id="fx-luma-key-mark" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.2126 0.7152 0.0722 0 0"
          />
        </filter>
      </svg>
      <video className="amark-video" src={SPIRAL_VIDEO} autoPlay loop muted playsInline />
      <svg className="amark-still" viewBox="0 0 275 142">
        <use href="#fx-spiral" />
      </svg>
    </span>
  );
}
