"use client";

import { useEffect, useRef, useState } from "react";
import { LEFT_COIL, RIGHT_COIL } from "@/components/brand/coils";

type IntroPhase = "drawing" | "shifting" | "assembled" | "flying" | "landed" | "done";

// One continuous timeline (ms). Each beat starts before the previous one has
// settled, and every move eases in *and* out, so velocity never jumps between
// beats — the sequence reads as one gesture instead of stacked steps.
const DRAW_DELAY = 400;
const DRAW_MS = 1400; // coils finish at 1800
const SHIFT_AT = 1550; // spiral starts sliding left while the last ~1% draws
const SHIFT_MS = 700;
const WORD_AT = 1900; // wordmark fades in while the spiral is still moving
const WORD_MS = 600;
const FLY_AT = 2450; // lift off while the wordmark is finishing
const FLY_MS = 1000;
const LAND_AT = FLY_AT + FLY_MS; // touchdown: hero logo takes over, blast fires
const HANDOFF_MS = 320; // flying logo cross-fades out over the hero logo
const DONE_AT = LAND_AT + HANDOFF_MS + 80;

const EASE_IN_OUT = "cubic-bezier(.65,0,.35,1)";
const EASE_FLIGHT = "cubic-bezier(.6,0,.2,1)"; // gentle lift-off, long soft landing
const EASE_OUT = "cubic-bezier(.22,1,.36,1)";

export function IntroSplash() {
  const [phase, setPhase] = useState<IntroPhase>("drawing");
  const [flyTransform, setFlyTransform] = useState<string>("");
  const logoRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<SVGPathElement>(null);
  const rightRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    // Reduced motion: CSS already hides the overlay and shows the page as-is.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.body.setAttribute("data-intro", "active");

    // Coil drawing, cubic ease-out (the part that already felt right).
    const left = leftRef.current;
    const right = rightRef.current;
    const lenL = left?.getTotalLength() ?? 1;
    const lenR = right?.getTotalLength() ?? 1;
    if (left && right) {
      left.style.strokeDasharray = `${lenL} ${lenL}`;
      right.style.strokeDasharray = `${lenR} ${lenR}`;
      left.style.strokeDashoffset = String(lenL);
      right.style.strokeDashoffset = String(-lenR);
    }
    let animId = 0;
    let started: number | null = null;

    function frame(now: number) {
      if (started === null) started = now;
      const raw = Math.max(0, Math.min(1, (now - started - DRAW_DELAY) / DRAW_MS));
      const p = 1 - Math.pow(1 - raw, 3);
      if (left && right) {
        left.style.opacity = right.style.opacity = raw > 0.002 ? "1" : "0";
        // left draws from its seed outward; right from its seed back towards the middle
        left.style.strokeDashoffset = String(lenL * (1 - p));
        right.style.strokeDashoffset = String(-lenR * (1 - p));
      }
      if (raw < 1) animId = requestAnimationFrame(frame);
    }
    animId = requestAnimationFrame(frame);

    const timers = [
      setTimeout(() => setPhase("shifting"), SHIFT_AT),
      setTimeout(() => setPhase("assembled"), WORD_AT),
      setTimeout(() => {
        const heroLockup = document.querySelector(".hero-lockup");
        const stage = logoRef.current;
        if (!heroLockup || !stage) {
          setPhase("done");
          document.body.removeAttribute("data-intro");
          return;
        }
        const hero = heroLockup.getBoundingClientRect();
        const logo = stage.getBoundingClientRect();
        const dx = hero.left + hero.width / 2 - (logo.left + logo.width / 2);
        const dy = hero.top + hero.height / 2 - (logo.top + logo.height / 2);
        const scale = hero.width / logo.width;

        document.body.setAttribute("data-intro", "landing");
        setFlyTransform(`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${scale})`);
        setPhase("flying");
      }, FLY_AT),
      setTimeout(() => {
        // Hero logo appears exactly under the landed one; the blast starts now.
        document.body.setAttribute("data-intro", "landed");
        setPhase("landed");
        window.dispatchEvent(new CustomEvent("fyxo-logo-pop"));
      }, LAND_AT),
      setTimeout(() => {
        setPhase("done");
        document.body.removeAttribute("data-intro");
      }, DONE_AT),
    ];

    return () => {
      cancelAnimationFrame(animId);
      timers.forEach(clearTimeout);
      document.body.removeAttribute("data-intro");
    };
  }, []);

  if (phase === "done") return null;

  const isCentered = phase === "drawing";
  const showWordmark = phase === "assembled" || phase === "flying" || phase === "landed";
  const airborne = phase === "flying" || phase === "landed";

  return (
    <div className={`intro-overlay intro-overlay--${phase}`} aria-hidden="true">
      <div className="intro-backdrop">
        <div className="intro-blob intro-blob--a" />
        <div className="intro-blob intro-blob--b" />
        <div className="intro-blob intro-blob--c" />
        <div className="intro-grid-overlay" />
      </div>

      <div
        ref={logoRef}
        className="intro-logo-stage"
        style={{
          transform: airborne ? flyTransform : "translate(-50%, -50%)",
          opacity: phase === "landed" ? 0 : 1,
          transition: airborne
            ? `transform ${FLY_MS}ms ${EASE_FLIGHT}, opacity ${HANDOFF_MS}ms ease`
            : undefined,
        }}
      >
        <svg className="intro-lockup-svg" viewBox="0 0 700 142" aria-hidden="true">
          <defs>
            <filter id="intro-glow" x="-30%" y="-60%" width="160%" height="220%" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceAlpha" stdDeviation="11" result="blur" />
              <feFlood floodColor="rgb(92,196,240)" floodOpacity=".8" />
              <feComposite in2="blur" operator="in" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Spiral: centred while drawing, then slides into its lockup slot */}
          <g
            className="intro-spiral-track"
            filter="url(#intro-glow)"
            style={{
              transform: isCentered ? "translate(221.3px, 8.7px)" : "translate(0px, 0px)",
              transition: `transform ${SHIFT_MS}ms ${EASE_IN_OUT}`,
            }}
          >
            <circle className="seed-dot" cx="55.974" cy="62.498" r="6" />
            <circle className="seed-dot" cx="201.403" cy="62.023" r="6" />
            <path ref={leftRef} className="seg-a" d={LEFT_COIL} />
            <path ref={rightRef} className="seg-b" d={RIGHT_COIL} />
          </g>

          {/* Wordmark: opacity + transform only (no blur filter to re-rasterise) */}
          <g
            className="intro-wordmark"
            style={{
              opacity: showWordmark ? 1 : 0,
              transform: showWordmark ? "translate(0px, 0px)" : "translate(14px, 0px)",
              transition: `opacity ${WORD_MS}ms ease, transform ${WORD_MS}ms ${EASE_OUT}`,
            }}
          >
            <use href="#fx-fyxo" />
          </g>
        </svg>
      </div>

      <small className="intro-caption">Fyxo / enter the orbit</small>
    </div>
  );
}
