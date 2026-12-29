import React, { useEffect, useRef, useState } from "react";
import { Visi } from "visi-react";
import usePreloadProgress from "./usePreloadProgress";
import { gsap, prefersReducedMotion, useSmoothScroll } from "../../lib/smooth";
import { markIntroDone } from "../../lib/intro";
import { blobPath, farCorner, holePath, risePath, surfaceAt } from "../../lib/liquid";
import { getVisi } from "../../lib/visi";

const STATUS = [
  "Waking the agent",
  "Mixing the ink",
  "Attaching kube context",
  "Routing the oracle",
  "Health checks passing",
  "Ready to help",
];

type Step = { at: number; run: (v: ReturnType<typeof getVisi>) => void };

/*
 * Mood journey while loading. Visi's colours follow his feeling, so each step is
 * also a slow colour blend: sleepy grey → curious cyan → calm mint (unfolds) → warm violet.
 */
const STEPS: Step[] = [
  { at: 16, run: (v) => v.feel("curious", { over: 1.8 }) },
  {
    at: 40,
    run: (v) => {
      v.form("figure");
      v.feel("calm", { over: 1.6 });
    },
  },
  { at: 70, run: (v) => v.feel("warm", { over: 1.8 }) },
];

/** Where the bottom of the figure sits in its canvas, as a share of the canvas height. The ball floats higher. */
const FIGURE_BASE = 0.84;
const BALL_BASE = 0.6;
/** How far Visi sinks below the surface, as a share of the stage height. */
const DIP = 0.05;

/*
 * Ink fills the screen as assets load, and Visi floats on it: a sleepy ball that bobs
 * and tilts with the waves, drifts through a few moods and unfolds into his full body.
 * At 100% he wakes with a nod and the ink floods round him, then a liquid hole opens
 * from the centre into the hero's fluid while he glides into the chat launcher.
 */
const TRAIL = 22;

/**
 * Visi curls into his ball and flies into the chat launcher as a glowing orb with a
 * comet trail. The launcher catches him with a springy bounce and a ripple, then he
 * unfolds inside it (the launcher renders the same store, so it shows his real state).
 * `reveal` brings the launcher in just before he arrives.
 */
