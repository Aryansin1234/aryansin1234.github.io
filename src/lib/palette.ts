/*
 * Site palette: Aurora (mint-teal + violet). It defines both themes and is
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
    id: "aurora",
    name: "Aurora",
    dark: {
      bg: "#090e10", bg2: "#0d1416", surface: "#121b1e", surface2: "#182428", lineRgb: "226, 240, 238",
      fg: "#e8f1ef", fg2: "#9db0ad", fg3: "#62746f",
      accent: "#5fe0c0", accentInk: "#6ee6c8", accentDeep: "#13624f", onAccent: "#071210", accent2: "#a48bff", accent2Ink: "#b29dff",
      nav: "rgba(13, 20, 22, 0.68)", glass: "rgba(24, 36, 40, 0.6)",
      inkNeutral: "#a48bff", inkAccent: "#5fe0c0",
    },
    light: {
      bg: "#f1f5f4", bg2: "#e6edeb", surface: "#f9fbfb", surface2: "#ffffff", lineRgb: "10, 22, 20",
      fg: "#0b1614", fg2: "#45534f", fg3: "#7f8c89",
      accent: "#0e9479", accentInk: "#0b7d67", accentDeep: "#0b7d67", onAccent: "#ffffff", accent2: "#6a4fd8", accent2Ink: "#5a3fc8",
      nav: "rgba(249, 251, 251, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#5a3fc8", inkAccent: "#0f9e82",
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
