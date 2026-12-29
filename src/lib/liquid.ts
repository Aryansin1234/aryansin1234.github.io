import { gsap } from "./smooth";

/*
 * Liquid edges for full-screen transitions. Each helper returns SVG path data whose
 * edge is a sum of travelling sine waves, so a flat shape reads as poured liquid.
 */

const STEPS = 48;

/** Height of a rising surface at `k` (0–1 across the screen); `level` is its resting height in px from the top. */
export function surfaceAt(k: number, level: number, t: number, amp: number) {
  return (
    level +
    amp *
      (Math.sin(k * Math.PI * 2 * 1.1 + t) * 0.6 +
        Math.sin(k * Math.PI * 2 * 2.6 - t * 1.6) * 0.28 +
        Math.sin(k * Math.PI * 2 * 4.9 + t * 2.4) * 0.12)
  );
}

/** Liquid filling a vessel from the bottom; `level` is the surface height in px from the top. */
export function risePath(w: number, h: number, level: number, t: number, amp: number) {
  let d = `M0 ${h} `;
  for (let i = 0; i <= STEPS; i++) {
    const x = (i / STEPS) * w;
    const y = surfaceAt(x / w, level, t, amp);
    d += `L${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d + `L${w} ${h} Z`;
}

/** Wobbly closed blob of radius `r` around (cx, cy). */
export function blobPath(cx: number, cy: number, r: number, t: number, amp: number, seed = 0) {
  const STEPS_R = 96;
  const a0 = Math.min(1, r / (amp * 4));
  let d = "";
  for (let i = 0; i <= STEPS_R; i++) {
    const a = (i / STEPS_R) * Math.PI * 2;
    const rr =
      Math.max(0, r) +
      amp *
        a0 *
        (Math.sin(a * 3 + t + seed) * 0.5 + Math.sin(a * 5 - t * 1.3 + seed * 2) * 0.3 + Math.sin(a * 9 + t * 2.1 + seed * 3) * 0.2);
    d += `${i === 0 ? "M" : "L"}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + "Z";
}

/** Full-screen sheet with a wobbly hole of radius `r` (use with fill-rule evenodd). */
export function holePath(w: number, h: number, cx: number, cy: number, r: number, t: number, amp: number, seed = 0) {
  return `M-20 -20 H${w + 20} V${h + 20} H-20 Z ` + blobPath(cx, cy, r, t, amp, seed);
}

/** Distance from a point to the farthest viewport corner. */
export const farCorner = (x: number, y: number, w: number, h: number) =>
  Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y));

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Pours a blob of `fill` out of `origin` until it floods the screen, runs `onCovered`
 * while everything is hidden, then opens a liquid hole from the same point to reveal it.
 */
export function liquidWipe({
  fill,
  edge,
  origin,
  onCovered,
  duration = 1.5,
}: {
  fill: string;
  edge: string;
  origin?: { x: number; y: number };
  onCovered: () => void;
  duration?: number;
}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onCovered();
    return;
  }
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cx = origin?.x ?? w - 60;
  const cy = origin?.y ?? 40;
  const amp = Math.min(70, Math.max(w, h) * 0.05);
  const R = farCorner(cx, cy, w, h) + amp * 2;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "liquid-wipe");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("preserveAspectRatio", "none");
  const trail = document.createElementNS(SVG_NS, "path");
  trail.setAttribute("fill", edge);
  trail.setAttribute("fill-rule", "evenodd");
  trail.style.opacity = "0.35";
  const sheet = document.createElementNS(SVG_NS, "path");
  sheet.setAttribute("fill", fill);
  sheet.setAttribute("fill-rule", "evenodd");
  const stroke = document.createElementNS(SVG_NS, "path");
  stroke.setAttribute("fill", "none");
  stroke.setAttribute("stroke", edge);
  stroke.setAttribute("stroke-width", "2");
  stroke.setAttribute("class", "liquid-wipe-edge");
  svg.append(trail, sheet, stroke);
  document.body.appendChild(svg);

  const s = { r: 0, hole: 0, t: 0, phase: "cover" as "cover" | "reveal" };
  const draw = () => {
    if (s.phase === "cover") {
      // gold lip leads the pour, the new paper follows just behind it
      trail.setAttribute("d", blobPath(cx, cy, s.r + amp * 0.6, s.t, amp, 0.6));
      sheet.setAttribute("d", blobPath(cx, cy, s.r, s.t, amp));
      stroke.setAttribute("d", blobPath(cx, cy, s.r + amp * 0.6, s.t, amp, 0.6));
    } else {
      trail.setAttribute("d", holePath(w, h, cx, cy, Math.max(0, s.hole - amp * 0.8), s.t, amp, 1.4));
      sheet.setAttribute("d", holePath(w, h, cx, cy, s.hole, s.t, amp));
      stroke.setAttribute("d", blobPath(cx, cy, s.hole, s.t, amp));
    }
  };
  draw();

  const cover = duration * 0.45;
  const reveal = duration * 0.55;
  gsap
    .timeline({ onUpdate: draw, onComplete: () => svg.remove() })
    .to(s, { t: Math.PI * 4, duration: cover + reveal + 0.1, ease: "none" }, 0)
    .to(s, { r: R, duration: cover, ease: "power3.in" }, 0)
    .add(() => {
      s.phase = "reveal";
      onCovered();
    }, cover)
    .to(s, { hole: R + amp * 2, duration: reveal, ease: "power3.out" }, cover + 0.08)
    .to(stroke, { opacity: 0, duration: 0.3 }, cover + reveal - 0.25);
}
