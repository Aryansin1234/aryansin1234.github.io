import React from "react";
import { useRegion } from "../context/region-context";

// Deterministic hash — stable across renders, no Math.random()
const frac = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ════════════════════════════════════════════════════════════
// ── SAKURA: Japanese Night Garden ───────────────────────────
// ════════════════════════════════════════════════════════════

// ── Petal (richer, varied shapes) ───────────────────────────
const Petal: React.FC<{ style: React.CSSProperties; variant: number }> = ({ style, variant }) => {
  const shapes = [
    { w: "1.4rem", h: "1.8rem", br: "60% 40% 60% 40%" },
    { w: "1.8rem", h: "1.2rem", br: "50% 50% 40% 60%" },
    { w: "1.2rem", h: "1.6rem", br: "70% 30% 50% 50%" },
    { w: "2rem",   h: "1.4rem", br: "40% 60% 40% 60%" },
  ];
  const s = shapes[variant % shapes.length];
  const colors = [
    "rgba(255,160,190,0.82)",
    "rgba(255,120,160,0.75)",
    "rgba(255,200,220,0.78)",
    "rgba(255,140,175,0.80)",
  ];
  return (
    <div className="absolute pointer-events-none" style={{
      width: s.w, height: s.h, borderRadius: s.br,
      background: colors[variant % colors.length],
      filter: "drop-shadow(0 0 3px rgba(255,100,150,0.4))",
      ...style,
    }} />
  );
};

function usePetals(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    left: `${frac(i * 3.7 + 1) * 105 - 2}%`,
    dur:  `${10 + frac(i * 5.3) * 8}s`,
    delay: `-${(frac(i * 7.1) * 14).toFixed(1)}s`,
    rotate: `${Math.round(frac(i * 11) * 360)}deg`,
    scale: `${0.6 + frac(i * 9) * 0.7}`,
    sway: `${(frac(i * 6.3) - 0.5) * 120}px`,
    variant: i % 4,
  }));
}

// ── Moon ────────────────────────────────────────────────────
const SakuraMoon: React.FC = () => (
  <div className="absolute pointer-events-none" style={{ top: "7%", right: "9%", width: "10rem", height: "10rem" }}>
    {/* outer halo rings */}
    <div style={{
      position: "absolute", inset: "-4rem", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,180,210,0.18) 0%, rgba(220,100,160,0.08) 50%, transparent 75%)",
      filter: "blur(16px)",
      animation: "moon-pulse 10s ease-in-out infinite alternate",
    }} />
    <div style={{
      position: "absolute", inset: "-1.5rem", borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,220,235,0.12) 0%, transparent 70%)",
      filter: "blur(8px)",
    }} />
    {/* moon body */}
    <div style={{
      position: "absolute", inset: 0, borderRadius: "50%",
      background: "radial-gradient(circle at 38% 35%, #fff5f8 0%, #ffd6e8 45%, #ffb0cc 75%, #e8809a 100%)",
      boxShadow: "0 0 50px rgba(255,150,180,0.4), 0 0 100px rgba(220,100,140,0.15), inset 0 0 20px rgba(255,255,255,0.2)",
      animation: "moon-pulse 10s ease-in-out infinite alternate",
    }} />
    {/* subtle crater marks for realism */}
    <div style={{
      position: "absolute", inset: "15%", borderRadius: "50%",
      background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 60%)",
    }} />
  </div>
);

// ── Ink clouds ───────────────────────────────────────────────
const SakuraClouds: React.FC = () => (
  <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: "45vh" }}>
    {/* cloud 1 — left */}
    <div style={{
      position: "absolute", top: "18%", left: "-5%", width: "38%", height: "12rem",
      background: "radial-gradient(ellipse 100% 60% at 40% 50%, rgba(180,80,130,0.12) 0%, rgba(140,50,100,0.05) 65%, transparent 100%)",
      filter: "blur(24px)",
      animation: "mist-drift 28s ease-in-out infinite alternate",
    }} />
    {/* cloud 2 — right */}
    <div style={{
      position: "absolute", top: "8%", right: "8%", width: "30%", height: "10rem",
      background: "radial-gradient(ellipse 100% 70% at 55% 50%, rgba(200,100,150,0.10) 0%, rgba(160,60,110,0.04) 65%, transparent 100%)",
      filter: "blur(20px)",
      animation: "mist-drift 22s ease-in-out -9s infinite alternate",
    }} />
    {/* horizontal ink wash band */}
    <div style={{
      position: "absolute", top: "35%", left: 0, right: 0, height: "6rem",
      background: "linear-gradient(90deg, transparent 0%, rgba(140,40,100,0.07) 20%, rgba(180,60,120,0.10) 50%, rgba(140,40,100,0.07) 80%, transparent 100%)",
      filter: "blur(18px)",
      animation: "mist-drift 35s ease-in-out -5s infinite alternate",
    }} />
  </div>
);

// ── Fireflies ────────────────────────────────────────────────
function useFireflies(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    left:    `${frac(i * 4.1 + 2) * 100}%`,
    bottom:  `${frac(i * 6.3 + 1) * 45 + 5}%`,
    dur:     `${5 + frac(i * 3.7) * 6}s`,
    delay:   `-${(frac(i * 8.1) * 10).toFixed(1)}s`,
    driftX:  `${(frac(i * 5.9) - 0.5) * 40}px`,
    driftY:  `${frac(i * 2.3) * 30 + 10}px`,
    size:    frac(i * 13) > 0.7 ? "3px" : "2px",
    glow:    frac(i * 7) > 0.5 ? "rgba(180,255,120,0.9)" : "rgba(220,255,160,0.85)",
  }));
}

const Fireflies: React.FC = () => {
  const flies = useFireflies(25);
  return (
    <>
      {flies.map((f, i) => (
        <div key={i} className="absolute pointer-events-none" style={{
          left: f.left, bottom: f.bottom,
          width: f.size, height: f.size,
          borderRadius: "50%",
          background: f.glow,
          boxShadow: `0 0 4px 2px ${f.glow}, 0 0 8px 4px rgba(160,255,100,0.3)`,
          opacity: 0,
          animation: `firefly-float ${f.dur} ease-in-out ${f.delay} infinite`,
          ["--ff-dx" as string]: f.driftX,
          ["--ff-dy" as string]: f.driftY,
        }} />
      ))}
    </>
  );
};

