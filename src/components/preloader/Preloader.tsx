import React, { useEffect, useRef, useState } from "react";
import usePreloadProgress from "./usePreloadProgress";
import { gsap, prefersReducedMotion, useSmoothScroll } from "../../lib/smooth";
import { markIntroDone } from "../../lib/intro";
import { blobPath, farCorner, holePath, risePath } from "../../lib/liquid";

const STATUS = [
  "Mixing the ink",
  "Spawning agents",
  "Attaching kube context",
  "Routing the oracle",
  "Health checks passing",
  "Ready to pour",
];

/*
 * The vessel fills with gold ink as assets load. At 100% it floods the screen,
 * then a liquid hole opens from the centre and drains outward — handing over to
 * the hero's fluid simulation, which blooms from the same point.
 */
const Preloader: React.FC = () => {
  const reduced = prefersReducedMotion();
  const { progress, done } = usePreloadProgress(reduced ? 400 : 2100);
  const { lenis } = useSmoothScroll();
  const [gone, setGone] = useState(false);
  const [draining, setDraining] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<SVGPathElement>(null);
  const frontRef = useRef<SVGPathElement>(null);
  const clipRef = useRef<SVGPathElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const inkUiRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const state = useRef({ level: 1, t: 0, mode: "rise" as "rise" | "drain", hole: 0, flood: 0 });

  progressRef.current = progress;
  const status = STATUS[Math.min(STATUS.length - 1, Math.floor((progress / 100) * STATUS.length))];

  useEffect(() => {
    if (gone) {
      document.documentElement.classList.remove("is-loading");
      lenis?.start();
      return;
    }
    document.documentElement.classList.add("is-loading");
    lenis?.stop();
  }, [gone, lenis]);

  /* Liquid render loop */
  useEffect(() => {
    let raf = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      svgRef.current?.setAttribute("viewBox", `0 0 ${w} ${h}`);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const s = state.current;
      const amp = Math.min(46, h * 0.05);
      s.t += reduced ? 0 : 0.035;
      if (s.mode === "rise") {
        const target = 1 - Math.max(progressRef.current / 100, s.flood);
        s.level += (target - s.level) * 0.08;
        const lv = s.level * (h + amp * 2) - amp;
        const front = risePath(w, h, lv, s.t, amp);
        frontRef.current?.setAttribute("d", front);
        clipRef.current?.setAttribute("d", front);
        // the dark-on-gold copy of the UI is clipped to the same liquid surface
        if (inkUiRef.current) inkUiRef.current.style.clipPath = `path('${front}')`;
        backRef.current?.setAttribute("d", risePath(w, h, lv - amp * 0.6, s.t * 0.8 + 1.3, amp * 1.15));
      } else {
        const cx = w / 2;
        const cy = h / 2;
        const a = amp * 1.6;
        frontRef.current?.setAttribute("d", holePath(w, h, cx, cy, s.hole, s.t, a));
        backRef.current?.setAttribute("d", holePath(w, h, cx, cy, Math.max(0, s.hole - a * 1.1), s.t * 0.85, a, 1.4));
        edgeRef.current?.setAttribute("d", blobPath(cx, cy, s.hole, s.t, a));
      }
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  /* Exit: flood, then a hole opens from the centre and drains outward */
  useEffect(() => {
    if (!done || draining) return;
    const s = state.current;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const R = farCorner(w / 2, h / 2, w, h) + Math.min(46, h * 0.05) * 4;
    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    tl.to(".pl-ui", { opacity: 0, y: -12, duration: 0.45, ease: "power2.in" }, 0.2)
      .to(s, { flood: 1.12, duration: reduced ? 0.2 : 0.7, ease: "power3.in" }, 0)
      .add(() => {
        s.mode = "drain";
        s.hole = 0;
        setDraining(true);
        window.setTimeout(markIntroDone, 0);
      }, reduced ? 0.25 : 0.8)
      .to(s, { hole: R, duration: reduced ? 0.3 : 1.35, ease: "power3.inOut" }, reduced ? 0.3 : 0.85)
      .to(".pl-edge", { opacity: 0, duration: 0.35 }, reduced ? 0.4 : 1.85);
    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (gone) return null;

  const pct = String(Math.min(100, progress)).padStart(3, "0");

  return (
    <div ref={rootRef} className={`preloader ${draining ? "is-draining" : ""}`} aria-hidden="true">
      <div className="pl-ui">
        <span className="pl-corner pl-tl mono">Aryan Singh</span>
        <span className="pl-corner pl-tr mono">Portfolio ©2026</span>
        <span className="pl-corner pl-bl mono">Forward Deployed · Agentic AI</span>
        <span className="pl-corner pl-br mono">Bengaluru, IN</span>
        <p className="pl-status mono">
          <span className="pl-dot" />
          <span key={status} className="pl-status-text">
            {status}
          </span>
        </p>
      </div>
      <svg ref={svgRef} className="pl-svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pl-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--accent-deep)" }} />
          </linearGradient>
          <clipPath id="pl-clip">
            <path ref={clipRef} />
          </clipPath>
        </defs>

        <g className="pl-ui-svg">
          <text className="pl-num" x="50%" y="50%" textAnchor="middle" dominantBaseline="central">
            {pct}
          </text>
        </g>
        <path ref={backRef} className="pl-liquid-back" fillRule="evenodd" />
        <path ref={frontRef} className="pl-liquid" fill="url(#pl-gold)" fillRule="evenodd" />
        <g clipPath="url(#pl-clip)" className="pl-ui-svg">
          <text className="pl-num pl-num--ink" x="50%" y="50%" textAnchor="middle" dominantBaseline="central">
            {pct}
          </text>
        </g>
        <path ref={edgeRef} className="pl-edge" />
      </svg>

      <div className="pl-ui pl-ui--ink" ref={inkUiRef}>
        <span className="pl-corner pl-tl mono">Aryan Singh</span>
        <span className="pl-corner pl-tr mono">Portfolio ©2026</span>
        <span className="pl-corner pl-bl mono">Forward Deployed · Agentic AI</span>
        <span className="pl-corner pl-br mono">Bengaluru, IN</span>
        <p className="pl-status mono">
          <span className="pl-dot" />
          <span key={status} className="pl-status-text">
            {status}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Preloader;