function flyToLauncher(stage: HTMLElement, host: HTMLElement, visi: ReturnType<typeof getVisi>, reveal: () => void) {
  const launcher = document.querySelector<HTMLElement>(".chat-launcher");
  const face = document.querySelector<HTMLElement>(".chat-launcher-face")?.getBoundingClientRect();
  if (!launcher || !face || face.width === 0) {
    reveal();
    gsap.to(stage, { opacity: 0, scale: 0.8, duration: 0.8, ease: "power2.in" });
    return;
  }

  const from = stage.getBoundingClientRect();
  // the ball gathers round his head, a little above the stage's middle
  const start = { x: from.left + from.width / 2, y: from.top + from.height * 0.4 };
  const end = { x: face.left + face.width / 2, y: face.top + face.height / 2 };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  // S-curve: lift up and slightly away first, then swoop down into the corner
  const c1 = { x: start.x - vw * 0.06, y: start.y - vh * 0.32 };
  const c2 = { x: end.x - vw * 0.22, y: end.y - vh * 0.42 };
  const at = (t: number) => {
    const u = 1 - t;
    return {
      x: u * u * u * start.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * end.x,
      y: u * u * u * start.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * end.y,
    };
  };
  // the orb ends a touch smaller than the launcher's face, so the catch reads as a landing
  const endScale = (face.width * 1.1) / (from.width * 0.3);
  gsap.set(stage, { transformOrigin: "50% 40%" });

  // comet trail: soft dots that replay the orb's recent positions
  const dots = Array.from({ length: TRAIL }, (_, i) => {
    const d = document.createElement("span");
    d.className = "pl-trail";
    const mint = Math.round((1 - i / (TRAIL - 1)) * 100);
    d.style.background = `radial-gradient(closest-side, color-mix(in srgb, var(--accent) ${mint}%, var(--accent-2)), transparent)`;
    host.appendChild(d);
    return d;
  });
  const history: { x: number; y: number; s: number }[] = [];

  const p = { t: 0 };
  const tl = gsap.timeline();
  // a squash before take-off (he is already curled into the ball by now)
  tl.to(stage, { scaleX: 1.12, scaleY: 0.86, duration: 0.25, ease: "power2.out" }, 0)
    .to(stage, { scaleX: 1, scaleY: 1, duration: 0.35, ease: "back.out(2.4)" }, 0.25)
    .to(
      p,
      {
        t: 1,
        duration: 1.9,
        ease: "sine.inOut",
        onUpdate: () => {
          const pt = at(p.t);
          const sc = 1 + (endScale - 1) * gsap.parseEase("power1.inOut")(p.t);
          gsap.set(stage, { x: pt.x - start.x, y: pt.y - start.y, scale: sc, rotation: p.t * 300 });
          history.unshift({ x: pt.x, y: pt.y, s: sc });
          if (history.length > TRAIL) history.pop();
          const fade = 1 - gsap.utils.clamp(0, 1, (p.t - 0.82) / 0.18);
          dots.forEach((d, i) => {
            const h = history[Math.min(history.length - 1, i)];
            const k = 1 - i / TRAIL;
            d.style.transform = `translate3d(${h.x}px, ${h.y}px, 0) translate(-50%, -50%) scale(${(0.35 + 0.65 * k) * Math.min(1.4, h.s)})`;
            d.style.opacity = String(k * k * 0.9 * fade);
          });
        },
      },
      0.35,
    )
    .add(reveal, 1.75)
    // the catch: orb fades into the launcher's face, the launcher springs and a ripple rings out
    .to(stage, { opacity: 0, duration: 0.3, ease: "power1.in" }, 2.05)
    .add(() => {
      const ring = document.createElement("span");
      ring.className = "pl-ripple";
      ring.style.left = `${end.x}px`;
      ring.style.top = `${end.y}px`;
      document.body.appendChild(ring);
      gsap.fromTo(ring, { scale: 0.4, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.9, ease: "power2.out", onComplete: () => ring.remove() });
      gsap.fromTo(launcher, { scale: 0.86 }, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.45)", clearProps: "scale" });
      dots.forEach((d) => d.remove());
    }, 2.25)
    // he unfolds inside the launcher and nods hello
    .add(() => {
      visi.form("figure");
      visi.feel("delighted", { over: 0.5, hold: 2.5 });
    }, 2.35)
    .add(() => visi.accent("soft-nod"), 3.2);
  return tl;
}

