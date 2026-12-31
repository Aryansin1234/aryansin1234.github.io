import React, { useEffect, useRef } from "react";

/*
 * Flow field: a grid of short strokes, each pointing along a slowly drifting noise field.
 * Colour comes from the site palette: mostly mint, with violet pockets drifting through.
 * The pointer bends nearby strokes into a swirl and lights them up; a click (or tap) sends
 * a shockwave out from that point that throws the strokes outward as it passes.
 * Runs only while on screen; reduced-motion users get one still frame.
 */
const GAP = 24; // px between grid points
const LEN = 8.5; // base half-length of a stroke
const REACH = 220; // px the pointer's swirl extends
const WAVE_SPEED = 760; // px per second
const WAVE_LIFE = 1.5; // seconds
const WAVE_BAND = 80; // px thickness of the shockwave front
const TONES = 8; // colour steps between mint and violet
const LEVELS = 6; // alpha steps for the resting field

type RGB = [number, number, number];
type Wave = { x: number; y: number; t0: number };

// cheap smooth pseudo-noise from layered sines, returns an angle in radians
const field = (x: number, y: number, t: number) =>
  Math.sin(x * 0.0042 + t * 0.6) * 1.6 +
  Math.cos(y * 0.0051 - t * 0.45) * 1.4 +
  Math.sin((x + y) * 0.0027 + t * 0.3) * 1.1;

