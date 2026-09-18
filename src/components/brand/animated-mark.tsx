import { KeyedVideo } from "./keyed-video";

/**
 * The spiral mark alone, played from the same keyed clip as AnimatedLockup.
 * The sprite spiral shows until the first frame is drawn (and for
 * reduced-motion users or when autoplay is blocked).
 */
export function AnimatedMark({ className }: { className?: string }) {
  return (
    <span className={`amark ${className ?? ""}`} aria-hidden="true">
      <KeyedVideo className="amark-video" />
      <svg className="amark-still" viewBox="0 0 275 142">
        <use href="#fx-spiral" />
      </svg>
    </span>
  );
}
