"use client";

import { useEffect, useRef } from "react";

// A field of small spiral marks that spring away from the pointer.
// Place it as the first child of a positioned container; the parent receives the pointer events.
// On the home page it also plays the intro "blast": marks stream out of the hero logo to their places.

const SEED = 20260907;
const RADIUS = 165;
const PUSH = 2.6;
const STIFF = 0.055;
const DAMP = 0.86;
const SVG_NS = "http://www.w3.org/2000/svg";
const TINTS = ["var(--design-lt)", "var(--build-lt)", "var(--connect-lt)", "#ffffff"];

// Blast: a timed glide (not physics), so nothing overshoots or wobbles.
const BURST_MS = 1250; // base travel time
const BURST_JITTER_MS = 450; // per-mark variation so they don't arrive in lockstep
const BURST_STAGGER = 0.12; // ms of delay per px from the logo: near marks leave first
const BURST_CURVE = 0.16; // sideways bow of each path, as a share of its length
const INTRO_FALLBACK_MS = 6000; // reveal the field if the intro never fires its pop

type Burst = {
  start: number;
  dur: number;
  fromX: number;
  fromY: number;
  /** Perpendicular unit vector for the curved path, pre-scaled by bow size. */
  bowX: number;
  bowY: number;
  spin: number;
};

type Particle = {
  el: SVGSVGElement;
  hx: number;
  hy: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  targetOpacity: number;
  burst: Burst | null;
};