const smooth = (a: number, b: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

const parse = (c: string, fallback: RGB): RGB => {
  const m = c.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, k: number) =>
  `${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)}`;

const FlowField: React.FC<{ className?: string }> = ({ className }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let light = false;
    let mint: RGB = [95, 224, 192];
    let violet: RGB = [164, 139, 255];
    let tones: string[] = []; // "r,g,b" from mint to violet
    let waves: Wave[] = [];
    // pointer in canvas space, eased so the swirl glides rather than snaps
    const ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999, a: 0, ta: 0 };

    const readColours = () => {
      const s = getComputedStyle(document.documentElement);
      light = !document.documentElement.classList.contains("dark");
      mint = parse(s.getPropertyValue("--accent"), mint);
      violet = parse(s.getPropertyValue("--accent-2"), violet);
      tones = Array.from({ length: TONES }, (_, i) => mix(mint, violet, i / (TONES - 1)));
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      ptr.x += (ptr.tx - ptr.x) * 0.12;
      ptr.y += (ptr.ty - ptr.y) * 0.12;
      ptr.a += (ptr.ta - ptr.a) * 0.08;
      waves = waves.filter((wv) => t - wv.t0 < WAVE_LIFE);

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      // light theme sits on a pale background, so strokes need more weight to read
      const base = light ? 0.14 : 0.07;
      const span = light ? 0.26 : 0.2;

      // soft glow that follows the pointer
      if (ptr.a > 0.01) {
        const g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, REACH * 1.1);
        g.addColorStop(0, `rgba(${tones[2]},${0.1 * ptr.a})`);
        g.addColorStop(1, `rgba(${tones[2]},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(ptr.x - REACH * 1.1, ptr.y - REACH * 1.1, REACH * 2.2, REACH * 2.2);
      }

      // resting strokes are batched by colour + alpha step; active ones are drawn singly on top
      const buckets: (Path2D | undefined)[] = new Array(TONES * LEVELS);
      const lit: { x1: number; y1: number; x2: number; y2: number; a: number; tone: number; lw: number }[] = [];

      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      const ox = (w - (cols - 1) * GAP) / 2;
      const oy = (h - (rows - 1) * GAP) / 2;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * GAP;
          let y = oy + j * GAP;
          let ang = field(x, y, t);
          let len = LEN;

          // violet pockets drift slowly through a mostly mint field
          const drift = 0.5 + 0.5 * Math.sin(x * 0.0023 - t * 0.22 + Math.cos(y * 0.0034 + t * 0.17) * 2);
          let tone = smooth(0.62, 1, drift);
          // brightness shimmers along the flow
          const shimmer = 0.5 + 0.5 * Math.sin(x * 0.0065 + y * 0.0045 + t * 0.7 + ang * 0.6);
          const alpha = base + span * shimmer * shimmer;
          let energy = 0;

          // pointer swirl
          const pdx = x - ptr.x;
          const pdy = y - ptr.y;
          const pd = Math.hypot(pdx, pdy);
          const pf = ptr.a > 0.01 && pd < REACH ? (1 - pd / REACH) ** 2 * ptr.a : 0;
          if (pf > 0) {
            const swirl = Math.atan2(pdy, pdx) + Math.PI / 2;
            const diff = Math.atan2(Math.sin(swirl - ang), Math.cos(swirl - ang));
            ang += diff * Math.min(1, pf * 1.6);
            len += pf * 7;
            // violet at the eye of the swirl, mint at its edge
            tone = Math.max(tone, pf * 0.9);
            energy = pf;
          }

          // shockwaves from clicks
          for (const wv of waves) {
            const age = Math.max(0, t - wv.t0);
            const r = age * WAVE_SPEED;
            const dx = x - wv.x;
            const dy = y - wv.y;
            const d = Math.hypot(dx, dy) || 1;
            const band = 1 - Math.abs(d - r) / WAVE_BAND;
            if (band <= 0) continue;
            const f = band * band * (1 - age / WAVE_LIFE) ** 1.4;
            const out = Math.atan2(dy, dx);
            const diff = Math.atan2(Math.sin(out - ang), Math.cos(out - ang));
            ang += diff * Math.min(1, f * 1.8);
            len += f * 11;
            x += (dx / d) * f * 12;
            y += (dy / d) * f * 12;
            // the front starts violet and cools to mint as it spreads
            tone = Math.max(tone, f * (1 - age / WAVE_LIFE));
            energy = Math.max(energy, f);
          }

          const cx = Math.cos(ang) * len;
          const cy = Math.sin(ang) * len;
          const ti = Math.round(tone * (TONES - 1));

          if (energy > 0.04) {
            lit.push({ x1: x - cx, y1: y - cy, x2: x + cx, y2: y + cy, a: Math.min(1, alpha + energy * 0.85), tone: ti, lw: 1.3 + energy * 0.9 });
          } else {
            const li = Math.min(LEVELS - 1, Math.round(((alpha - base) / span) * (LEVELS - 1)));
            const k = ti * LEVELS + li;
            const p = (buckets[k] ??= new Path2D());
            p.moveTo(x - cx, y - cy);
            p.lineTo(x + cx, y + cy);
          }
        }
      }

      ctx.lineWidth = 1.15;
      for (let k = 0; k < buckets.length; k++) {
        const p = buckets[k];
        if (!p) continue;
        const ti = Math.floor(k / LEVELS);
        const li = k % LEVELS;
        ctx.strokeStyle = `rgba(${tones[ti]},${base + (span * li) / (LEVELS - 1)})`;
        ctx.stroke(p);
      }

      for (const s of lit) {
        ctx.strokeStyle = `rgba(${tones[s.tone]},${s.a})`;
        ctx.lineWidth = s.lw;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.stroke();
      }

      // the wave front itself: a thin ring and a quick flash where the click landed
      for (const wv of waves) {
        const age = Math.max(0, t - wv.t0);
        const p = age / WAVE_LIFE;
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(${tones[TONES - 1]},${0.35 * (1 - p) ** 2})`;
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, age * WAVE_SPEED, 0, Math.PI * 2);
        ctx.stroke();
        if (age < 0.35) {
          const k = 1 - age / 0.35;
          const g = ctx.createRadialGradient(wv.x, wv.y, 0, wv.x, wv.y, 70);
          g.addColorStop(0, `rgba(${tones[TONES - 1]},${0.45 * k})`);
          g.addColorStop(1, `rgba(${tones[TONES - 1]},0)`);
          ctx.fillStyle = g;
          ctx.fillRect(wv.x - 70, wv.y - 70, 140, 140);
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (reduce) return draw(0);
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      return { x, y, inside: x >= 0 && y >= 0 && x <= r.width && y <= r.height };
    };

    // the canvas ignores pointer events so the CTA stays clickable; track on the window
    const onMove = (e: PointerEvent) => {
      const { x, y, inside } = local(e);
      if (inside && ptr.ta === 0) {
        // enter: start the swirl where the pointer is instead of sliding in from afar
        ptr.x = x;
        ptr.y = y;
      }
      ptr.tx = x;
      ptr.ty = y;
      ptr.ta = inside ? 1 : 0;
    };
    const onDown = (e: PointerEvent) => {
      const { x, y, inside } = local(e);
      if (!inside) return;
      waves.push({ x, y, t0: performance.now() / 1000 });
      if (waves.length > 5) waves.shift();
    };

    readColours();
    resize();
    draw(0);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce || !raf) draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    // theme toggles swap the html class; re-read the colours when that happens
    const mo = new MutationObserver(() => {
      readColours();
      if (reduce || !raf) draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (!reduce) {
      if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};

export default FlowField;
