import { useEffect, useRef, useState } from "react";

/**
 * Blends real page-readiness signals (fonts + window load) with a minimum
 * display duration so the preloader never flashes on fast/cached loads
 * but also never lies about being "done" before assets actually are.
 */
export default function usePreloadProgress(minDurationMs = 1800) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const readyRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let simulated = 0;
    const start = performance.now();

    const markReady = () => {
      readyRef.current = true;
    };
    document.fonts?.ready?.catch(() => {});
    if (document.readyState === "complete") {
      markReady();
    } else {
      window.addEventListener("load", markReady, { once: true });
    }

    const tick = (now: number) => {
      // rAF timestamps can trail the performance.now() taken at mount
      const elapsed = Math.max(0, now - start);
      const cap = readyRef.current ? 100 : 92;
      const target = Math.min(cap, (elapsed / minDurationMs) * 100);
      simulated += (target - simulated) * 0.15;

      if (readyRef.current && elapsed >= minDurationMs && simulated > 99) {
        setProgress(100);
        setDone(true);
        return;
      }
      setProgress(Math.min(99.5, simulated));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", markReady);
    };
  }, [minDurationMs]);

  return { progress: Math.round(progress), done };
}