// Seeded PRNG (mulberry32) so the layout is identical on every load.
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function SparkField() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const host = layer?.parentElement;
    if (!layer || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(hover: none)").matches;

    let items: Particle[] = [];
    let raf: number | null = null;
    let active = false;
    let mx = -9999;
    let my = -9999;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    let builtW = 0;
    let builtH = 0;

    const introRunning = () =>
      !reduce &&
      (document.body.hasAttribute("data-intro") || document.querySelector(".intro-overlay") !== null);

    const getLogoCenter = (W: number, H: number) => {
      let logoX = W * 0.22;
      let logoY = H * 0.28;
      const heroLockup = host.querySelector(".hero-lockup") || document.querySelector(".hero-lockup");
      if (heroLockup) {
        const lockupRect = heroLockup.getBoundingClientRect();
        const layerRect = layer.getBoundingClientRect();
        logoX = lockupRect.left - layerRect.left + lockupRect.width / 2;
        logoY = lockupRect.top - layerRect.top + lockupRect.height / 2;
      }
      return { logoX, logoY };
    };

    const place = (p: Particle, x: number, y: number, rot: number, scale: number) => {
      p.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    };

    const revealAll = () => {
      for (const p of items) {
        p.burst = null;
        p.el.style.opacity = p.targetOpacity.toFixed(3);
      }
    };

    const build = () => {
      const { width: W, height: H } = layer.getBoundingClientRect();
      if (!W || !H) return;
      builtW = W;
      builtH = H;

      const target = Math.min(220, Math.max(35, Math.round((W * H) / 16000)));
      const cols = Math.max(3, Math.round(Math.sqrt((target * W) / H)));
      const rows = Math.max(2, Math.ceil(target / cols));
      const rand = makeRng(SEED);
      layer.textContent = "";
      items = [];

      // During the intro the marks wait, hidden, for the logo to land.
      const hidden = introRunning();

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const size = 14 + rand() * 20;
          const cx = ((x + 0.15 + rand() * 0.7) / cols) * W;
          const cy = ((y + 0.15 + rand() * 0.7) / rows) * H;
          const targetOpacity = 0.12 + rand() * 0.16;

          const el = document.createElementNS(SVG_NS, "svg");
          el.setAttribute("viewBox", "0 0 275 142");
          el.setAttribute("aria-hidden", "true");
          el.style.width = `${size.toFixed(1)}px`;
          el.style.left = `${(cx - size / 2).toFixed(1)}px`;
          el.style.top = `${(cy - size / 3.9).toFixed(1)}px`;
          el.style.color = TINTS[Math.floor(rand() * TINTS.length)];
          el.style.opacity = hidden ? "0" : targetOpacity.toFixed(3);

          const use = document.createElementNS(SVG_NS, "use");
          use.setAttribute("href", "#fx-spiral");
          use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#fx-spiral");
          el.appendChild(use);
          layer.appendChild(el);

          items.push({ el, hx: cx, hy: cy, ox: 0, oy: 0, vx: 0, vy: 0, targetOpacity, burst: null });
        }
      }

      if (hidden) {
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(revealAll, INTRO_FALLBACK_MS);
      }
    };

    const frame = (now: number) => {
      let busy = false;

      for (const p of items) {
        // Blast glide: logo -> home along a gentle arc, easing out; no springs involved.
        if (p.burst) {
          const b = p.burst;
          const t = Math.min(1, Math.max(0, (now - b.start) / b.dur));
          const e = easeOutQuart(t);
          const rest = 1 - e;
          const arc = Math.sin(Math.PI * e); // 0 at both ends, so it lands exactly home
          const x = b.fromX * rest + b.bowX * arc;
          const y = b.fromY * rest + b.bowY * arc;
          // bright as it leaves the logo, settling to its resting opacity
          const fadeIn = Math.min(1, t / 0.12);
          const opacity = fadeIn * (p.targetOpacity + (0.85 - p.targetOpacity) * rest * rest);
          p.el.style.opacity = opacity.toFixed(3);
          place(p, x, y, b.spin * rest, 0.35 + 0.65 * e);

          if (t >= 1) {
            p.burst = null;
            p.ox = p.oy = p.vx = p.vy = 0;
            p.el.style.opacity = p.targetOpacity.toFixed(3);
            place(p, 0, 0, 0, 1);
          } else {
            busy = true;
          }
          continue;
        }

        // Pointer interaction: small spring displacement around home.
        let fx = 0;
        let fy = 0;
        if (active) {
          const dx = p.hx + p.ox - mx;
          const dy = p.hy + p.oy - my;
          const d = Math.sqrt(dx * dx + dy * dy) || 0.001;
          if (d < RADIUS) {
            const f = (1 - d / RADIUS) ** 2 * PUSH;
            fx = (dx / d) * f;
            fy = (dy / d) * f;
          }
        }
        p.vx = (p.vx + fx - p.ox * STIFF) * DAMP;
        p.vy = (p.vy + fy - p.oy * STIFF) * DAMP;
        p.ox += p.vx;
        p.oy += p.vy;

        const moving =
          Math.abs(p.ox) > 0.06 || Math.abs(p.oy) > 0.06 || Math.abs(p.vx) > 0.06 || Math.abs(p.vy) > 0.06;
        if (moving) {
          place(p, p.ox, p.oy, (p.ox + p.oy) * 0.7, 1);
          busy = true;
        }
      }

      raf = busy || active ? requestAnimationFrame(frame) : null;
    };

    const kick = () => {
      if (raf === null) raf = requestAnimationFrame(frame);
    };

    // Touchdown: the flying logo has landed on the hero logo.
    const onLogoPop = () => {
      clearTimeout(fallbackTimer);
      if (reduce) return revealAll();

      const layerRect = layer.getBoundingClientRect();
      const { logoX, logoY } = getLogoCenter(layerRect.width, layerRect.height);

      for (const cls of ["hero-flash", "hero-shockwave"]) {
        const fx = document.createElement("div");
        fx.className = cls;
        fx.style.left = `${logoX}px`;
        fx.style.top = `${logoY}px`;
        layer.appendChild(fx);
        setTimeout(() => fx.remove(), 1200);
      }

      // Only marks near the viewport fly; the rest simply appear in place off-screen.
      const viewTop = -layerRect.top - 150;
      const viewBottom = viewTop + window.innerHeight + 300;
      const rand = makeRng(SEED ^ 0x5f3759df);
      const now = performance.now();

      for (const p of items) {
        p.ox = p.oy = p.vx = p.vy = 0;
        if (p.hy < viewTop || p.hy > viewBottom) {
          p.burst = null;
          p.el.style.opacity = p.targetOpacity.toFixed(3);
          place(p, 0, 0, 0, 1);
          continue;
        }

        const fromX = logoX - p.hx;
        const fromY = logoY - p.hy;
        const dist = Math.sqrt(fromX * fromX + fromY * fromY) || 1;
        // bow perpendicular to the flight line, alternating sides so the field swirls
        const side = rand() < 0.5 ? -1 : 1;
        const bow = dist * BURST_CURVE * side;
        p.burst = {
          start: now + dist * BURST_STAGGER,
          dur: BURST_MS + rand() * BURST_JITTER_MS,
          fromX,
          fromY,
          bowX: (-fromY / dist) * bow,
          bowY: (fromX / dist) * bow,
          spin: (rand() - 0.5) * 220,
        };
        p.el.style.opacity = "0";
        place(p, fromX, fromY, p.burst.spin, 0.35);
      }

      kick();
    };

    const onMove = (e: PointerEvent) => {
      const r = layer.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      active = true;
      kick();
    };

    const onLeave = () => {
      active = false;
      mx = my = -9999;
      kick();
    };

    // The layer can span the whole page, so its height shifts as content settles.
    // Rebuild only on a real size change, and never mid-intro (it would undo the blast).
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (document.querySelector(".intro-overlay") || items.some((p) => p.burst)) return onResize();
        const { width: W, height: H } = layer.getBoundingClientRect();
        if (Math.abs(W - builtW) < 1 && Math.abs(H - builtH) < 1) return;
        build();
        kick();
      }, 250);
    };
    const resizeObserver = new ResizeObserver(onResize);

    build();
    if (!reduce && !coarse) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave, { passive: true });
    }
    resizeObserver.observe(layer);
    window.addEventListener("fyxo-logo-pop", onLogoPop);

    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      resizeObserver.disconnect();
      window.removeEventListener("fyxo-logo-pop", onLogoPop);
      clearTimeout(resizeTimer);
      clearTimeout(fallbackTimer);
      if (raf !== null) cancelAnimationFrame(raf);
      layer.textContent = "";
    };
  }, []);

  return <div ref={layerRef} className="spark" aria-hidden="true" />;
}
