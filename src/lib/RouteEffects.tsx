import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollTrigger, useSmoothScroll } from "./smooth";

/*
 * Keeps scroll-driven animation correct across client-side navigation.
 * - The browser must not restore an old scroll position over a freshly mounted page.
 * - Every route starts at the top (or its #hash) before the page builds its triggers.
 * - Trigger positions are re-measured whenever the page height actually changes,
 *   e.g. when lazy images load or pinned sections add spacing.
 */
export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { lenis } = useSmoothScroll();

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  // Runs before the new page's own layout effects, so its triggers measure from the top
  useLayoutEffect(() => {
    if (!hash) {
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
    const timers = [80, 400, 1200].map((ms) => window.setTimeout(() => ScrollTrigger.refresh(), ms));
    return () => timers.forEach(clearTimeout);
  }, [pathname, hash, lenis]);

  // Re-measure when the document height settles at a new value
  useEffect(() => {
    let last = document.documentElement.scrollHeight;
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const h = document.documentElement.scrollHeight;
        if (Math.abs(h - last) < 4) return;
        last = h;
        lenis?.resize();
        ScrollTrigger.refresh();
        last = document.documentElement.scrollHeight;
      }, 220);
    });
    ro.observe(document.body);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, [lenis]);

  return null;
}