// ── Torii Gate ───────────────────────────────────────────────
const ToriiGate: React.FC = () => (
  <svg
    className="absolute pointer-events-none"
    viewBox="0 0 260 360"
    style={{ bottom: "0", left: "4%", width: "18rem", height: "auto", opacity: 0.55 }}
  >
    {/* top cap — curved kasagi */}
    <path d="M10,80 Q130,52 250,80 L242,96 Q130,70 18,96 Z" fill="rgba(160,30,60,0.9)" />
    {/* secondary beam — shimagi */}
    <rect x="28" y="108" width="204" height="14" rx="4" fill="rgba(140,25,55,0.85)" />
    {/* left pillar */}
    <rect x="42" y="96" width="22" height="264" rx="6" fill="rgba(130,20,50,0.88)" />
    {/* right pillar */}
    <rect x="196" y="96" width="22" height="264" rx="6" fill="rgba(130,20,50,0.88)" />
    {/* left base stone */}
    <ellipse cx="53" cy="362" rx="34" ry="10" fill="rgba(80,10,30,0.6)" />
    {/* right base stone */}
    <ellipse cx="207" cy="362" rx="34" ry="10" fill="rgba(80,10,30,0.6)" />
    {/* glow behind gate */}
    <ellipse cx="130" cy="180" rx="80" ry="60" fill="rgba(255,80,120,0.04)" style={{ filter: "blur(20px)" }} />
  </svg>
);

// ── Pagoda ───────────────────────────────────────────────────
const Pagoda: React.FC = () => (
  <svg
    className="absolute pointer-events-none"
    viewBox="0 0 180 420"
    style={{ bottom: "0", right: "5%", width: "13rem", height: "auto", opacity: 0.5 }}
  >
    {/* spire */}
    <polygon points="90,0 96,32 84,32" fill="rgba(100,15,45,0.9)" />
    <rect x="87" y="28" width="6" height="18" fill="rgba(100,15,45,0.9)" />
    {/* tier 1 roof */}
    <path d="M50,44 Q90,34 130,44 L138,62 Q90,50 42,62 Z" fill="rgba(120,20,50,0.88)" />
    <rect x="62" y="60" width="56" height="22" fill="rgba(100,15,45,0.85)" />
    {/* tier 2 roof */}
    <path d="M36,82 Q90,70 144,82 L152,102 Q90,88 28,102 Z" fill="rgba(120,20,50,0.88)" />
    <rect x="52" y="100" width="76" height="24" fill="rgba(100,15,45,0.85)" />
    {/* tier 3 roof */}
    <path d="M24,124 Q90,110 156,124 L166,146 Q90,130 14,146 Z" fill="rgba(120,20,50,0.88)" />
    <rect x="42" y="144" width="96" height="26" fill="rgba(100,15,45,0.85)" />
    {/* tier 4 roof */}
    <path d="M12,170 Q90,154 168,170 L178,194 Q90,176 2,194 Z" fill="rgba(120,20,50,0.88)" />
    <rect x="32" y="192" width="116" height="28" fill="rgba(100,15,45,0.85)" />
    {/* tier 5 roof */}
    <path d="M2,220 Q90,202 178,220 L180,246 Q90,226 0,246 Z" fill="rgba(120,20,50,0.88)" />
    {/* base body */}
    <rect x="28" y="244" width="124" height="176" rx="4" fill="rgba(90,12,38,0.88)" />
    {/* base steps */}
    <rect x="14" y="410" width="152" height="10" rx="3" fill="rgba(70,8,30,0.8)" />
    {/* window dots */}
    <circle cx="74" cy="280" r="5" fill="rgba(255,160,190,0.25)" />
    <circle cx="106" cy="280" r="5" fill="rgba(255,160,190,0.25)" />
    <circle cx="74" cy="320" r="5" fill="rgba(255,160,190,0.25)" />
    <circle cx="106" cy="320" r="5" fill="rgba(255,160,190,0.25)" />
    <circle cx="90" cy="360" r="5" fill="rgba(255,160,190,0.25)" />
  </svg>
);

