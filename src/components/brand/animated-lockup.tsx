import { KeyedVideo } from "./keyed-video";

/**
 * The Fyxo lockup with the spiral mark played from video (keyed onto a canvas
 * by KeyedVideo). The sprite spiral shows until the first video frame is
 * drawn, and stays for reduced-motion users or when autoplay is blocked.
 */
export function AnimatedLockup({ className }: { className?: string }) {
  return (
    <span className={`alockup ${className ?? ""}`} role="img" aria-label="Fyxo">
      <KeyedVideo className="alockup-video" />
      <svg className="alockup-svg" viewBox="0 0 700 142" aria-hidden="true">
        <use className="alockup-still" href="#fx-spiral" />
        <use href="#fx-fyxo" />
      </svg>
    </span>
  );
}
