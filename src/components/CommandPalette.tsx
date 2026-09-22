import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiSearch, FiSun, FiMoon, FiGlobe, FiFileText,
  FiCommand, FiArrowRight,
} from "react-icons/fi";
import { navLinks, projectsData, sideBarLeftSocials } from "../assets/lib/data";
import { slugify } from "../assets/lib/slug";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";
import { useRegion } from "../context/region-context";

/* ── Region accent palette ───────────────────────────────────────────── */
const REGION_ACCENT: Record<string, { dark: string; light: string }> = {
  default: { dark: "#ff6a3d", light: "#ea580c" },
  sakura:  { dark: "#ff4d8a", light: "#d91b5c" },
  nordic:  { dark: "#00d4c8", light: "#0d9488" },
  alpine:  { dark: "#4a9eff", light: "#2563eb" },
};

const REGION_GLOW_DARK: Record<string, string> = {
  default: "rgba(255,106,61,0.30)",
  sakura:  "rgba(255,77,138,0.30)",
  nordic:  "rgba(0,212,200,0.28)",
  alpine:  "rgba(74,158,255,0.28)",
};

const REGION_GLOW_LIGHT: Record<string, string> = {
  default: "rgba(234,88,12,0.12)",
  sakura:  "rgba(217,27,92,0.12)",
  nordic:  "rgba(13,148,136,0.10)",
  alpine:  "rgba(37,99,235,0.12)",
};

/* ── Types ───────────────────────────────────────────────────────────── */
type Group = "navigation" | "projects" | "actions" | "social";

type PaletteItem = {
  id: string;
  label: string;
  hint?: string;
  icon: React.FC<{ className?: string; size?: number }>;
  group: Group;
  run: () => void;
};

const GROUP_META: Record<Group, { label: string; de: string; en: string; ja: string }> = {
  navigation: { label: "navigation", de: "Navigation",   en: "Navigation",  ja: "ナビ"   },
  projects:   { label: "projects",   de: "Fallstudien",  en: "Case Studies", ja: "プロジェクト" },
  actions:    { label: "actions",    de: "Aktionen",     en: "Actions",      ja: "アクション" },
  social:     { label: "social",     de: "Links",        en: "Links",        ja: "リンク"  },
};

const GROUP_ORDER: Group[] = ["navigation", "projects", "actions", "social"];