// ── Blossom trees ────────────────────────────────────────────
const BlossomTrees: React.FC = () => (
  <svg
    className="absolute bottom-0 left-0 w-full pointer-events-none"
    viewBox="0 0 1440 420"
    preserveAspectRatio="none"
    style={{ height: "42rem" }}
  >
    {/* ── Tree 1 — left, tall ── */}
    {/* trunk */}
    <path d="M140,420 L148,340 L144,280 L150,220 L146,160 L142,100" stroke="rgba(60,10,30,0.9)" strokeWidth="7" fill="none" strokeLinecap="round"/>
    {/* branches */}
    <path d="M144,200 Q110,170 80,145" stroke="rgba(60,10,30,0.8)" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M144,200 Q178,165 215,140" stroke="rgba(60,10,30,0.8)" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M144,150 Q120,120 95,100" stroke="rgba(60,10,30,0.75)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M144,150 Q168,118 196,98" stroke="rgba(60,10,30,0.75)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M144,100 Q130,70 118,48" stroke="rgba(60,10,30,0.7)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M144,100 Q158,68 172,46" stroke="rgba(60,10,30,0.7)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* blossom clusters */}
    <ellipse cx="75"  cy="136" rx="36" ry="28" fill="rgba(255,140,175,0.45)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="75"  cy="136" rx="20" ry="16" fill="rgba(255,170,200,0.55)"/>
    <ellipse cx="218" cy="132" rx="34" ry="26" fill="rgba(255,130,165,0.42)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="218" cy="132" rx="18" ry="14" fill="rgba(255,165,195,0.52)"/>
    <ellipse cx="115" cy="90"  rx="28" ry="22" fill="rgba(255,150,185,0.48)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="175" cy="88"  rx="26" ry="20" fill="rgba(255,145,180,0.46)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="144" cy="58"  rx="32" ry="26" fill="rgba(255,160,195,0.55)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="144" cy="58"  rx="18" ry="14" fill="rgba(255,200,220,0.60)"/>

    {/* ── Tree 2 — center-left ── */}
    <path d="M380,420 L386,360 L382,300 L388,240 L384,185" stroke="rgba(60,10,30,0.85)" strokeWidth="6" fill="none" strokeLinecap="round"/>
    <path d="M384,270 Q350,245 318,225" stroke="rgba(60,10,30,0.75)" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
    <path d="M384,270 Q416,242 448,222" stroke="rgba(60,10,30,0.75)" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
    <path d="M384,220 Q362,192 340,170" stroke="rgba(60,10,30,0.7)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M384,220 Q406,190 430,170" stroke="rgba(60,10,30,0.7)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M384,185 Q372,155 362,132" stroke="rgba(60,10,30,0.65)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M384,185 Q396,153 408,130" stroke="rgba(60,10,30,0.65)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="316" cy="216" rx="32" ry="24" fill="rgba(255,135,170,0.42)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="316" cy="216" rx="17" ry="13" fill="rgba(255,165,195,0.52)"/>
    <ellipse cx="450" cy="212" rx="30" ry="22" fill="rgba(255,128,162,0.40)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="450" cy="212" rx="16" ry="12" fill="rgba(255,160,190,0.50)"/>
    <ellipse cx="340" cy="160" rx="25" ry="19" fill="rgba(255,145,180,0.44)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="430" cy="158" rx="24" ry="18" fill="rgba(255,140,175,0.42)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="362" cy="120" rx="22" ry="17" fill="rgba(255,155,190,0.50)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="408" cy="118" rx="21" ry="16" fill="rgba(255,152,188,0.48)" style={{ filter: "blur(2px)" }}/>

    {/* ── Tree 3 — center-right, partial ── */}
    <path d="M1060,420 L1068,350 L1063,285 L1070,225 L1065,165" stroke="rgba(60,10,30,0.85)" strokeWidth="7" fill="none" strokeLinecap="round"/>
    <path d="M1064,260 Q1028,234 998,210" stroke="rgba(60,10,30,0.75)" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M1064,260 Q1098,232 1130,208" stroke="rgba(60,10,30,0.75)" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M1064,210 Q1040,182 1016,160" stroke="rgba(60,10,30,0.7)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M1064,210 Q1088,180 1114,158" stroke="rgba(60,10,30,0.7)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M1065,165 Q1050,136 1038,112" stroke="rgba(60,10,30,0.65)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M1065,165 Q1080,134 1094,110" stroke="rgba(60,10,30,0.65)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="996" cy="200" rx="33" ry="25" fill="rgba(255,130,165,0.42)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="996" cy="200" rx="18" ry="13" fill="rgba(255,162,192,0.52)"/>
    <ellipse cx="1132" cy="198" rx="31" ry="23" fill="rgba(255,126,160,0.40)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="1132" cy="198" rx="17" ry="12" fill="rgba(255,158,188,0.50)"/>
    <ellipse cx="1016" cy="150" rx="26" ry="20" fill="rgba(255,140,175,0.44)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="1114" cy="148" rx="25" ry="19" fill="rgba(255,137,172,0.42)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="1038" cy="100" rx="24" ry="18" fill="rgba(255,150,188,0.50)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="1094" cy="98"  rx="23" ry="17" fill="rgba(255,148,186,0.48)" style={{ filter: "blur(2px)" }}/>

    {/* ── Tree 4 — far right, leaning ── */}
    <path d="M1340,420 L1346,355 L1352,295 L1358,240 L1365,190 L1372,145" stroke="rgba(60,10,30,0.8)" strokeWidth="5.5" fill="none" strokeLinecap="round"/>
    <path d="M1360,250 Q1330,224 1304,204" stroke="rgba(60,10,30,0.7)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M1360,250 Q1390,222 1416,202" stroke="rgba(60,10,30,0.7)" strokeWidth="3" fill="none" strokeLinecap="round"/>
    <path d="M1365,195 Q1342,168 1320,148" stroke="rgba(60,10,30,0.65)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M1365,195 Q1388,166 1412,146" stroke="rgba(60,10,30,0.65)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="1303" cy="194" rx="30" ry="22" fill="rgba(255,132,167,0.40)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="1418" cy="192" rx="28" ry="20" fill="rgba(255,128,162,0.38)" style={{ filter: "blur(3px)" }}/>
    <ellipse cx="1318" cy="138" rx="24" ry="18" fill="rgba(255,143,178,0.44)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="1414" cy="136" rx="22" ry="16" fill="rgba(255,140,175,0.42)" style={{ filter: "blur(2px)" }}/>
    <ellipse cx="1372" cy="115" rx="28" ry="22" fill="rgba(255,158,192,0.52)" style={{ filter: "blur(3px)" }}/>

    {/* ── Ground mist ── */}
    <path d="M0,390 Q360,370 720,382 Q1080,394 1440,375 L1440,420 L0,420 Z"
      fill="rgba(180,60,110,0.08)" style={{ filter: "blur(8px)" }} />
    <path d="M0,400 Q300,388 600,394 Q900,400 1200,390 Q1320,385 1440,392 L1440,420 L0,420 Z"
      fill="rgba(200,80,130,0.10)" style={{ filter: "blur(5px)" }} />

    {/* ── Fallen petals on ground ── */}
    {[80,160,260,380,510,640,720,860,970,1060,1150,1260,1380].map((x, i) => (
      <ellipse key={i} cx={x} cy={412 + (i % 3) * 3} rx={3 + (i % 3)} ry={2}
        fill={`rgba(255,${140 + (i % 4) * 15},${170 + (i % 3) * 10},${0.3 + (i % 4) * 0.1})`} />
    ))}
  </svg>
);