const Preloader: React.FC = () => {
  const reduced = prefersReducedMotion();
  const { progress, done } = usePreloadProgress(reduced ? 400 : 3400);
  const { lenis } = useSmoothScroll();
  // set the sleepy ball before the canvas draws its first frame
  const [visi] = useState(() => {
    const v = getVisi();
    v.form("ball");
    v.feel("docile", { over: 0.2 });
    return v;
  });
  const [gone, setGone] = useState(false);
  const [draining, setDraining] = useState(false);
  const [awake, setAwake] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<SVGPathElement>(null);
  const frontRef = useRef<SVGPathElement>(null);
  const clipRef = useRef<SVGPathElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const backSvgRef = useRef<SVGSVGElement>(null);
  const frontSvgRef = useRef<SVGSVGElement>(null);
  const inkUiRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const step = useRef(0);
  const state = useRef({
    level: 1,
    t: 0,
    mode: "rise" as "rise" | "drain",
    hole: 0,
    flood: 0,
    awake: false,
    base: BALL_BASE,
    fy: NaN,
    rot: 0,
  });

  progressRef.current = progress;
  const status = STATUS[Math.min(STATUS.length - 1, Math.floor((progress / 100) * STATUS.length))];

  useEffect(() => {
    if (gone) {
      lenis?.start();
      return;
    }
    document.documentElement.classList.add("is-loading");
    lenis?.stop();
  }, [gone, lenis]);

  /* the library always animates into the ball, so stay hidden until he has curled up */
  useEffect(() => {
    const tw = gsap.to(stageRef.current, { opacity: 1, duration: reduced ? 0.2 : 0.9, delay: reduced ? 0 : 0.75, ease: "power2.out" });
    return () => {
      tw.kill();
    };
  }, [reduced]);

  useEffect(() => {
    while (step.current < STEPS.length && progress >= STEPS[step.current].at) {
      STEPS[step.current].run(visi);
      step.current += 1;
    }
  }, [progress, visi]);

  /* Liquid + float loop */
  useEffect(() => {
    let raf = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let stageH = floatRef.current?.offsetHeight ?? 300;
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      stageH = floatRef.current?.offsetHeight ?? stageH;
      backSvgRef.current?.setAttribute("viewBox", `0 0 ${w} ${h}`);
      frontSvgRef.current?.setAttribute("viewBox", `0 0 ${w} ${h}`);
    };
    onResize();
    window.addEventListener("resize", onResize);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const s = state.current;
      const amp = Math.min(46, h * 0.05);
      s.t += reduced ? 0 : 0.035;
      if (s.mode === "rise") {
        // the ink fills in step with the progress, so 100% is a full screen
        const fill = Math.max(progressRef.current / 100, s.flood);
        s.level += (1 - fill - s.level) * 0.08;
        const lv = s.level * (h + amp * 2) - amp;
        const front = risePath(w, h, lv, s.t, amp);
        frontRef.current?.setAttribute("d", front);
        clipRef.current?.setAttribute("d", front);
        // the dark-on-ink copy of the UI is clipped to the same liquid surface
        if (inkUiRef.current) inkUiRef.current.style.clipPath = `path('${front}')`;
        backRef.current?.setAttribute("d", risePath(w, h, lv - amp * 0.6, s.t * 0.8 + 1.3, amp * 1.15));

        // Visi rides the surface up to the middle of the screen, bobbing and leaning with it.
        // From there he stays put and steps in front of the ink as it keeps rising round him.
        const float = floatRef.current;
        if (float) {
          s.base += ((visi.state.form === "ball" ? BALL_BASE : FIGURE_BASE) - s.base) * 0.04;
          const rest = h / 2 + stageH * (s.base - 0.5);
          const sy = surfaceAt(0.5, lv, s.t, amp);
          const riding = !s.awake && sy + stageH * DIP > rest;
          if (riding) {
            const slope = (surfaceAt(0.52, lv, s.t, amp) - surfaceAt(0.48, lv, s.t, amp)) / (0.04 * w);
            const target = sy + stageH * DIP;
            s.fy = Number.isNaN(s.fy) ? target : s.fy + (target - s.fy) * 0.18;
            s.rot += ((Math.atan(slope) * 180) / Math.PI * 0.9 - s.rot) * 0.12;
          } else {
            if (Number.isNaN(s.fy)) s.fy = rest;
            else if (!s.awake) s.fy += (rest - s.fy) * 0.08;
            s.rot *= 0.92;
          }
          float.classList.toggle("is-above", !riding);
          float.style.transform = `translate3d(-50%, ${(s.fy - stageH * s.base).toFixed(1)}px, 0) rotate(${s.rot.toFixed(2)}deg)`;
        }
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
  }, [reduced, visi]);

  /* Wake, flood round him, drain from the centre, then glide into the chat launcher */
  useEffect(() => {
    if (!done) return;
    const s = state.current;
    const root = document.documentElement;
    step.current = STEPS.length;
    s.awake = true;
    setAwake(true);
    visi.form("figure");
    visi.listen();
    visi.feel("delighted", { over: 1, hold: 5 });
    const nod = window.setTimeout(() => visi.accent("soft-nod"), reduced ? 0 : 700);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const R = farCorner(w / 2, h / 2, w, h) + Math.min(46, h * 0.05) * 4;
    const finish = () => {
      root.classList.remove("is-loading");
      setGone(true);
    };
    const drain = () => {
      s.mode = "drain";
      s.hole = 0;
      setDraining(true);
      window.setTimeout(markIntroDone, 0);
    };

    if (reduced) {
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(s, { flood: 1.12, duration: 0.2 }, 0)
        .add(drain, 0.25)
        .to(s, { hole: R, duration: 0.3 }, 0.3)
        .to(stageRef.current, { opacity: 0, duration: 0.3 }, 0.3);
      return () => {
        window.clearTimeout(nod);
        tl.kill();
      };
    }

    const stage = stageRef.current!;
    const tl = gsap.timeline({ onComplete: finish });
    // a little hop of joy as the ink surges up round him
    tl.to(stage, { y: -26, duration: 0.55, ease: "power2.out" }, 0.1)
      .to(stage, { y: 0, duration: 0.7, ease: "power2.inOut" }, 0.65)
      .to(".pl-ui", { opacity: 0, y: -12, duration: 0.5, ease: "power2.in" }, 0.3)
      .to(s, { flood: 1.12, duration: 0.8, ease: "power2.inOut" }, 0.3)
      // curl into the ball on the flood, so he is an orb by the time the hole opens and he takes off
      .add(() => visi.form("ball"), 0.75)
      .add(drain, 1.4)
      .to(s, { hole: R, duration: 1.9, ease: "power3.inOut" }, 1.45)
      .to(".pl-edge", { opacity: 0, duration: 0.5 }, 2.9);

    // fly into the chat launcher while the hole is still opening
    tl.add(() => {
      flyToLauncher(stage, rootRef.current!, visi, () => root.classList.remove("is-loading"));
    }, 1.6);
    tl.to({}, { duration: 0.01 }, 4.2);

    return () => {
      window.clearTimeout(nod);
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (gone) return null;

  const pct = String(Math.min(100, progress)).padStart(3, "0");

  const ui = (
    <>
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
    </>
  );

  return (
    <div ref={rootRef} className={`preloader ${draining ? "is-draining" : ""} ${awake ? "is-awake" : ""}`} aria-hidden="true">
      <div className="pl-ui">{ui}</div>

      <svg ref={backSvgRef} className="pl-svg" preserveAspectRatio="none">
        <g className="pl-ui-svg">
          <text className="pl-num" x="50%" y="76%" textAnchor="middle" dominantBaseline="central">
            {pct}
          </text>
        </g>
        <path ref={backRef} className="pl-liquid-back" fillRule="evenodd" />
      </svg>

      <div ref={floatRef} className="pl-float">
        <div ref={stageRef} className="pl-stage">
          <Visi visi={visi} label="Aryan's assistant waking up" />
        </div>
      </div>

      <svg ref={frontSvgRef} className="pl-svg pl-svg--front" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pl-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--accent-deep)" }} />
          </linearGradient>
          <clipPath id="pl-clip">
            <path ref={clipRef} />
          </clipPath>
        </defs>
        <path ref={frontRef} className="pl-liquid" fill="url(#pl-gold)" fillRule="evenodd" />
        <g clipPath="url(#pl-clip)" className="pl-ui-svg">
          <text className="pl-num pl-num--ink" x="50%" y="76%" textAnchor="middle" dominantBaseline="central">
            {pct}
          </text>
        </g>
        <path ref={edgeRef} className="pl-edge" />
      </svg>

      <div className="pl-ui pl-ui--ink" ref={inkUiRef}>
        {ui}
      </div>
    </div>
  );
};

export default Preloader;