/* ════════════════════════════════════════════════════════════════════ */
const CommandPalette: React.FC = () => {
  const [open, setOpen]   = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef  = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const { t, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { region } = useRegion();

  const glow   = theme === "dark"
    ? REGION_GLOW_DARK[region]  ?? REGION_GLOW_DARK.default
    : REGION_GLOW_LIGHT[region] ?? REGION_GLOW_LIGHT.default;
  const accent = (REGION_ACCENT[region] ?? REGION_ACCENT.default)[theme === "dark" ? "dark" : "light"];

  /* ── Keyboard listener ── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) { setQuery(""); setCursor(0); }
  }, [open]);

  /* ── Build items ── */
  const items = useMemo<PaletteItem[]>(() => {
    const nav: PaletteItem[] = navLinks.map((link) => ({
      id:    `section-${link.hash}`,
      label: t({ de: link.de, en: link.en, ja: link.ja }),
      hint:  t({ de: "Abschnitt", en: "Section", ja: "セクション" }),
      icon:  link.icon as React.FC<{ className?: string; size?: number }>,
      group: "navigation",
      run:   () => navigate(`/#${link.hash.slice(1)}`),
    }));

    const proj: PaletteItem[] = projectsData.map((project) => ({
      id:    `project-${project.title}`,
      label: project.title,
      hint:  t({ de: "Fallstudie", en: "Case Study", ja: "ケーススタディ" }),
      icon:  FiFileText,
      group: "projects",
      run:   () => navigate(`/projects/${slugify(project.title)}`),
    }));

    const social: PaletteItem[] = sideBarLeftSocials.map((s) => ({
      id:    `social-${s.altimgname}`,
      label: s.altimgname[0].toUpperCase() + s.altimgname.slice(1),
      hint:  t({ de: "Öffnen", en: "Open link", ja: "開く" }),
      icon:  s.icon as React.FC<{ className?: string; size?: number }>,
      group: "social",
      run:   () => window.open(s.link, "_blank", "noopener,noreferrer"),
    }));

    const actions: PaletteItem[] = [
      {
        id:    "action-theme",
        label: theme === "dark"
          ? t({ de: "Helles Design", en: "Light mode", ja: "ライトモード" })
          : t({ de: "Dunkles Design", en: "Dark mode", ja: "ダークモード" }),
        hint:  t({ de: "Design", en: "Theme", ja: "テーマ" }),
        icon:  theme === "dark" ? FiSun : FiMoon,
        group: "actions",
        run:   toggleTheme,
      },
      {
        id:    "action-language",
        label: t({ de: "Sprache wechseln", en: "Cycle language (EN / DE / JA)", ja: "言語を切替" }),
        hint:  t({ de: "Sprache", en: "Language", ja: "言語" }),
        icon:  FiGlobe,
        group: "actions",
        run:   toggleLanguage,
      },
      {
        id:    "action-resume",
        label: t({ de: "Lebenslauf öffnen", en: "Open résumé", ja: "履歴書を開く" }),
        hint:  "PDF",
        icon:  FiFileText,
        group: "actions",
        run:   () => window.open("/Aryan Singh Resume.pdf", "_blank", "noopener,noreferrer"),
      },
    ];

    return [...nav, ...proj, ...actions, ...social];
  }, [navigate, t, theme, toggleTheme, toggleLanguage]);

  /* ── Filter + group ── */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? items.filter((item) =>
          item.label.toLowerCase().includes(q) || item.hint?.toLowerCase().includes(q)
        )
      : items;
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<Group, PaletteItem[]>();
    GROUP_ORDER.forEach((g) => {
      const grp = filtered.filter((item) => item.group === g);
      if (grp.length) map.set(g, grp);
    });
    return map;
  }, [filtered]);

  /* Flat list for cursor navigation */
  const flatFiltered = useMemo(() => {
    const out: PaletteItem[] = [];
    GROUP_ORDER.forEach((g) => { const grp = grouped.get(g); if (grp) out.push(...grp); });
    return out;
  }, [grouped]);

  /* ── Keyboard navigation inside modal ── */
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, flatFiltered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter" && flatFiltered[cursor]) {
      flatFiltered[cursor].run();
      setOpen(false);
    }
  }, [flatFiltered, cursor]);

  /* Scroll focused item into view */
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-cursor="true"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  /* Reset cursor on filter change */
  useEffect(() => { setCursor(0); }, [query]);

  const runItem = (item: PaletteItem) => { item.run(); setOpen(false); };

  /* ── Flat index map for cursor ── */
  let flatIdx = 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[10000] flex items-start justify-center pt-[10vh] px-6"
          style={{
            background:     theme === "dark" ? "rgba(0,0,0,0.65)" : "rgba(15,15,30,0.35)",
            backdropFilter: "blur(6px)",
          }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            key="cmdk-panel"
            initial={{ opacity: 0, scale: 0.92, y: -24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="w-full max-w-[58rem] rounded-2xl overflow-hidden"
            style={{
              background:  theme === "dark"
                ? "rgba(15, 18, 32, 0.96)"
                : "rgba(255, 255, 255, 0.98)",
              border:      `1px solid ${theme === "dark" ? `${accent}28` : `${accent}30`}`,
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow: theme === "dark"
                ? `0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px ${accent}20, 0 0 60px ${glow}`
                : `0 8px 40px rgba(0,0,0,0.10), 0 0 0 1px ${accent}22, 0 0 40px ${glow}`,
            }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            {/* ── Search bar ── */}
            <div
              className="flex items-center gap-4 px-6 py-4"
              style={{
                borderBottom: `1px solid ${theme === "dark" ? `${accent}20` : `${accent}18`}`,
              }}
            >
              <FiSearch className="shrink-0" size={18} style={{ color: accent }} />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t({ de: "Befehl oder Suche…", en: "Search or run a command…", ja: "コマンドを入力…" })}
                className="!m-0 !p-0 flex-1 bg-transparent border-none text-xl cmdk-input"
                style={{
                  outline:          "none",
                  boxShadow:        "none",
                  color:            theme === "dark" ? "#f0eeff" : "#1a1a2e",
                  caretColor:       accent,
                }}
              />
              {/* ⌘K badge */}
              <span
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-mono shrink-0 select-none"
                style={{
                  background: theme === "dark" ? `${accent}18` : `${accent}12`,
                  border:     `1px solid ${accent}35`,
                  color:      accent,
                }}
              >
                <FiCommand size={11} /> K
              </span>
            </div>

            {/* ── Results ── */}
            <div ref={listRef} className="max-h-[55vh] overflow-y-auto py-2">
              {flatFiltered.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-14" style={{ color: theme === "dark" ? "#a8a8c8" : "#6b6b8a" }}>
                  <FiSearch size={28} className="opacity-40" />
                  <p className="!m-0 text-lg">
                    {t({ de: "Keine Ergebnisse", en: "No results found", ja: "結果がありません" })}
                  </p>
                </div>
              ) : (
                Array.from(grouped.entries()).map(([groupKey, groupItems]) => {
                  const meta = GROUP_META[groupKey];
                  return (
                    <div key={groupKey}>
                      {/* Group label */}
                      <div className="px-5 pt-4 pb-1">
                        <span
                          className="text-xs font-mono uppercase tracking-widest"
                          style={{ color: accent, opacity: theme === "dark" ? 0.65 : 0.75 }}
                        >
                          {t({ de: meta.de, en: meta.en, ja: meta.ja })}
                        </span>
                      </div>

                      {/* Items */}
                      {groupItems.map((item) => {
                        const myIdx = flatIdx++;
                        const isActive = cursor === myIdx;
                        const Icon = item.icon;
                        const textPrimary   = theme === "dark" ? "#f0eeff" : "#1a1a2e";
                        const textSecondary = theme === "dark" ? "#a8a8c8" : "#4a4a6a";
                        return (
                          <motion.button
                            key={item.id}
                            data-cursor={isActive ? "true" : undefined}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18, delay: Math.min(myIdx, 12) * 0.015 }}
                            onClick={() => runItem(item)}
                            onMouseEnter={() => setCursor(myIdx)}
                            className="w-full flex items-center gap-4 px-5 py-3 text-left transition-all relative"
                            style={{
                              background:  isActive
                                ? theme === "dark" ? `${accent}18` : `${accent}10`
                                : "transparent",
                              borderLeft:  isActive ? `2px solid ${accent}` : "2px solid transparent",
                            }}
                          >
                            {/* Icon bubble */}
                            <div
                              className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                              style={{
                                background: isActive
                                  ? `${accent}22`
                                  : theme === "dark" ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
                                color: isActive ? accent : textSecondary,
                              }}
                            >
                              <Icon size={16} />
                            </div>

                            <span
                              className="flex-1 text-lg transition-colors"
                              style={{ color: isActive ? textPrimary : textSecondary }}
                            >
                              {item.label}
                            </span>

                            {item.hint && (
                              <span
                                className="text-xs font-mono px-2 py-0.5 rounded-md shrink-0"
                                style={{
                                  background: theme === "dark" ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
                                  color:      textSecondary,
                                }}
                              >
                                {item.hint}
                              </span>
                            )}

                            {isActive && (
                              <FiArrowRight size={14} style={{ color: accent }} className="shrink-0 ml-1" />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* ── Footer hint ── */}
            <div
              className="flex items-center gap-5 px-5 py-3 border-t text-xs font-mono"
              style={{
                borderColor: theme === "dark" ? `${accent}18` : `${accent}15`,
                color:       theme === "dark" ? "#a8a8c8" : "#6b6b8a",
              }}
            >
              {[
                { keys: ["↑", "↓"], label: t({ de: "navigieren", en: "navigate", ja: "移動" }) },
                { keys: ["↵"],      label: t({ de: "auswählen", en: "select",   ja: "選択" }) },
                { keys: ["Esc"],    label: t({ de: "schließen", en: "close",    ja: "閉じる" }) },
              ].map(({ keys, label }) => (
                <span key={label} className="flex items-center gap-1">
                  {keys.map((k) => (
                    <kbd
                      key={k}
                      className="px-1.5 py-0.5 rounded"
                      style={{
                        background: theme === "dark" ? `${accent}18` : `${accent}10`,
                        border:     `1px solid ${accent}30`,
                        color:      accent,
                      }}
                    >
                      {k}
                    </kbd>
                  ))}
                  <span className="ml-1 opacity-60">{label}</span>
                </span>
              ))}
              <span className="ml-auto opacity-40">
                {flatFiltered.length} {t({ de: "Ergebnisse", en: "results", ja: "件" })}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