// ── Lanterns ─────────────────────────────────────────────────
const Lanterns: React.FC = () => (
  <svg className="absolute top-0 left-0 w-full pointer-events-none" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMin slice" style={{ height: "22rem" }}>
    {/* string across */}
    <path d="M0,40 Q180,55 360,42 Q540,30 720,45 Q900,58 1080,44 Q1260,32 1440,46"
      stroke="rgba(100,20,50,0.4)" strokeWidth="1.5" fill="none" />

    {[120, 320, 520, 720, 920, 1120, 1320].map((x, i) => {
      const y = 42 + Math.sin(i * 1.8) * 8;
      const h = 28 + (i % 3) * 6;
      const w = 16 + (i % 2) * 4;
      const bright = i % 3 === 1;
      return (
        <g key={i}>
          {/* string drop */}
          <line x1={x} y1={y} x2={x} y2={y + 12} stroke="rgba(100,20,50,0.5)" strokeWidth="1" />
          {/* glow */}
          <ellipse cx={x} cy={y + 12 + h / 2} rx={w + 6} ry={h / 2 + 4}
            fill={bright ? "rgba(255,180,80,0.10)" : "rgba(255,140,100,0.07)"} style={{ filter: "blur(6px)" }} />
          {/* lantern body */}
          <rect x={x - w / 2} y={y + 12} width={w} height={h} rx={w * 0.35}
            fill={bright ? "rgba(220,80,40,0.82)" : "rgba(180,40,60,0.78)"}
            stroke="rgba(255,160,120,0.3)" strokeWidth="0.8" />
          {/* inner glow */}
          <ellipse cx={x} cy={y + 12 + h * 0.45} rx={w * 0.35} ry={h * 0.32}
            fill={bright ? "rgba(255,230,140,0.55)" : "rgba(255,200,120,0.40)"} />
          {/* ribs */}
          {[0.3, 0.5, 0.7].map((t, j) => (
            <line key={j} x1={x - w / 2} y1={y + 12 + h * t} x2={x + w / 2} y2={y + 12 + h * t}
              stroke="rgba(255,120,80,0.2)" strokeWidth="0.6" />
          ))}
          {/* tassel */}
          <line x1={x} y1={y + 12 + h} x2={x} y2={y + 12 + h + 10}
            stroke="rgba(200,80,50,0.5)" strokeWidth="1.2" />
          <ellipse cx={x} cy={y + 12 + h + 12} rx={3} ry={4} fill="rgba(200,80,50,0.55)" />
        </g>
      );
    })}
  </svg>
);

// ── Sky gradient layers ──────────────────────────────────────
const SakuraSky: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none">
    {/* deep indigo-violet upper sky */}
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: "60%",
      background: "radial-gradient(ellipse 120% 100% at 50% -5%, rgba(80,10,80,0.45) 0%, rgba(50,5,60,0.20) 55%, transparent 100%)",
      filter: "blur(40px)",
    }} />
    {/* rose horizon bloom */}
    <div style={{
      position: "absolute", bottom: "25%", left: 0, right: 0, height: "40%",
      background: "radial-gradient(ellipse 100% 70% at 50% 100%, rgba(200,50,100,0.20) 0%, rgba(160,30,80,0.08) 55%, transparent 100%)",
      filter: "blur(50px)",
    }} />
    {/* warm pink left bloom */}
    <div style={{
      position: "absolute", top: "10%", left: "-5%", width: "45%", height: "45%",
      background: "radial-gradient(ellipse 100% 100% at 20% 40%, rgba(220,80,140,0.14) 0%, transparent 70%)",
      filter: "blur(55px)",
      animation: "aurora-wave-0 20s ease-in-out infinite alternate",
    }} />
    {/* cool violet right */}
    <div style={{
      position: "absolute", top: "5%", right: "-5%", width: "40%", height: "40%",
      background: "radial-gradient(ellipse 100% 100% at 80% 30%, rgba(140,60,200,0.12) 0%, transparent 70%)",
      filter: "blur(55px)",
      animation: "aurora-wave-1 24s ease-in-out -8s infinite alternate",
    }} />
  </div>
);

// ── Text readability vignette ────────────────────────────────
const SakuraVignette: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none" style={{
    background: "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(8,4,15,0.30) 0%, transparent 100%)",
  }} />
);



const NordicMoon: React.FC = () => (
  <div className="absolute pointer-events-none" style={{ top: "6%", right: "12%", width: "7rem", height: "7rem" }}>
    {/* outer halo */}
    <div style={{
      position: "absolute", inset: "-3rem",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(220,255,248,0.12) 0%, transparent 70%)",
      filter: "blur(12px)",
    }} />
    {/* moon body */}
    <div style={{
      position: "absolute", inset: 0,
      borderRadius: "50%",
      background: "radial-gradient(circle at 38% 38%, #e8fff8 0%, #b0f0e0 50%, #6dd4c0 100%)",
      boxShadow: "0 0 40px rgba(0,220,200,0.25), 0 0 80px rgba(0,180,160,0.12)",
      animation: "moon-pulse 8s ease-in-out infinite alternate",
    }} />
  </div>
);

const NordicMountains: React.FC = () => (
  <svg
    className="absolute bottom-0 left-0 w-full pointer-events-none"
    viewBox="0 0 1440 320"
    preserveAspectRatio="none"
    style={{ height: "28rem", opacity: 1 }}
  >
    {/* far range — lightest */}
    <path
      d="M0,220 L80,160 L160,190 L260,120 L360,155 L440,90 L520,130 L620,70 L720,110 L820,60 L900,100 L980,50 L1060,85 L1160,40 L1260,80 L1360,55 L1440,90 L1440,320 L0,320 Z"
      fill="rgba(4,24,32,0.7)"
    />
    {/* mid range — medium */}
    <path
      d="M0,260 L100,200 L180,230 L280,170 L380,210 L460,155 L560,185 L660,140 L760,175 L860,130 L960,165 L1060,120 L1160,155 L1280,110 L1380,145 L1440,130 L1440,320 L0,320 Z"
      fill="rgba(2,16,22,0.85)"
    />
    {/* near range — darkest */}
    <path
      d="M0,290 L120,250 L220,270 L320,235 L420,265 L520,240 L620,258 L720,228 L820,255 L920,235 L1020,260 L1120,238 L1220,262 L1320,245 L1440,258 L1440,320 L0,320 Z"
      fill="rgba(1,10,14,0.95)"
    />
    {/* water reflection shimmer */}
    <rect x="0" y="298" width="1440" height="22" fill="rgba(0,180,160,0.04)" />
  </svg>
);

