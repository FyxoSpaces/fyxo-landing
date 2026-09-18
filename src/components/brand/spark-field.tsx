"use client";

import { useEffect, useRef } from "react";

// A field of small spiral marks that spring away from the pointer.
// Place it as the first child of a positioned container; the parent receives the pointer events.

const SEED = 20260907;
const RADIUS = 165;
const PUSH = 2.6;
const STIFF = 0.055;
const DAMP = 0.86;
const SVG_NS = "http://www.w3.org/2000/svg";
const TINTS = ["var(--design-lt)", "var(--build-lt)", "var(--connect-lt)", "#ffffff"];

type Particle = {
  el: SVGSVGElement;
  hx: number;
  hy: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  scale: number;
  targetOpacity: number;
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
    let builtW = 0;
    let builtH = 0;

    const getLogoCenter = (W: number, H: number) => {
      let logoX = W * 0.22;
      let logoY = H * 0.28;
      const heroLockup =
        host.querySelector(".hero-lockup") ||
        document.querySelector(".hero-lockup");
      if (heroLockup) {
        const lockupRect = heroLockup.getBoundingClientRect();
        const layerRect = layer.getBoundingClientRect();
        logoX = lockupRect.left - layerRect.left + lockupRect.width / 2;
        logoY = lockupRect.top - layerRect.top + lockupRect.height / 2;
      }
      return { logoX, logoY };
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

      const isIntroActive =
        !reduce &&
        (document.body.getAttribute("data-intro") === "active" ||
          document.querySelector(".intro-overlay") !== null);
      const { logoX, logoY } = getLogoCenter(W, H);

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

          let ox = 0;
          let oy = 0;
          let scale = 1;

          if (isIntroActive) {
            // Start grouped at the hero logo origin, hidden until the pop explosion
            ox = logoX - cx;
            oy = logoY - cy;
            scale = 0.2;
            el.style.opacity = "0";
            el.style.transform = `translate3d(${ox.toFixed(2)}px,${oy.toFixed(2)}px,0) scale(0.2)`;
          } else {
            el.style.opacity = targetOpacity.toFixed(3);
          }

          const use = document.createElementNS(SVG_NS, "use");
          use.setAttribute("href", "#fx-spiral");
          use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#fx-spiral");
          el.appendChild(use);
          layer.appendChild(el);

          items.push({
            el,
            hx: cx,
            hy: cy,
            ox,
            oy,
            vx: 0,
            vy: 0,
            scale,
            targetOpacity,
          });
        }
      }
    };

    const frame = () => {
      let busy = false;

      for (const p of items) {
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

        if (p.scale < 1) {
          p.scale = Math.min(1, p.scale + 0.042);
          busy = true;
        }

        const rot = (p.ox + p.oy) * 0.7;
        p.el.style.transform = `translate3d(${p.ox.toFixed(2)}px,${p.oy.toFixed(2)}px,0) rotate(${rot.toFixed(2)}deg) scale(${p.scale.toFixed(3)})`;

        if (
          Math.abs(p.ox) > 0.06 ||
          Math.abs(p.oy) > 0.06 ||
          Math.abs(p.vx) > 0.06 ||
          Math.abs(p.vy) > 0.06
        ) {
          busy = true;
        }
      }

      raf = busy || active ? requestAnimationFrame(frame) : null;
    };

    const kick = () => {
      if (raf === null) raf = requestAnimationFrame(frame);
    };

    // Trigger explosion when the moving logo touches down in the hero section
    const onLogoPop = () => {
      if (reduce) return;

      const { width: W, height: H } = layer.getBoundingClientRect();
      const { logoX, logoY } = getLogoCenter(W, H);

      // Create expanding shockwave ripple
      const shockwave = document.createElement("div");
      shockwave.className = "hero-shockwave";
      shockwave.style.left = `${logoX}px`;
      shockwave.style.top = `${logoY}px`;
      layer.appendChild(shockwave);
      setTimeout(() => shockwave.remove(), 1000);

      // Explode each particle outward from the hero logo with luminous flash
      const rand = makeRng(Date.now());
      for (const p of items) {
        p.ox = logoX - p.hx;
        p.oy = logoY - p.hy;
        p.scale = 0.25;

        const dx = p.hx - logoX;
        const dy = p.hy - logoY;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const angle = Math.atan2(dy, dx) + (rand() - 0.5) * 0.45;
        const speed = 16 + (dist / 24) + rand() * 18;

        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed;

        // Bright energetic flash upon emerging from the logo
        p.el.style.transition = "none";
        p.el.style.opacity = "0.95";
        p.el.style.filter = "drop-shadow(0 0 12px rgba(92,196,240,1)) drop-shadow(0 0 24px rgba(29,159,217,.7))";

        // Gracefully settle into the ambient background opacity
        setTimeout(() => {
          p.el.style.transition = "opacity 1.8s cubic-bezier(0.16, 1, 0.3, 1), filter 1.8s ease-out";
          p.el.style.opacity = p.targetOpacity.toFixed(3);
          p.el.style.filter = "none";
          setTimeout(() => {
            p.el.style.transition = "";
          }, 1800);
        }, 130);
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

    // The layer spans the whole page, so its height shifts as content settles.
    // Rebuild only on a real size change, and never mid-intro (it would undo the burst).
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (document.querySelector(".intro-overlay")) return onResize();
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
      if (raf !== null) cancelAnimationFrame(raf);
      layer.textContent = "";
    };
  }, []);

  return <div ref={layerRef} className="spark" aria-hidden="true" />;
}
