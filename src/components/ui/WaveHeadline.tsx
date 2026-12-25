import React, { useEffect, useRef } from "react";

/*
 * Headline whose letters react to the pointer: characters near the cursor lift and take on
 * the accent colour, falling off with distance, so moving across the line sends a wave
 * through it. Pointer devices only; touch and reduced-motion users get the static text.
 */
const RADIUS = 2.4; // in em: how far the wave reaches

const WaveHeadline: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>(".wh-c"));
    let centres: { x: number; y: number }[] = [];
    let em = 16;
    let raf = 0;
    let px = 0;
    let py = 0;

    const measure = () => {
      em = parseFloat(getComputedStyle(el).fontSize) || 16;
      centres = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };
    const paint = () => {
      raf = 0;
      const reach = RADIUS * em;
      chars.forEach((c, i) => {
        const d = Math.hypot(px - centres[i].x, (py - centres[i].y) * 2.4);
        const p = Math.max(0, 1 - d / reach);
        c.style.setProperty("--p", (p * p * (3 - 2 * p)).toFixed(3));
      });
    };
    // the hero text ignores pointer events so the ink underneath keeps stirring, so the
    // pointer is tracked on the window and tested against the headline's box instead
    let live = false;
    let box = el.getBoundingClientRect();
    const remeasure = () => {
      box = el.getBoundingClientRect();
      if (live) measure();
    };
    const leave = () => {
      live = false;
      cancelAnimationFrame(raf);
      raf = 0;
      el.classList.remove("is-live");
      chars.forEach((c) => c.style.setProperty("--p", "0"));
    };
    const onMove = (e: PointerEvent) => {
      const pad = em * 0.4;
      const inside =
        e.clientX > box.left - pad && e.clientX < box.right + pad && e.clientY > box.top - pad && e.clientY < box.bottom + pad;
      if (!inside) {
        if (live) leave();
        return;
      }
      px = e.clientX;
      py = e.clientY;
      if (!live) {
        live = true;
        measure();
        el.classList.add("is-live");
      }
      if (!raf) raf = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("resize", remeasure);
    window.addEventListener("scroll", remeasure, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("scroll", remeasure);
    };
  }, [text]);

  // scripts without spaces (Japanese) wrap per character
  const spaced = text.includes(" ");
  const words = spaced ? text.split(" ") : Array.from(text);
  return (
    <h1 ref={ref} className={`wave-h ${className ?? ""}`} aria-label={text}>
      {words.map((w, wi) => (
        <React.Fragment key={wi}>
          <span className="wh-w" aria-hidden="true">
            {Array.from(w).map((ch, ci) => (
              <span className="wh-c" key={ci}>
                {ch}
              </span>
            ))}
          </span>
          {spaced && wi < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </h1>
  );
};

export default WaveHeadline;