const NordicMist: React.FC = () => (
  <svg
    className="absolute bottom-0 left-0 w-full pointer-events-none"
    viewBox="0 0 1440 400"
    preserveAspectRatio="none"
    style={{ height: "55rem", opacity: 1 }}
  >
    <defs>
      <filter id="mist-blur-1"><feGaussianBlur stdDeviation="8 4" /></filter>
      <filter id="mist-blur-2"><feGaussianBlur stdDeviation="14 6" /></filter>
      <filter id="mist-blur-3"><feGaussianBlur stdDeviation="20 8" /></filter>
    </defs>

    {/* deep background wisp — very diffuse */}
    <ellipse cx="400" cy="200" rx="520" ry="22" fill="rgba(180,240,235,0.07)" filter="url(#mist-blur-3)"
      style={{ animation: "mist-drift 32s ease-in-out -8s infinite alternate" }} />
    <ellipse cx="1100" cy="190" rx="460" ry="18" fill="rgba(180,240,235,0.06)" filter="url(#mist-blur-3)"
      style={{ animation: "mist-drift 28s ease-in-out -15s infinite alternate" }} />

    {/* mid wisps — irregular, flowing */}
    <path d="M-40,240 Q180,225 360,238 Q540,250 700,232 Q860,215 1040,228 Q1200,240 1480,235 L1480,252 Q1200,258 1040,246 Q860,232 700,248 Q540,262 360,252 Q180,240 -40,256 Z"
      fill="rgba(160,230,225,0.09)" filter="url(#mist-blur-2)"
      style={{ animation: "mist-drift 24s ease-in-out -5s infinite alternate" }} />

    <path d="M-40,268 Q120,255 300,262 Q500,270 680,258 Q850,246 1020,255 Q1200,264 1480,260 L1480,278 Q1200,282 1020,272 Q850,262 680,274 Q500,286 300,278 Q120,270 -40,284 Z"
      fill="rgba(180,240,235,0.11)" filter="url(#mist-blur-2)"
      style={{ animation: "mist-drift 20s ease-in-out -12s infinite alternate" }} />

    {/* near wisps — sharper, denser, sit on mountain tops */}
    <path d="M-40,290 Q80,280 200,286 Q340,292 460,282 Q560,273 680,279 Q780,285 900,276 Q1020,267 1160,274 Q1300,281 1480,278 L1480,296 Q1300,299 1160,292 Q1020,285 900,293 Q780,301 680,296 Q560,290 460,299 Q340,308 200,303 Q80,297 -40,307 Z"
      fill="rgba(200,245,240,0.13)" filter="url(#mist-blur-1)"
      style={{ animation: "mist-drift 16s ease-in-out 0s infinite alternate" }} />

    {/* thin top-of-mountain wisps */}
    <path d="M0,310 Q200,303 380,307 Q520,311 640,305 Q760,299 900,304 Q1060,309 1200,305 Q1320,301 1440,306 L1440,316 Q1320,313 1200,317 Q1060,321 900,316 Q760,311 640,317 Q520,323 380,319 Q200,315 0,320 Z"
      fill="rgba(220,250,248,0.10)" filter="url(#mist-blur-1)"
      style={{ animation: "mist-drift 12s ease-in-out -6s infinite alternate" }} />

    {/* wisp pockets — localised thicker patches */}
    <ellipse cx="240"  cy="295" rx="180" ry="12" fill="rgba(200,245,240,0.09)" filter="url(#mist-blur-2)"
      style={{ animation: "mist-drift 22s ease-in-out -9s infinite alternate" }} />
    <ellipse cx="760"  cy="285" rx="220" ry="10" fill="rgba(180,240,235,0.08)" filter="url(#mist-blur-2)"
      style={{ animation: "mist-drift 18s ease-in-out -3s infinite alternate" }} />
    <ellipse cx="1240" cy="292" rx="200" ry="11" fill="rgba(200,245,240,0.09)" filter="url(#mist-blur-2)"
      style={{ animation: "mist-drift 25s ease-in-out -14s infinite alternate" }} />
  </svg>
);

const NordicAurora: React.FC = () => (
  <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: "65vh" }}>
    {/* deep diffuse green backdrop */}
    <div style={{
      position: "absolute", top: "5%", left: "-10%", width: "80%", height: "55%",
      background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(0,255,144,0.22) 0%, rgba(0,255,144,0.08) 50%, transparent 100%)",
      filter: "blur(48px)", willChange: "transform",
      animation: "aurora-wave-0 24s ease-in-out infinite alternate",
    }} />
    {/* main green band */}
    <div style={{
      position: "absolute", top: "2%", left: "5%", width: "70%", height: "45%",
      background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(0,232,120,0.28) 0%, rgba(0,255,144,0.10) 55%, transparent 100%)",
      filter: "blur(38px)", willChange: "transform",
      animation: "aurora-wave-1 18s ease-in-out -7s infinite alternate",
    }} />
    {/* teal secondary */}
    <div style={{
      position: "absolute", top: "0%", left: "40%", width: "65%", height: "50%",
      background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(0,255,200,0.20) 0%, rgba(0,212,200,0.08) 55%, transparent 100%)",
      filter: "blur(44px)", willChange: "transform",
      animation: "aurora-wave-2 22s ease-in-out -13s infinite alternate",
    }} />
    {/* violet accent upper-right */}
    <div style={{
      position: "absolute", top: "-2%", left: "55%", width: "50%", height: "42%",
      background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(140,80,255,0.16) 0%, rgba(112,64,255,0.06) 60%, transparent 100%)",
      filter: "blur(50px)", willChange: "transform",
      animation: "aurora-wave-0 20s ease-in-out -4s infinite alternate",
    }} />
    {/* bright core left */}
    <div style={{
      position: "absolute", top: "3%", left: "8%", width: "45%", height: "38%",
      background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(64,255,176,0.24) 0%, rgba(0,255,144,0.08) 60%, transparent 100%)",
      filter: "blur(28px)", willChange: "transform",
      animation: "aurora-wave-1 14s ease-in-out -2s infinite alternate",
    }} />
    {/* bright core right */}
    <div style={{
      position: "absolute", top: "4%", left: "55%", width: "38%", height: "34%",
      background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(0,212,200,0.22) 0%, rgba(0,255,200,0.07) 60%, transparent 100%)",
      filter: "blur(30px)", willChange: "transform",
      animation: "aurora-wave-2 16s ease-in-out -9s infinite alternate",
    }} />
  </div>
);

