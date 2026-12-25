/*
 * Site palette: Graphite & signal (electric blue + violet). It defines both themes and is
 * written as a <style> block so the CSS tokens, the fluid-ink hero, the theme wipe and the browser
 * theme colour all read from this single source.
 */

type Tones = {
  bg: string;
  bg2: string;
  surface: string;
  surface2: string;
  /** "r, g, b" of the foreground, used for hairlines */
  lineRgb: string;
  fg: string;
  fg2: string;
  fg3: string;
  accent: string;
  accentInk: string;
  accentDeep: string;
  onAccent: string;
  /** secondary colour: labels, indices, dots, progress lines */
  accent2?: string;
  accent2Ink?: string;
  nav: string;
  glass: string;
  /** fluid-ink hero: smoke + ink colours */
  inkNeutral: string;
  inkAccent: string;
};

export type Palette = { id: string; name: string; dark: Tones; light: Tones };

export type { Tones };

export const PALETTES: Palette[] = [
  {
    id: "signal",
    name: "Graphite & signal",
    dark: {
      bg: "#0c0c0d", bg2: "#111113", surface: "#17171a", surface2: "#1f1f23", lineRgb: "237, 237, 237",
      fg: "#ededed", fg2: "#a1a1a6", fg3: "#68686e",
      accent: "#7390ff", accentInk: "#8ca3ff", accentDeep: "#2f47b5", onAccent: "#07080f", accent2: "#c08bff", accent2Ink: "#cd9fff",
      nav: "rgba(18, 18, 20, 0.68)", glass: "rgba(31, 31, 35, 0.6)",
      inkNeutral: "#c9a2ff", inkAccent: "#7390ff",
    },
    light: {
      bg: "#f4f4f5", bg2: "#ebebed", surface: "#fbfbfc", surface2: "#ffffff", lineRgb: "12, 12, 14",
      fg: "#0c0c0e", fg2: "#4b4b52", fg3: "#88888f",
      accent: "#4f6ff0", accentInk: "#3352d6", accentDeep: "#3352d6", onAccent: "#ffffff", accent2: "#8a4fe0", accent2Ink: "#7a3fd0",
      nav: "rgba(251, 251, 252, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#6a3fc0", inkAccent: "#3f5fe0",
    },
  },
];

const EVENT = "palette-change";

export function getPalette(): Palette {
  return PALETTES[0];
}

export function tones(theme: "light" | "dark"): Tones {
  return getPalette()[theme];
}

const block = (sel: string, t: Tones) => `${sel} {
  --bg: ${t.bg}; --bg-2: ${t.bg2}; --surface: ${t.surface}; --surface-2: ${t.surface2};
  --line: rgba(${t.lineRgb}, ${sel.includes("dark") ? 0.08 : 0.1}); --line-2: rgba(${t.lineRgb}, ${sel.includes("dark") ? 0.16 : 0.2});
  --fg: ${t.fg}; --fg-2: ${t.fg2}; --fg-3: ${t.fg3};
  --accent: ${t.accent}; --accent-ink: ${t.accentInk}; --accent-deep: ${t.accentDeep}; --on-accent: ${t.onAccent};
  --accent-2: ${t.accent2 ?? t.accent}; --accent-2-ink: ${t.accent2Ink ?? t.accentInk};
  --nav-bg: ${t.nav}; --glass-bg: ${t.glass};
}`;

export function applyPalette(p: Palette = getPalette()) {
  let el = document.getElementById("palette-tokens") as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = "palette-tokens";
    document.head.appendChild(el);
  }
  // drop the choice saved by the old palette picker
  localStorage.removeItem("palette");
  el.textContent = `${block("html.light", p.light)}\n${block("html.dark", p.dark)}`;
  const dark = document.documentElement.classList.contains("dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", (dark ? p.dark : p.light).bg);
}


export function onPaletteChange(fn: () => void) {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}
