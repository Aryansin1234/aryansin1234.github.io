import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import usePreloadProgress from "./usePreloadProgress";
import { useRegion } from "../../context/region-context";

/* ═══════════════════════════════════════════════════════════════
   REGION PALETTES
═══════════════════════════════════════════════════════════════ */
const REGION_PALETTE = {
  default: { primary: "#ff6a3d", secondary: "#9daaf2", glow: "rgba(255,106,61,0.5)"  },
  sakura:  { primary: "#ff4d8a", secondary: "#d4a0c8", glow: "rgba(255,77,138,0.5)"  },
  nordic:  { primary: "#00d4c8", secondary: "#7ee8e0", glow: "rgba(0,212,200,0.5)"   },
  alpine:  { primary: "#4a9eff", secondary: "#8fc4f5", glow: "rgba(74,158,255,0.5)"  },
};

const INTRO_WORDS = ["Imagine.", "Engineer.", "Launch.", "Elevate."];

/* Pre-calculated stable particle positions */
const PARTICLES = Array.from({ length: 32 }, (_, i) => ({
  x:     Math.sin(i * 2.39) * 42 + 50,
  y:     Math.cos(i * 1.72) * 42 + 50,
  size:  1.4 + (i % 3) * 0.8,
  delay: i * 0.028,
  ci:    i % 2,
}));

/* ═══════════════════════════════════════════════════════════════
   TIMELINE (ms)
     0    → particles + grid appear
     220  → word 0 slides in
     580  → word 1
     940  → word 2
     1300 → word 3
     1700 → hold — all 4 visible
     2600 → CURTAIN SPLIT exit begins (2 panels slide up/down)
     3100 → gone
═══════════════════════════════════════════════════════════════ */