// ── Star field ───────────────────────────────────────────────
function useStars(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    left: `${frac(i * 3 + 1) * 100}%`,
    top:  `${frac(i * 7 + 2) * 72}%`,
    size: frac(i * 11) > 0.92 ? "2.5px" : frac(i * 11) > 0.75 ? "1.5px" : "1px",
    twinkleDur: `${2 + frac(i * 5) * 3}s`,
    twinkleDelay: `-${(frac(i * 9) * 6).toFixed(1)}s`,
    opacity: 0.2 + frac(i * 13) * 0.65,
    color: frac(i * 17) > 0.7 ? "#b0f0ff" : frac(i * 17) > 0.4 ? "#e0f8ff" : "#ffffff",
  }));
}

const StarField: React.FC = () => {
  const stars = useStars(80);
  return (
    <>
      {stars.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            background: s.color,
            opacity: s.opacity,
            animation: `star-twinkle ${s.twinkleDur} ease-in-out ${s.twinkleDelay} infinite alternate`,
          }}
        />
      ))}
    </>
  );
};

// ── Alpine: Cloud Sea at Sunrise ────────────────────────────

// Pre-dawn sky — deep indigo top, rich amber/rose horizon
const AlpineSky: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none">
    {/* deep indigo upper sky */}
    <div style={{
      position: "absolute", inset: 0,
      background: "linear-gradient(to bottom, #0a0818 0%, #160c2e 30%, #2a1040 52%, #4a1828 68%, #7a2c20 82%, #c05018 92%, #e8800a 100%)",
    }} />
    {/* warm orange/gold corona at horizon — centred on sun position left */}
    <div style={{
      position: "absolute", bottom: "20%", left: 0, right: 0, height: "35%",
      background: "radial-gradient(ellipse 70% 80% at 25% 100%, rgba(255,170,40,0.50) 0%, rgba(255,100,30,0.24) 40%, rgba(200,50,20,0.08) 70%, transparent 100%)",
      filter: "blur(20px)",
      animation: "aurora-wave-0 22s ease-in-out infinite alternate",
    }} />
    {/* magenta/rose bloom right — complementary */}
    <div style={{
      position: "absolute", bottom: "15%", right: "-5%", width: "55%", height: "45%",
      background: "radial-gradient(ellipse 100% 100% at 75% 90%, rgba(180,50,80,0.14) 0%, rgba(140,30,60,0.07) 55%, transparent 100%)",
      filter: "blur(40px)",
      animation: "aurora-wave-1 26s ease-in-out -8s infinite alternate",
    }} />
    {/* subtle violet left upper */}
    <div style={{
      position: "absolute", top: 0, left: 0, width: "50%", height: "50%",
      background: "radial-gradient(ellipse 100% 100% at 20% 20%, rgba(60,20,100,0.28) 0%, transparent 70%)",
      filter: "blur(40px)",
    }} />
  </div>
);

// Sun peeking just above cloud sea — positioned left
const AlpineSunrise: React.FC = () => (
  <div className="absolute pointer-events-none" style={{ bottom: "44%", left: "18%", width: "14rem", height: "14rem" }}>
    {/* outermost diffuse sky glow — huge, soft */}
    <div style={{
      position: "absolute", inset: "-12rem",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,180,40,0.18) 0%, rgba(255,120,20,0.09) 35%, rgba(255,60,10,0.04) 60%, transparent 100%)",
      filter: "blur(30px)",
      animation: "moon-pulse 16s ease-in-out infinite alternate",
    }} />
    {/* mid-range atmospheric scatter — warm haze ring */}
    <div style={{
      position: "absolute", inset: "-6rem",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,210,80,0.30) 0%, rgba(255,160,40,0.15) 45%, rgba(255,80,20,0.05) 70%, transparent 100%)",
      filter: "blur(16px)",
      animation: "moon-pulse 12s ease-in-out -4s infinite alternate",
    }} />
    {/* inner corona — sharp bright halo just outside disc */}
    <div style={{
      position: "absolute", inset: "-1.2rem",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,250,200,0.55) 0%, rgba(255,220,100,0.30) 30%, rgba(255,160,40,0.10) 60%, transparent 100%)",
      filter: "blur(6px)",
    }} />
    {/* sun disc — photosphere gradient: white-yellow core, orange limb darkening */}
    <div style={{
      position: "absolute", inset: "0.8rem",
      borderRadius: "50%",
      background: "radial-gradient(circle at 42% 38%, #fffef0 0%, #fff5c0 18%, #ffdc60 42%, #ffaa20 65%, #ff7000 85%, #e04800 100%)",
      boxShadow: "0 0 30px rgba(255,220,80,0.75), 0 0 70px rgba(255,160,30,0.45), 0 0 140px rgba(255,100,10,0.22), 0 0 260px rgba(255,60,0,0.10)",
    }} />
    {/* limb brightening highlight — top-left specular */}
    <div style={{
      position: "absolute", inset: "0.8rem",
      borderRadius: "50%",
      background: "radial-gradient(circle at 30% 28%, rgba(255,255,240,0.40) 0%, rgba(255,255,200,0.12) 35%, transparent 60%)",
    }} />
    {/* subtle sunspot cluster — bottom right quadrant */}
    <div style={{
      position: "absolute",
      bottom: "2.2rem", right: "2rem",
      width: "1.4rem", height: "0.9rem",
      borderRadius: "50%",
      background: "rgba(180,60,0,0.28)",
      filter: "blur(3px)",
    }} />
    <div style={{
      position: "absolute",
      bottom: "3rem", right: "3.2rem",
      width: "0.8rem", height: "0.6rem",
      borderRadius: "50%",
      background: "rgba(160,50,0,0.22)",
      filter: "blur(2px)",
    }} />
    {/* volumetric light rays — long, tapered, slow rotation */}
    {Array.from({ length: 12 }, (_, i) => {
      const angle = i * 30;
      const len = 70 + (i % 3) * 30;
      const op = i % 2 === 0 ? 0.07 : 0.04;
      return (
        <div key={i} style={{
          position: "absolute",
          top: "50%", left: "50%",
          width: `${len}px`, height: "2px",
          background: `linear-gradient(to right, rgba(255,230,120,${op * 3}) 0%, rgba(255,210,80,${op}) 50%, transparent 100%)`,
          transformOrigin: "0 50%",
          transform: `rotate(${angle}deg) translateY(-1px)`,
          filter: "blur(3px)",
          animation: `moon-pulse ${14 + i * 0.8}s ease-in-out ${-i * 1.2}s infinite alternate`,
        }} />
      );
    })}
  </div>
);

