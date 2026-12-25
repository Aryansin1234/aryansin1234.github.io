import React, { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/smooth";

/*
 * Precision crosshair, like an inspector tool.
 * - a thin crosshair with faint full-viewport guides and a live x/y readout
 * - on links, buttons and labelled items, corner brackets snap around the element
 *   and a tag names it (the data-cursor label, or the element's own text)
 * - text fields get an I-beam; clicks pulse the brackets
 * - [data-magnetic] elements lean toward the pointer
 */

type Tone = "on-dark" | "on-light";

const luminance = (c: string) => {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (a < 0.5) return null;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

function toneAt(el: Element | null): Tone {
  let node = el;
  while (node && node !== document.documentElement) {
    if (node.matches("img, video, canvas")) break;
    const l = luminance(getComputedStyle(node).backgroundColor);
    if (l !== null) return l > 0.6 ? "on-light" : "on-dark";
    node = node.parentElement;
  }
  return document.documentElement.classList.contains("light") ? "on-light" : "on-dark";
}

/* A short, human name for what's under the pointer */
function nameFor(el: HTMLElement) {
  const explicit = el.dataset.cursor;
  if (explicit) return explicit;
  const aria = el.getAttribute("aria-label");
  const text = (el.textContent || "").replace(/\s+/g, " ").trim();
  const label = (text || aria || "").slice(0, 28);
  const kind = el.tagName === "A" ? ((el as HTMLAnchorElement).target === "_blank" ? "link ↗" : "link") : "button";
  return label ? `${kind} · ${label}` : kind;
}

const pad = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, "0");

const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const crossRef = useRef<HTMLDivElement>(null);
  const hRef = useRef<HTMLElement>(null);
  const vRef = useRef<HTMLElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current!;
    const cross = crossRef.current!;
    const h = hRef.current!;
    const v = vRef.current!;
    const read = readRef.current!;
    const box = boxRef.current!;
    const tag = tagRef.current!;
    document.documentElement.classList.add("has-custom-cursor");

    const p = { x: -100, y: -100 };
    const c = { x: -100, y: -100 };
    const b = { x: 0, y: 0, w: 0, h: 0, o: 0 };
    let target: HTMLElement | null = null;
    let magnetic: HTMLElement | null = null;
    let tone: Tone = "on-dark";
    let idle = 0;
    let toneTimer = 0;
    let raf = 0;
    root.classList.add(tone);

    const setTone = (t: Tone) => {
      if (t === tone) return;
      root.classList.replace(tone, t);
      tone = t;
    };

    const onMove = (e: PointerEvent) => {
      if (p.x < -50) {
        c.x = e.clientX;
        c.y = e.clientY;
      }
      p.x = e.clientX;
      p.y = e.clientY;
      idle = performance.now();
      root.classList.remove("is-hidden", "is-idle");
      if (magnetic) {
        const r = magnetic.getBoundingClientRect();
        const k = Number(magnetic.dataset.magnetic) || 0.3;
        gsap.to(magnetic, {
          x: (p.x - (r.left + r.width / 2)) * k,
          y: (p.y - (r.top + r.height / 2)) * k,
          duration: 0.6,
          ease: "power3.out",
        });
      }
      window.clearTimeout(toneTimer);
      toneTimer = window.setTimeout(() => setTone(toneAt(document.elementFromPoint(p.x, p.y))), 40);
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      const text = el.closest("input:not([type=checkbox]):not([type=radio]), textarea, [contenteditable='true']");
      const hit = text ? null : el.closest<HTMLElement>("[data-cursor], a, button, [role='button'], label, summary");
      const mag = el.closest<HTMLElement>("[data-magnetic]");

      if (mag !== magnetic) {
        if (magnetic) gsap.to(magnetic, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        magnetic = mag;
      }
      root.classList.toggle("is-text", !!text);

      if (hit !== target) {
        target = hit;
        if (target) {
          tag.textContent = nameFor(target);
          // brackets grow out from the pointer
          if (b.o < 0.05) {
            b.x = p.x;
            b.y = p.y;
            b.w = 0;
            b.h = 0;
          }
        }
        root.classList.toggle("is-snap", !!target);
      }
    };

    const onDown = () => root.classList.add("is-down");
    const onUp = () => root.classList.remove("is-down");
    const onLeave = () => root.classList.add("is-hidden");

    const tick = () => {
      raf = requestAnimationFrame(tick);
      c.x += (p.x - c.x) * 0.5;
      c.y += (p.y - c.y) * 0.5;
      cross.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
      h.style.transform = `translate3d(0, ${c.y}px, 0)`;
      v.style.transform = `translate3d(${c.x}px, 0, 0)`;
      read.style.transform = `translate3d(${c.x + 24}px, ${c.y + 20}px, 0)`;
      read.textContent = `x ${pad(p.x)}  y ${pad(p.y)}`;

      if (target && document.body.contains(target)) {
        const r = target.getBoundingClientRect();
        const gap = 6;
        b.x += (r.left - gap - b.x) * 0.28;
        b.y += (r.top - gap - b.y) * 0.28;
        b.w += (r.width + gap * 2 - b.w) * 0.28;
        b.h += (r.height + gap * 2 - b.h) * 0.28;
        b.o += (1 - b.o) * 0.25;
      } else {
        if (target) {
          target = null;
          root.classList.remove("is-snap");
        }
        b.x += (p.x - b.x) * 0.3;
        b.y += (p.y - b.y) * 0.3;
        b.w += (0 - b.w) * 0.3;
        b.h += (0 - b.h) * 0.3;
        b.o += (0 - b.o) * 0.3;
      }
      box.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
      box.style.width = `${b.w}px`;
      box.style.height = `${b.h}px`;
      box.style.opacity = String(b.o);
      // near the top edge the tag hangs below the brackets instead
      box.classList.toggle("tag-below", b.y < 34);

      if (performance.now() - idle > 1400) root.classList.add("is-idle");
    };
    tick();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(toneTimer);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="xh is-hidden" aria-hidden="true">
      <i ref={hRef} className="xh-guide xh-guide--h" />
      <i ref={vRef} className="xh-guide xh-guide--v" />
      <div ref={crossRef} className="xh-cross">
        <i className="xh-arm xh-arm--n" />
        <i className="xh-arm xh-arm--s" />
        <i className="xh-arm xh-arm--e" />
        <i className="xh-arm xh-arm--w" />
        <i className="xh-dot" />
        <i className="xh-beam" />
      </div>
      <span ref={readRef} className="xh-read" />
      <div ref={boxRef} className="xh-box">
        <i className="xh-c xh-c--tl" />
        <i className="xh-c xh-c--tr" />
        <i className="xh-c xh-c--bl" />
        <i className="xh-c xh-c--br" />
        <span ref={tagRef} className="xh-tag" />
      </div>
    </div>
  );
};

export default CustomCursor;