const Preloader: React.FC = () => {
  const { region } = useRegion();
  const pal = REGION_PALETTE[region as keyof typeof REGION_PALETTE] ?? REGION_PALETTE.default;
  usePreloadProgress(2000); // keep assets loading in bg

  type Phase = "intro" | "hold" | "split" | "gone";

  const [phase, setPhase]          = useState<Phase>("intro");
  const [visibleWords, setVisible] = useState<number[]>([]);
  const [counter, setCounter]      = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const s = useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
    return t;
  }, []);

  useEffect(() => {
    s(() => setVisible([0]),              220);
    s(() => setVisible([0, 1]),           580);
    s(() => setVisible([0, 1, 2]),        940);
    s(() => setVisible([0, 1, 2, 3]),    1300);
    s(() => setPhase("hold"),            1700);
    s(() => setPhase("split"),           2600);
    s(() => setPhase("gone"),            3150);
    return () => timers.current.forEach(clearTimeout);
  }, [s]);

  /* counter ticks up to 100 over the first 2600ms */
  useEffect(() => {
    const total = 2600;
    const step  = 20;
    let elapsed = 0;
    const id = setInterval(() => {
      elapsed += step;
      setCounter(Math.min(Math.round((elapsed / total) * 100), 100));
      if (elapsed >= total) clearInterval(id);
    }, step);
    return () => clearInterval(id);
  }, []);

  if (phase === "gone") return null;

  const wordColor  = (i: number) => i % 2 === 0 ? pal.primary : pal.secondary;
  const isSplitting = phase === "split";

  return (
    <div className="fixed inset-0 z-[20000] pointer-events-none">

      {/* ══ TOP CURTAIN PANEL ══════════════════════════════════════ */}
      <motion.div
        className="absolute left-0 right-0 top-0 h-[50%] overflow-hidden flex flex-col items-center justify-end"
        style={{ background: "var(--region-bg, #0c1220)" }}
        initial={{ y: "0%" }}
        animate={isSplitting ? { y: "-102%" } : { y: "0%" }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Shared background layer (top half) */}
        <PanelBackground pal={pal} half="top" />

        {/* Words — top 2 live here */}
        <div className="relative z-10 flex flex-col items-start w-full px-[8vw] pb-2">
          {INTRO_WORDS.slice(0, 2).map((word, i) => (
            <WordLine
              key={word}
              word={word}
              index={i}
              color={wordColor(i)}
              visible={visibleWords.includes(i)}
              align="left"
            />
          ))}
        </div>

        {/* Divider edge glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{ background: `linear-gradient(90deg, transparent 0%, ${pal.primary}80 30%, ${pal.secondary}80 70%, transparent 100%)` }}
        />
      </motion.div>

      {/* ══ BOTTOM CURTAIN PANEL ══════════════════════════════════ */}
      <motion.div
        className="absolute left-0 right-0 bottom-0 h-[50%] overflow-hidden flex flex-col items-center justify-start"
        style={{ background: "var(--region-bg, #0c1220)" }}
        initial={{ y: "0%" }}
        animate={isSplitting ? { y: "102%" } : { y: "0%" }}
        transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Shared background layer (bottom half) */}
        <PanelBackground pal={pal} half="bottom" />

        {/* Words — bottom 2 live here */}
        <div className="relative z-10 flex flex-col items-end w-full px-[8vw] pt-2">
          {INTRO_WORDS.slice(2).map((word, i) => (
            <WordLine
              key={word}
              word={word}
              index={i + 2}
              color={wordColor(i + 2)}
              visible={visibleWords.includes(i + 2)}
              align="right"
            />
          ))}
        </div>

        {/* Divider edge glow */}
        <div
          className="absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: `linear-gradient(90deg, transparent 0%, ${pal.primary}80 30%, ${pal.secondary}80 70%, transparent 100%)` }}
        />
      </motion.div>

      {/* ══ CENTER SEAM — thin accent line between panels ══════════ */}
      <motion.div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ top: "50%", transform: "translateY(-50%)", height: 2 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "hold" ? 0.6 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div style={{ width: "100%", height: "100%", background: `linear-gradient(90deg, transparent, ${pal.primary}, ${pal.secondary}, transparent)` }} />
      </motion.div>

      {/* ══ PARTICLES — scattered across full screen ══════════════ */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width:      p.size,
            height:     p.size,
            left:       `${p.x}%`,
            top:        `${p.y}%`,
            background: p.ci === 0 ? pal.primary : pal.secondary,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: isSplitting ? 0 : 0.4,
            scale:   isSplitting ? 0 : 1,
          }}
          transition={{
            opacity: { delay: p.delay, duration: 0.5 },
            scale:   { delay: p.delay, duration: 0.5, ease: "backOut" },
          }}
        />
      ))}

      {/* ══ COUNTER — bottom left ══════════════════════════════════ */}
      <motion.div
        className="absolute bottom-7 left-7 z-20 flex items-end gap-2.5"
        style={{ pointerEvents: "none" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isSplitting ? 0 : 1 }}
        transition={{ duration: 0.25, delay: isSplitting ? 0 : 0.4 }}
      >
        <span
          style={{
            fontSize:   "clamp(2.6rem, 3.8vw, 3.4rem)",
            fontFamily: "poppins-black",
            fontWeight: 900,
            lineHeight: 1,
            color:      pal.primary,
            display:    "inline-block",
          }}
        >
          {counter}
        </span>
        <div className="flex flex-col pb-[4px] gap-1.5">
          <span style={{ fontFamily: "poppins-black", fontSize: "clamp(1.8rem, 2.5vw, 2.2rem)", lineHeight: 1, color: `${pal.primary}88` }}>%</span>
          <div className="w-10 h-[2px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-full rounded-full" style={{ width: `${counter}%`, background: `linear-gradient(90deg, ${pal.primary}, ${pal.secondary})`, transition: "width 0.04s linear" }} />
          </div>
        </div>
      </motion.div>

      {/* ══ STATUS + PULSE DOT — bottom right ═════════════════════ */}
      <motion.div
        className="absolute bottom-7 right-7 z-20 flex items-center gap-2"
        style={{ pointerEvents: "none" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isSplitting ? 0 : 0.65 }}
        transition={{ duration: 0.25, delay: isSplitting ? 0 : 0.5 }}
      >
        <motion.span
          key={phase}
          className="font-mono uppercase tracking-[0.2em] text-[10px]"
          style={{ color: pal.primary }}
          initial={{ opacity: 0, y: 4  }}
          animate={{ opacity: 1, y: 0  }}
          exit={{   opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
        >
          {phase === "intro" && "Initializing…"}
          {phase === "hold"  && "Ready."}
        </motion.span>
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: pal.primary }} />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: pal.primary }} />
        </span>
      </motion.div>

      {/* ══ CORNER BRACKETS ═══════════════════════════════════════ */}
      {[
        { pos: "top-5 left-5",     bt: `1.5px solid ${pal.primary}`,    bl: `1.5px solid ${pal.primary}`,    bb: "none",                              br: "none"                              },
        { pos: "top-5 right-5",    bt: `1.5px solid ${pal.primary}`,    bl: "none",                           bb: "none",                              br: `1.5px solid ${pal.primary}`        },
        { pos: "bottom-5 left-5",  bt: "none",                           bl: `1.5px solid ${pal.secondary}`,  bb: `1.5px solid ${pal.secondary}`,      br: "none"                              },
        { pos: "bottom-5 right-5", bt: "none",                           bl: "none",                           bb: `1.5px solid ${pal.secondary}`,     br: `1.5px solid ${pal.secondary}`      },
      ].map(({ pos, bt, bl, bb, br }, i) => (
        <motion.div
          key={pos}
          className={`absolute ${pos} z-20 pointer-events-none`}
          style={{ width: 20, height: 20, borderTop: bt, borderLeft: bl, borderBottom: bb, borderRight: br }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: isSplitting ? 0 : 0.45, scale: isSplitting ? 0.5 : 1 }}
          transition={{ delay: isSplitting ? 0 : 0.15 + i * 0.07, duration: 0.4 }}
        />
      ))}

    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════════════════════════ */