// Mountain peaks jutting above cloud sea
const AlpinePeaks: React.FC = () => (
  <svg
    className="absolute bottom-0 left-0 w-full pointer-events-none"
    viewBox="0 0 1440 400"
    preserveAspectRatio="none"
    style={{ height: "46rem" }}
  >
    {/* sun glow on cloud sea — centred left to match sun */}
    <ellipse cx="340" cy="290" rx="480" ry="45"
      fill="rgba(255,160,40,0.16)" style={{ filter: "blur(24px)" }} />
    <ellipse cx="320" cy="310" rx="300" ry="28"
      fill="rgba(255,200,60,0.12)" style={{ filter: "blur(16px)" }} />

    {/* far range — faint blue-purple, lit by dawn */}
    <path
      d="M0,210 L55,158 L105,182 L165,118 L220,148 L278,85 L334,115 L395,55 L450,88 L510,40 L568,72 L628,22 L686,55 L748,10 L806,44 L868,8 L928,42 L988,14 L1050,48 L1112,20 L1172,52 L1238,28 L1300,58 L1365,35 L1440,62 L1440,400 L0,400 Z"
      fill="rgba(35,15,65,0.55)"
    />
    {/* warm alpenglow on far caps */}
    <path d="M395,55 L418,80 L438,57 L450,88 Z"    fill="rgba(255,160,80,0.38)" />
    <path d="M510,40 L534,66 L552,43 L568,72 Z"    fill="rgba(255,140,100,0.34)" />
    <path d="M628,22 L652,48 L670,25 L686,55 Z"    fill="rgba(255,180,60,0.42)" />
    <path d="M748,10 L773,38 L790,14 L806,44 Z"    fill="rgba(255,200,50,0.40)" />
    <path d="M868,8  L893,36 L910,12 L928,42 Z"    fill="rgba(255,170,70,0.36)" />
    <path d="M988,14 L1012,42 L1030,18 L1050,48 Z" fill="rgba(255,150,90,0.34)" />

    {/* mid range — richer tone */}
    <path
      d="M0,262 L80,218 L148,240 L218,190 L288,215 L355,165 L425,192 L495,150 L565,175 L635,132 L705,158 L780,115 L850,142 L928,100 L1000,130 L1075,96 L1148,125 L1222,100 L1298,128 L1440,110 L1440,400 L0,400 Z"
      fill="rgba(22,8,40,0.80)"
    />
    {/* warm glow on mid caps */}
    <path d="M495,150 L516,172 L534,152 L565,175 Z" fill="rgba(255,170,70,0.30)" />
    <path d="M635,132 L656,155 L674,134 L705,158 Z" fill="rgba(255,190,50,0.28)" />
    <path d="M780,115 L802,140 L820,117 L850,142 Z" fill="rgba(255,160,80,0.32)" />
    <path d="M928,100 L950,125 L968,102 L1000,130 Z" fill="rgba(255,150,70,0.28)" />

    {/* near range — very dark */}
    <path
      d="M0,318 L98,282 L175,300 L258,268 L340,288 L425,262 L508,278 L595,256 L678,274 L762,252 L845,270 L930,250 L1012,268 L1098,252 L1178,268 L1268,255 L1440,265 L1440,400 L0,400 Z"
      fill="rgba(8,3,16,0.97)"
    />
    {/* faint amber on near peaks */}
    <path d="M258,268 L274,280 L288,270 L340,288 Z" fill="rgba(255,180,80,0.16)" />
    <path d="M595,256 L612,268 L626,258 L678,274 Z" fill="rgba(255,160,70,0.14)" />
    <path d="M930,250 L947,263 L960,252 L1012,268 Z" fill="rgba(255,170,60,0.14)" />
  </svg>
);

