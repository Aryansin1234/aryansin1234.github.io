/*
 * Colour palettes. Each one defines both themes; the active palette is written as a
 * <style> block so the CSS tokens, the fluid-ink hero, the theme wipe and the browser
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
    id: "gold",
    name: "Original gold",
    dark: {
      bg: "#0a0b0c", bg2: "#0f1112", surface: "#131517", surface2: "#181a1d", lineRgb: "237, 235, 230",
      fg: "#edebe6", fg2: "#a3a6ab", fg3: "#6b6f75",
      accent: "#d6b47a", accentInk: "#d6b47a", accentDeep: "#7a5c28", onAccent: "#0a0b0c",
      nav: "rgba(15, 17, 18, 0.66)", glass: "rgba(24, 26, 29, 0.6)",
      inkNeutral: "#d9d6cf", inkAccent: "#d6b47a",
    },
    light: {
      bg: "#efece6", bg2: "#e7e3db", surface: "#f6f4f0", surface2: "#ffffff", lineRgb: "12, 13, 14",
      fg: "#0c0d0e", fg2: "#474a4f", fg3: "#84878d",
      accent: "#d6b47a", accentInk: "#8a6a2f", accentDeep: "#8a6a2f", onAccent: "#0c0d0e",
      nav: "rgba(246, 244, 240, 0.72)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#15171a", inkAccent: "#9c7a3c",
    },
  },
  {
    id: "noir",
    name: "Warm noir",
    dark: {
      bg: "#0e0d0b", bg2: "#13120f", surface: "#1a1815", surface2: "#221f1b", lineRgb: "240, 235, 226",
      fg: "#f0ebe2", fg2: "#aca495", fg3: "#766f63",
      accent: "#dcb36c", accentInk: "#e0b977", accentDeep: "#7a5a22", onAccent: "#0e0d0b", accent2: "#c98a6b", accent2Ink: "#d6987b",
      nav: "rgba(22, 20, 17, 0.68)", glass: "rgba(34, 31, 27, 0.6)",
      inkNeutral: "#d6a68e", inkAccent: "#dcb36c",
    },
    light: {
      bg: "#f3efe7", bg2: "#ebe5da", surface: "#faf7f1", surface2: "#ffffff", lineRgb: "20, 18, 15",
      fg: "#14120f", fg2: "#554f45", fg3: "#8c8578",
      accent: "#cfa258", accentInk: "#7a5a22", accentDeep: "#7a5a22", onAccent: "#14120f", accent2: "#b0674a", accent2Ink: "#9a5236",
      nav: "rgba(250, 247, 241, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#7a4a34", inkAccent: "#9a7230",
    },
  },
  {
    id: "ember",
    name: "Ink & ember",
    dark: {
      bg: "#0b0d12", bg2: "#0f121a", surface: "#141821", surface2: "#1b2030", lineRgb: "230, 234, 242",
      fg: "#eef0f4", fg2: "#9ba3b4", fg3: "#626b7d",
      accent: "#e8804f", accentInk: "#ef9064", accentDeep: "#8a3d1c", onAccent: "#0b0d12", accent2: "#7aa2ff", accent2Ink: "#8fb1ff",
      nav: "rgba(16, 19, 27, 0.68)", glass: "rgba(27, 32, 48, 0.6)",
      inkNeutral: "#9fb8ff", inkAccent: "#e8804f",
    },
    light: {
      bg: "#f2f3f6", bg2: "#e8eaf0", surface: "#fafbfc", surface2: "#ffffff", lineRgb: "11, 13, 18",
      fg: "#0d1018", fg2: "#4a5163", fg3: "#858c9c",
      accent: "#e8804f", accentInk: "#b0491a", accentDeep: "#b0491a", onAccent: "#0d1018", accent2: "#3d63d6", accent2Ink: "#2f52c0",
      nav: "rgba(250, 251, 252, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#2f4fa8", inkAccent: "#c25a28",
    },
  },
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
  {
    id: "oxblood",
    name: "Bone & oxblood",
    dark: {
      bg: "#0f0d0c", bg2: "#141110", surface: "#1b1716", surface2: "#231e1c", lineRgb: "242, 234, 226",
      fg: "#f2eae2", fg2: "#ad9f95", fg3: "#76695f",
      accent: "#d65a4e", accentInk: "#e27064", accentDeep: "#7a2620", onAccent: "#0f0d0c", accent2: "#d9b37a", accent2Ink: "#e0be88",
      nav: "rgba(23, 20, 19, 0.68)", glass: "rgba(35, 30, 28, 0.6)",
      inkNeutral: "#e0c08e", inkAccent: "#d65a4e",
    },
    light: {
      bg: "#f4efe6", bg2: "#ece5d9", surface: "#faf6ef", surface2: "#ffffff", lineRgb: "20, 18, 16",
      fg: "#141210", fg2: "#574d45", fg3: "#8f847a",
      accent: "#8e2f2a", accentInk: "#8e2f2a", accentDeep: "#8e2f2a", onAccent: "#f8f2ea", accent2: "#9a7230", accent2Ink: "#8a6526",
      nav: "rgba(250, 246, 239, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#7a5a26", inkAccent: "#8e2f2a",
    },
  },
  {
    id: "aurora",
    name: "Aurora",
    dark: {
      bg: "#090e10", bg2: "#0d1416", surface: "#121b1e", surface2: "#182428", lineRgb: "226, 240, 238",
      fg: "#e8f1ef", fg2: "#9db0ad", fg3: "#62746f",
      accent: "#5fe0c0", accentInk: "#6ee6c8", accentDeep: "#13624f", onAccent: "#071210",
      accent2: "#a48bff", accent2Ink: "#b29dff",
      nav: "rgba(13, 20, 22, 0.68)", glass: "rgba(24, 36, 40, 0.6)",
      inkNeutral: "#a48bff", inkAccent: "#5fe0c0",
    },
    light: {
      bg: "#f1f5f4", bg2: "#e6edeb", surface: "#f9fbfb", surface2: "#ffffff", lineRgb: "10, 22, 20",
      fg: "#0b1614", fg2: "#45534f", fg3: "#7f8c89",
      accent: "#15a487", accentInk: "#0b7d67", accentDeep: "#0b7d67", onAccent: "#ffffff",
      accent2: "#6a4fd8", accent2Ink: "#5a3fc8",
      nav: "rgba(249, 251, 251, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#5a3fc8", inkAccent: "#0f9e82",
    },
  },
  {
    id: "dusk",
    name: "Dusk",
    dark: {
      bg: "#100c16", bg2: "#15101d", surface: "#1b1525", surface2: "#241c31", lineRgb: "240, 232, 246",
      fg: "#f3edf6", fg2: "#ab9fb6", fg3: "#73677e",
      accent: "#ff7a5c", accentInk: "#ff8b70", accentDeep: "#8a2f1c", onAccent: "#140b0a",
      accent2: "#b7a3ff", accent2Ink: "#c3b2ff",
      nav: "rgba(21, 16, 29, 0.68)", glass: "rgba(36, 28, 49, 0.6)",
      inkNeutral: "#b7a3ff", inkAccent: "#ff7a5c",
    },
    light: {
      bg: "#f6f2f4", bg2: "#eee7eb", surface: "#fcf9fa", surface2: "#ffffff", lineRgb: "22, 14, 26",
      fg: "#170f1c", fg2: "#55495d", fg3: "#8d8194",
      accent: "#ec5f40", accentInk: "#b8402a", accentDeep: "#b8402a", onAccent: "#ffffff",
      accent2: "#6c55c9", accent2Ink: "#5c45b9",
      nav: "rgba(252, 249, 250, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#5c45b9", inkAccent: "#e2553a",
    },
  },
  {
    id: "ocean",
    name: "Ocean & sand",
    dark: {
      bg: "#08111d", bg2: "#0c1624", surface: "#111d2e", surface2: "#17263a", lineRgb: "226, 234, 245",
      fg: "#edf2f8", fg2: "#9aa9bc", fg3: "#5f6f84",
      accent: "#e6c38c", accentInk: "#ebcb98", accentDeep: "#7d5c26", onAccent: "#08111d",
      accent2: "#6fc3ff", accent2Ink: "#86ccff",
      nav: "rgba(12, 22, 36, 0.68)", glass: "rgba(23, 38, 58, 0.6)",
      inkNeutral: "#6fc3ff", inkAccent: "#e6c38c",
    },
    light: {
      bg: "#f2f1ec", bg2: "#e8e6de", surface: "#faf9f5", surface2: "#ffffff", lineRgb: "10, 20, 34",
      fg: "#0b1626", fg2: "#475468", fg3: "#828c9a",
      accent: "#d1a965", accentInk: "#85632a", accentDeep: "#85632a", onAccent: "#0b1626",
      accent2: "#1f7fc4", accent2Ink: "#16679f",
      nav: "rgba(250, 249, 245, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#16679f", inkAccent: "#b08a45",
    },
  },
  {
    id: "forest",
    name: "Forest & brass",
    dark: {
      bg: "#0b100d", bg2: "#0f1511", surface: "#151c17", surface2: "#1c251e", lineRgb: "230, 238, 230",
      fg: "#eef2ea", fg2: "#a2ad9f", fg3: "#687466",
      accent: "#d4a85a", accentInk: "#dcb46a", accentDeep: "#6e5120", onAccent: "#0b100d",
      accent2: "#8fc4a0", accent2Ink: "#9fd0ae",
      nav: "rgba(15, 21, 17, 0.68)", glass: "rgba(28, 37, 30, 0.6)",
      inkNeutral: "#8fc4a0", inkAccent: "#d4a85a",
    },
    light: {
      bg: "#f1f2ec", bg2: "#e6e8df", surface: "#f9faf6", surface2: "#ffffff", lineRgb: "14, 22, 16",
      fg: "#101812", fg2: "#4b5649", fg3: "#848d81",
      accent: "#c0913f", accentInk: "#7b5a1f", accentDeep: "#7b5a1f", onAccent: "#101812",
      accent2: "#3f7d57", accent2Ink: "#2f6a46",
      nav: "rgba(249, 250, 246, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#2f6a46", inkAccent: "#a87a2e",
    },
  },
  {
    id: "pulse",
    name: "Magenta & cyan",
    dark: {
      bg: "#0b0b0e", bg2: "#101014", surface: "#16161b", surface2: "#1e1e25", lineRgb: "236, 236, 242",
      fg: "#efeff4", fg2: "#a2a2ae", fg3: "#676774",
      accent: "#ff5fa2", accentInk: "#ff74b0", accentDeep: "#8a1f4f", onAccent: "#12060b",
      accent2: "#49d6ea", accent2Ink: "#62dcee",
      nav: "rgba(16, 16, 20, 0.68)", glass: "rgba(30, 30, 37, 0.6)",
      inkNeutral: "#49d6ea", inkAccent: "#ff5fa2",
    },
    light: {
      bg: "#f5f4f7", bg2: "#ebeaef", surface: "#fbfbfc", surface2: "#ffffff", lineRgb: "14, 14, 20",
      fg: "#0e0e14", fg2: "#4c4c58", fg3: "#878793",
      accent: "#e0408a", accentInk: "#b82a6a", accentDeep: "#b82a6a", onAccent: "#ffffff",
      accent2: "#0b8fa6", accent2Ink: "#087a8e",
      nav: "rgba(251, 251, 252, 0.74)", glass: "rgba(255, 255, 255, 0.55)",
      inkNeutral: "#087a8e", inkAccent: "#d63a80",
    },
  },
];

const KEY = "palette";
const EVENT = "palette-change";

export function getPalette(): Palette {
  const id = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
  return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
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
  el.textContent = `${block("html.light", p.light)}\n${block("html.dark", p.dark)}`;
  const dark = document.documentElement.classList.contains("dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", (dark ? p.dark : p.light).bg);
}

export function setPalette(id: string) {
  localStorage.setItem(KEY, id);
  applyPalette();
  window.dispatchEvent(new Event(EVENT));
}

export function onPaletteChange(fn: () => void) {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}