/** Background decoration shared by both curtain panels */
function PanelBackground({ pal, half }: { pal: typeof REGION_PALETTE["default"]; half: "top" | "bottom" }) {
  return (
    <>
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.065]"
        style={{
          backgroundImage:  `radial-gradient(circle, ${pal.primary}66 1px, transparent 1px)`,
          backgroundSize:   "44px 44px",
          maskImage:        `radial-gradient(ellipse 60% ${half === "top" ? "120%" : "120%"} at 50% ${half === "top" ? "100%" : "0%"}, black 20%, transparent 80%)`,
          WebkitMaskImage:  `radial-gradient(ellipse 60% 120% at 50% ${half === "top" ? "100%" : "0%"}, black 20%, transparent 80%)`,
        }}
      />
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width:      "60vw",
          height:     "60vw",
          left:       "50%",
          [half === "top" ? "bottom" : "top"]: "-20vw",
          transform:  "translateX(-50%)",
          background: `radial-gradient(circle, ${pal.glow.replace("0.5", "0.1")} 0%, transparent 70%)`,
          filter:     "blur(40px)",
        }}
      />
    </>
  );
}

/** Single word line with slide-in animation */
function WordLine({
  word, color, visible, align,
}: {
  word: string; index: number; color: string; visible: boolean; align: "left" | "right";
}) {
  return (
    <motion.div
      className={`flex items-baseline ${align === "right" ? "flex-row-reverse" : ""}`}
      initial={{ opacity: 0, x: align === "left" ? -80 : 80, filter: "blur(14px)" }}
      animate={
        visible
          ? { opacity: 1, x: 0,                           filter: "blur(0px)"  }
          : { opacity: 0, x: align === "left" ? -80 : 80, filter: "blur(14px)" }
      }
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        className="font-black leading-none select-none"
        style={{
          fontSize:   "clamp(4rem, 9vw, 8rem)",
          fontFamily: "poppins-black",
          color,
          textShadow: `0 0 90px ${color}40`,
        }}
      >
        {word}
      </span>
    </motion.div>
  );
}

export default Preloader;
