"use client";

import { useEffect, useRef, useState } from "react";

const LEFT_COIL =
  "M55.974,62.498C55.619,67.128 55.387,66.658 55.31,66.151C54.588,61.383 57.868,56.933 62.635,56.211C70.815,54.972 78.451,60.599 79.69,68.779C81.446,80.372 73.471,91.193 61.878,92.949C46.873,95.222 32.866,84.9 30.593,69.894C27.804,51.476 40.473,34.284 58.891,31.494C80.722,28.188 101.099,43.205 104.406,65.035C108.229,90.278 90.865,113.841 65.621,117.664C36.965,122.004 10.217,102.292 5.877,73.636C1.02,41.568 23.08,11.634 55.148,6.777C90.3,1.453 123.112,25.633 128.437,60.784L129.059,62.668";
const RIGHT_COIL =
  "M129.059,62.668C134.378,97.788 167.155,121.943 202.269,116.625C234.299,111.774 256.332,81.876 251.481,49.846C247.147,21.229 220.434,1.543 191.817,5.877C166.612,9.694 149.274,33.222 153.091,58.426C156.391,80.218 176.733,95.209 198.526,91.908C206.949,90.632 214.167,86.338 219.248,80.291C225.254,73.143 228.273,63.545 226.765,53.588C224.498,38.621 210.527,28.325 195.56,30.592C184.005,32.342 176.057,43.127 177.807,54.682C179.04,62.824 186.64,68.425 194.782,67.192C199.511,66.476 202.765,62.061 202.048,57.332C201.973,56.839 201.748,56.382 201.403,62.023";

type IntroPhase = "drawing" | "shifting" | "assembled" | "flying" | "done";

export function IntroSplash() {
  const [phase, setPhase] = useState<IntroPhase>("drawing");
  const [flyTransform, setFlyTransform] = useState<string>("");
  const logoRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<SVGPathElement>(null);
  const rightRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    // Accessibility: Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    document.body.setAttribute("data-intro", "active");

    // Exact spiral drawing from public/index.html with cubic ease-out
    const left = leftRef.current;
    const right = rightRef.current;
    let animId: number;
    let started: number | null = null;
    const delay = 400;
    const duration = 1400;

    function frame(now: number) {
      if (started === null) started = now;
      const raw = Math.max(0, Math.min(1, (now - started - delay) / duration));
      const p = 1 - Math.pow(1 - raw, 3);
      if (left && right) {
        left.style.opacity = right.style.opacity = raw > 0.002 ? "1" : "0";
        left.style.strokeDasharray = right.style.strokeDasharray = "1";
        left.style.strokeDashoffset = String(1 - p);
        right.style.strokeDashoffset = String(-(1 - p));
      }
      if (raw < 1) {
        animId = requestAnimationFrame(frame);
      }
    }
    animId = requestAnimationFrame(frame);

    // 1.8s: Coils complete in center; spiral glides smoothly left
    const shiftTimer = setTimeout(() => {
      setPhase("shifting");
    }, 1800);

    // 2.25s: Spiral is in position; wordmark reveals cleanly beside it
    const assembleTimer = setTimeout(() => {
      setPhase("assembled");
    }, 2250);

    // 2.85s: Complete logo flies to hero section
    const flyTimer = setTimeout(() => {
      const heroLockup = document.querySelector(".hero-lockup");
      if (!heroLockup || !logoRef.current) {
        setPhase("done");
        document.body.removeAttribute("data-intro");
        return;
      }

      const heroRect = heroLockup.getBoundingClientRect();
      const logoRect = logoRef.current.getBoundingClientRect();

      const currentCenterX = logoRect.left + logoRect.width / 2;
      const currentCenterY = logoRect.top + logoRect.height / 2;
      const targetCenterX = heroRect.left + heroRect.width / 2;
      const targetCenterY = heroRect.top + heroRect.height / 2;

      const centerDeltaX = targetCenterX - currentCenterX;
      const centerDeltaY = targetCenterY - currentCenterY;
      const scale = heroRect.width / logoRect.width;

      document.body.setAttribute("data-intro", "landing");
      setFlyTransform(
        `translate(calc(-50% + ${centerDeltaX}px), calc(-50% + ${centerDeltaY}px)) scale(${scale})`
      );
      setPhase("flying");
    }, 2850);

    // 3.70s: Touchdown! Hero logo pops and background particles explode out
    const popTimer = setTimeout(() => {
      window.dispatchEvent(new CustomEvent("fyxo-logo-pop"));
      const heroLockup = document.querySelector(".hero-lockup");
      if (heroLockup) {
        heroLockup.classList.add("is-popping");
      }
    }, 3700);

    // 4.10s: Intro completes cleanly
    const finishTimer = setTimeout(() => {
      setPhase("done");
      document.body.removeAttribute("data-intro");
    }, 4100);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(shiftTimer);
      clearTimeout(assembleTimer);
      clearTimeout(flyTimer);
      clearTimeout(popTimer);
      clearTimeout(finishTimer);
      document.body.removeAttribute("data-intro");
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  const isCentered = phase === "drawing";
  const showWordmark = phase === "assembled" || phase === "flying";

  return (
    <div className={`intro-overlay intro-overlay--${phase}`} aria-hidden="true">
      <script
        dangerouslySetInnerHTML={{
          __html: `if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.body.setAttribute('data-intro','active');}`,
        }}
      />
      {/* Full-screen glassmorphic themed backdrop with frosted blur & ambient glow */}
      <div className="intro-glass-backdrop">
        <div className="intro-blob intro-blob--a" />
        <div className="intro-blob intro-blob--b" />
        <div className="intro-blob intro-blob--c" />
        <div className="intro-grid-overlay" />
      </div>

      {/* Complete Logo Stage: starts centered, then smoothly flies to hero section */}
      <div
        ref={logoRef}
        className={`intro-logo-stage intro-logo-stage--${phase}`}
        style={
          phase === "flying"
            ? {
                transform: flyTransform,
                transformOrigin: "center center",
              }
            : {
                transform: "translate(-50%, -50%)",
                transformOrigin: "center center",
              }
        }
      >
        <svg
          className="intro-lockup-svg"
          viewBox="0 0 700 142"
          aria-hidden="true"
        >
          {/* Spiral Track: Perfectly centered during drawing (221.3px, 8.7px), then shifts left */}
          <g
            className={`intro-spiral-track intro-spiral-track--${phase}`}
            style={{
              transform: isCentered
                ? "translate(221.3px, 8.7px)"
                : "translate(0px, 0px)",
              transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <circle className="seed-dot" cx="55.974" cy="62.498" r="6" />
            <circle className="seed-dot" cx="201.403" cy="62.023" r="6" />
            <path
              ref={leftRef}
              className="seg-a"
              pathLength={1}
              d={LEFT_COIL}
            />
            <path
              ref={rightRef}
              className="seg-b"
              pathLength={1}
              d={RIGHT_COIL}
            />
          </g>

          {/* Wordmark: Appears cleanly beside the spiral once the spiral is in position */}
          <g
            className={`intro-wordmark intro-wordmark--${phase}`}
            style={{
              opacity: showWordmark ? 1 : 0,
              transform: showWordmark
                ? "translate(0px, 0px)"
                : "translate(10px, 0px)",
              filter: showWordmark ? "blur(0px)" : "blur(6px)",
              transition:
                "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease",
            }}
          >
            <use href="#fx-fyxo" />
          </g>
        </svg>
      </div>

      <small className={`intro-caption intro-caption--${phase}`}>
        Fyxo / enter the orbit
      </small>
    </div>
  );
}
