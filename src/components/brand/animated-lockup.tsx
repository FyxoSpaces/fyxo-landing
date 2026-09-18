const SPIRAL_VIDEO = "/Glowing_double_spiral_converging_1080p_20260918134135.mp4";

/**
 * The Fyxo lockup with the spiral mark played from video. The clip is a white
 * spiral on black; the luma-key filter turns brightness into opacity so only
 * the glow shows over the backdrop. Reduced-motion users get the sprite spiral.
 */
export function AnimatedLockup({ className }: { className?: string }) {
  return (
    <span className={`alockup ${className ?? ""}`} role="img" aria-label="Fyxo">
      <svg className="sprite" aria-hidden="true" focusable="false">
        <filter id="fx-luma-key" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.2126 0.7152 0.0722 0 0"
          />
        </filter>
      </svg>
      <video
        className="alockup-video"
        src={SPIRAL_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <svg className="alockup-svg" viewBox="0 0 700 142" aria-hidden="true">
        <use className="alockup-still" href="#fx-spiral" />
        <use href="#fx-fyxo" />
      </svg>
    </span>
  );
}
