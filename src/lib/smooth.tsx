import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SmoothContextType = {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; immediate?: boolean }) => void;
};

const SmoothContext = createContext<SmoothContextType>({
  lenis: null,
  scrollTo: () => {},
});

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenisRef.current = instance;
    setLenis(instance);

    instance.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo: SmoothContextType["scrollTo"] = (target, opts = {}) => {
    const el =
      typeof target === "string" ? (document.querySelector(target) as HTMLElement | null) : target;
    if (el === null) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement | number, {
        offset: opts.offset ?? 0,
        immediate: opts.immediate,
        duration: 1.6,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
    } else if (typeof el === "number") {
      window.scrollTo({ top: el, behavior: opts.immediate ? "auto" : "smooth" });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0);
      window.scrollTo({ top, behavior: opts.immediate ? "auto" : "smooth" });
    }
  };

  return (
    <SmoothContext.Provider value={{ lenis, scrollTo }}>{children}</SmoothContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothContext);
}

export { gsap, ScrollTrigger };
