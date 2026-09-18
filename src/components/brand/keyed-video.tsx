"use client";

import { useEffect, useRef } from "react";

const SPIRAL_VIDEO = "/Glowing_double_spiral_converging_1080p_20260918134135.mp4";

// Luma key in a tiny WebGL shader: brightness becomes opacity, so the clip's
// black background disappears. (An SVG `filter: url()` on the <video> did this
// before, but iOS WebKit never applies SVG filters to video, leaving a black box.)
// The shader also drops the generator's sparkle watermark in the bottom-right.
const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 uv;
uniform sampler2D tex;
void main() {
  vec3 c = texture2D(tex, uv).rgb;
  float a = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (uv.x > 0.87 && uv.y > 0.77) a = 0.0;
  gl_FragColor = vec4(vec3(a), a); // white, premultiplied by its alpha
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
}

/**
 * The glowing spiral clip, keyed onto a transparent canvas. Until the first
 * frame is drawn the parent keeps showing its still sprite spiral; once drawn,
 * `data-kv-ready` is set on the parent so CSS can swap the still out. If WebGL
 * or autoplay is unavailable (e.g. iOS Low Power Mode), the still simply stays.
 */
export function KeyedVideo({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !video || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let ready = false;
    let running = false;
    let raf = 0;
    let vfc = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = () => {
      if (video.readyState < 2) return;
      size();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!ready) {
        ready = true;
        host.dataset.kvReady = "";
      }
    };

    // Draw once per decoded frame where supported, else once per display frame.
    type VfcVideo = HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    };
    const v = video as VfcVideo;
    const loop = () => {
      if (!running) return;
      draw();
      if (v.requestVideoFrameCallback) vfc = v.requestVideoFrameCallback(loop);
      else raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      video.play().catch(() => {
        running = false; // autoplay refused: keep the still spiral
      });
      loop();
    };
    const stop = () => {
      running = false;
      video.pause();
      cancelAnimationFrame(raf);
      v.cancelVideoFrameCallback?.(vfc);
    };

    // Only decode and draw while on screen.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), {
      rootMargin: "100px",
    });
    io.observe(canvas);

    return () => {
      io.disconnect();
      stop();
      delete host.dataset.kvReady;
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={`kv-canvas ${className ?? ""}`} aria-hidden="true" />
      {/* Source for the canvas. Kept rendered (1px, near-transparent) because iOS
          won't decode frames for a display:none or off-document video. */}
      <video
        ref={videoRef}
        className="kv-source"
        src={SPIRAL_VIDEO}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
    </>
  );
}