// Rolling cloud sea — the hero element
const AlpineCloudSea: React.FC = () => (
  <div className="absolute left-0 w-full pointer-events-none" style={{ bottom: "28%", height: "26%" }}>
    {/* deep cloud base — dense, lit amber underneath */}
    <div style={{
      position: "absolute", inset: 0,
      background: "linear-gradient(to bottom, transparent 0%, rgba(255,170,60,0.18) 20%, rgba(255,140,40,0.28) 55%, rgba(220,100,30,0.22) 80%, rgba(180,70,20,0.15) 100%)",
      filter: "blur(8px)",
    }} />

    {/* cloud layer 1 — wide slow-rolling mass */}
    <div style={{
      position: "absolute", top: "10%", left: "-10%", width: "60%", height: "70%",
      background: "radial-gradient(ellipse 100% 60% at 40% 55%, rgba(255,230,180,0.55) 0%, rgba(255,200,130,0.35) 40%, rgba(240,160,80,0.15) 70%, transparent 100%)",
      filter: "blur(22px)",
      animation: "mist-drift 35s ease-in-out infinite alternate",
    }} />
    {/* cloud layer 2 — right mass */}
    <div style={{
      position: "absolute", top: "5%", right: "-8%", width: "55%", height: "75%",
      background: "radial-gradient(ellipse 100% 60% at 60% 50%, rgba(255,220,160,0.50) 0%, rgba(255,190,110,0.30) 45%, rgba(230,150,70,0.12) 72%, transparent 100%)",
      filter: "blur(24px)",
      animation: "mist-drift 28s ease-in-out -12s infinite alternate",
    }} />
    {/* cloud layer 3 — centre fill */}
    <div style={{
      position: "absolute", top: "18%", left: "20%", width: "60%", height: "65%",
      background: "radial-gradient(ellipse 100% 60% at 50% 50%, rgba(255,240,200,0.60) 0%, rgba(255,210,140,0.38) 40%, rgba(245,170,90,0.14) 70%, transparent 100%)",
      filter: "blur(18px)",
      animation: "mist-drift 22s ease-in-out -6s infinite alternate",
    }} />

    {/* bright cloud tops — catch the sunrise light */}
    <div style={{
      position: "absolute", top: 0, left: "5%", width: "90%", height: "35%",
      background: "radial-gradient(ellipse 100% 80% at 42% 50%, rgba(255,250,230,0.45) 0%, rgba(255,230,170,0.25) 50%, transparent 100%)",
      filter: "blur(14px)",
      animation: "mist-drift 18s ease-in-out -3s infinite alternate",
    }} />

    {/* shadowed cloud base — depth */}
    <div style={{
      position: "absolute", bottom: 0, left: 0, right: 0, height: "40%",
      background: "linear-gradient(to bottom, transparent 0%, rgba(80,20,10,0.30) 60%, rgba(60,15,8,0.45) 100%)",
      filter: "blur(12px)",
    }} />

    {/* scattered cloud puffs — smaller detail */}
    {[
      { left: "3%",  top: "20%", w: "18%", h: "55%", op: 0.38 },
      { left: "28%", top: "8%",  w: "22%", h: "60%", op: 0.42 },
      { left: "52%", top: "15%", w: "20%", h: "58%", op: 0.40 },
      { left: "74%", top: "22%", w: "16%", h: "52%", op: 0.36 },
    ].map((c, i) => (
      <div key={i} style={{
        position: "absolute", top: c.top, left: c.left, width: c.w, height: c.h,
        background: `radial-gradient(ellipse 100% 70% at 50% 45%, rgba(255,235,185,${c.op}) 0%, rgba(255,200,130,${c.op * 0.6}) 55%, transparent 100%)`,
        filter: "blur(16px)",
        animation: `mist-drift ${18 + i * 4}s ease-in-out ${-i * 5}s infinite alternate`,
      }} />
    ))}
  </div>
);

// Thin upper cloud wisps — cirrus-style, high altitude
const AlpineCirrus: React.FC = () => (
  <div className="absolute left-0 w-full pointer-events-none" style={{ top: "12%", height: "20%" }}>
    {[
      { top: "10%", left: "5%",  w: "35%", op: 0.12, dur: "40s", del: "0s"   },
      { top: "35%", left: "25%", w: "28%", op: 0.09, dur: "48s", del: "-14s" },
      { top: "20%", left: "55%", w: "32%", op: 0.11, dur: "36s", del: "-8s"  },
      { top: "55%", left: "65%", w: "22%", op: 0.08, dur: "44s", del: "-22s" },
    ].map((c, i) => (
      <div key={i} style={{
        position: "absolute", top: c.top, left: c.left,
        width: c.w, height: "18%",
        background: `linear-gradient(to right, transparent 0%, rgba(255,220,160,${c.op * 2}) 25%, rgba(255,240,200,${c.op * 2.5}) 50%, rgba(255,220,160,${c.op * 2}) 75%, transparent 100%)`,
        filter: "blur(6px)",
        transform: `rotate(${i % 2 === 0 ? -3 : 2}deg)`,
        animation: `mist-drift ${c.dur} ease-in-out ${c.del} infinite alternate`,
      }} />
    ))}
  </div>
);

// ── Main ─────────────────────────────────────────────────────
const AmbientEffect: React.FC = () => {
  const { region } = useRegion();
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || region === "default") return null;

  const petals = usePetals(38);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">

      {/* ── Sakura: Japanese Night Garden ── */}
      {region === "sakura" && (
        <>
          <SakuraSky />
          <SakuraVignette />
          <SakuraMoon />
          <SakuraClouds />
          <Lanterns />
          <ToriiGate />
          <Pagoda />
          <BlossomTrees />
          <Fireflies />
          {petals.map((p, i) => (
            <Petal key={i} variant={p.variant} style={{
              left: p.left, top: "-2rem",
              animation: `sakura-fall ${p.dur} linear ${p.delay} infinite`,
              transform: `rotate(${p.rotate}) scale(${p.scale})`,
              ["--petal-sway" as string]: p.sway,
            }} />
          ))}
        </>
      )}

      {/* Nordic — fjord night */}
      {region === "nordic" && (
        <>
          <StarField />
          <NordicAurora />
          <NordicMist />
          <NordicMoon />
          <NordicMountains />
        </>
      )}

      {/* Alpine — cloud sea at sunrise */}
      {region === "alpine" && (
        <>
          <AlpineSky />
          <AlpineCirrus />
          <AlpineSunrise />
          <AlpinePeaks />
          <AlpineCloudSea />
        </>
      )}
    </div>
  );
};

export default AmbientEffect;
