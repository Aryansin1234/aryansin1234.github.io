import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiBriefcase, FiCopy, FiCornerDownLeft, FiFileText, FiGlobe, FiMessageCircle, FiMoon, FiSearch, FiSun } from "react-icons/fi";
import { navLinks, sideBarLeftSocials, sideBarRightMail } from "../assets/lib/data";
import { META, keyOf, projects } from "../assets/lib/projectMeta";
import { slugify } from "../assets/lib/slug";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";

type Group = "go" | "work" | "do" | "links";
type Icon = React.ComponentType<{ size?: number }>;

type Item = {
  id: string;
  group: Group;
  label: string;
  /** small right-aligned tag */
  tag: string;
  /** preview pane copy */
  detail: string;
  icon: Icon;
  image?: string;
  /** extra words that should also match the search */
  keywords?: string;
  external?: boolean;
  run: () => void;
};

const GROUPS: { id: Group; en: string; de: string; ja: string }[] = [
  { id: "go", en: "Jump to", de: "Springen zu", ja: "移動" },
  { id: "work", en: "Case studies", de: "Fallstudien", ja: "ケーススタディ" },
  { id: "do", en: "Actions", de: "Aktionen", ja: "アクション" },
  { id: "links", en: "Elsewhere", de: "Woanders", ja: "リンク" },
];

const SECTION_DETAIL: Record<string, string> = {
  "#home": "Back to the top: the fluid-ink hero.",
  "#about": "Who Aryan is, the numbers, and three working principles.",
  "#approach": "Embed, prototype, productionize, scale and hand off.",
  "#work": "CREW, Systems Notebook, FuseVault, InkDown and more.",
  "#experience": "Two STAR Scholar roles at SAP Labs India, education and research.",
  "#stack": "The tools across agentic AI, cloud and data, and where they shipped.",
  "#certifications": "AWS, Kubernetes, Terraform and Claude certifications in progress.",
  "#voices": "What people who built with Aryan say.",
  "#contact": "Write directly or send a short project brief.",
};

/* Subsequence match with a bonus for word starts and contiguous runs; 0 means no match. */
function fuzzy(query: string, target: string) {
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  if (!q) return 1;
  if (t.includes(q)) return 100 - t.indexOf(q);
  let score = 0;
  let ti = 0;
  let run = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return 0;
    run = found === ti ? run + 1 : 0;
    score += 1 + run * 2 + (found === 0 || t[found - 1] === " " ? 3 : 0);
    ti = found + 1;
  }
  return score;
}

const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const { t, toggleLanguage, language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setCursor(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(id);
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go: Item[] = navLinks.map((l) => ({
      id: l.hash,
      group: "go",
      label: t(l),
      tag: t({ en: "Section", de: "Abschnitt", ja: "セクション" }),
      detail: SECTION_DETAIL[l.hash] ?? "",
      icon: l.icon as Icon,
      run: () => navigate(`/${l.hash}`),
    }));

    const work: Item[] = projects.map((p) => {
      const meta = META[keyOf(p)];
      return {
        id: `p-${p.title}`,
        group: "work",
        label: keyOf(p),
        tag: meta?.kind.split(" · ")[0] ?? t({ en: "Case study", de: "Fallstudie", ja: "事例" }),
        detail: meta ? t(meta.line) : "",
        keywords: `${p.title} ${meta?.kind ?? ""} ${p.technologies?.map((x) => x.name).join(" ") ?? ""}`,
        icon: FiFileText,
        image: p.image,
        run: () => navigate(`/projects/${slugify(p.title)}`),
      };
    });

    const email = sideBarRightMail.link.replace("mailto:", "");
    const actions: Item[] = [
      {
        id: "theme",
        group: "do",
        label: theme === "dark" ? t({ en: "Switch to light theme", de: "Helles Design", ja: "ライトモード" }) : t({ en: "Switch to dark theme", de: "Dunkles Design", ja: "ダークモード" }),
        tag: t({ en: "Theme", de: "Design", ja: "テーマ" }),
        detail: t({ en: "Pours the other theme across the page.", de: "Gießt das andere Design über die Seite.", ja: "テーマを切り替えます。" }),
        keywords: "dark light mode appearance",
        icon: theme === "dark" ? FiSun : FiMoon,
        run: () => toggleTheme({ x: window.innerWidth / 2, y: window.innerHeight / 2 }),
      },
      {
        id: "lang",
        group: "do",
        label: t({ en: "Change language", de: "Sprache wechseln", ja: "言語を切替" }),
        tag: language,
        detail: "English · Deutsch · 日本語",
        keywords: "language english german japanese deutsch",
        icon: FiGlobe,
        run: toggleLanguage,
      },
      {
        id: "chat",
        group: "do",
        label: t({ en: "Ask the agent", de: "Den Agenten fragen", ja: "エージェントに質問" }),
        tag: "Chat",
        detail: t({ en: "Questions about Aryan's work, stack or availability.", de: "Fragen zu Aryans Arbeit, Stack oder Verfügbarkeit.", ja: "仕事・スキル・空き状況について質問できます。" }),
        keywords: "chatbot assistant help question",
        icon: FiMessageCircle,
        run: () => window.dispatchEvent(new Event("chat:open")),
      },
      {
        id: "hire",
        group: "do",
        label: t({ en: "Hiring pack", de: "Recruiting-Paket", ja: "採用資料" }),
        tag: t({ en: "One page", de: "One-Pager", ja: "1枚" }),
        detail: t({ en: "Experience, top projects, skills and contact on one printable page.", de: "Erfahrung, Top-Projekte, Skills und Kontakt auf einer druckbaren Seite.", ja: "経験・主要プロジェクト・スキル・連絡先を1枚に。" }),
        keywords: "hire recruiter job cv resume one pager print pdf",
        icon: FiBriefcase,
        run: () => navigate("/hire"),
      },
      {
        id: "resume",
        group: "do",
        label: t({ en: "Open résumé", de: "Lebenslauf öffnen", ja: "履歴書を開く" }),
        tag: "PDF",
        detail: t({ en: "Opens the PDF in a new tab.", de: "Öffnet das PDF in einem neuen Tab.", ja: "PDFを新しいタブで開きます。" }),
        keywords: "resume cv pdf download",
        icon: FiFileText,
        external: true,
        run: () => window.open("/Aryan%20Singh%20Resume.pdf", "_blank", "noopener,noreferrer"),
      },
      {
        id: "copy",
        group: "do",
        label: t({ en: "Copy email address", de: "E-Mail kopieren", ja: "メールをコピー" }),
        tag: t({ en: "Copy", de: "Kopieren", ja: "コピー" }),
        detail: email,
        keywords: "email mail contact",
        icon: FiCopy,
        run: () => {
          navigator.clipboard?.writeText(email);
          setToast(t({ en: "Email copied", de: "E-Mail kopiert", ja: "コピーしました" }));
        },
      },
    ];

    const links: Item[] = sideBarLeftSocials.map((s) => ({
      id: `s-${s.altimgname}`,
      group: "links",
      label: s.altimgname[0].toUpperCase() + s.altimgname.slice(1),
      tag: t({ en: "Opens tab", de: "Neuer Tab", ja: "新しいタブ" }),
      detail: s.link.replace(/^https?:\/\/(www\.)?|^mailto:/, ""),
      icon: s.icon as Icon,
      external: true,
      run: () => window.open(s.link, "_blank", "noopener,noreferrer"),
    }));

    return [...go, ...work, ...actions, ...links];
  }, [navigate, t, theme, toggleTheme, toggleLanguage, language]);

  const results = useMemo(() => {
    const q = query.trim();
    const scored = items
      // labels match fuzzily; tags and keywords only on a direct substring hit
      .map((it) => ({ it, s: Math.max(fuzzy(q, it.label) * 2, `${it.tag} ${it.keywords ?? ""}`.toLowerCase().includes(q.toLowerCase()) ? 40 : 0) }))
      .filter((r) => r.s > 0);
    // with a query, rank by score; without, keep the grouped order
    if (q) scored.sort((a, b) => b.s - a.s);
    return scored.map((r) => r.it);
  }, [items, query]);

  const sections = useMemo(() => {
    if (query.trim()) return [{ id: "top" as const, label: t({ en: "Best matches", de: "Treffer", ja: "検索結果" }), items: results }];
    return GROUPS.map((g) => ({ id: g.id, label: t(g), items: results.filter((r) => r.group === g.id) })).filter((g) => g.items.length);
  }, [results, query, t]);

  const flat = useMemo(() => sections.flatMap((s) => s.items), [sections]);
  const active = flat[Math.min(cursor, flat.length - 1)];

  useEffect(() => setCursor(0), [query]);
  useEffect(() => {
    // scroll only the list; scrollIntoView would also scroll the clipped panel
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(".cmdk-item.is-active");
    if (!list || !el) return;
    const top = el.offsetTop - list.offsetTop;
    if (top < list.scrollTop + 8) list.scrollTop = top - 40;
    else if (top + el.offsetHeight > list.scrollTop + list.clientHeight - 8) list.scrollTop = top + el.offsetHeight - list.clientHeight + 12;
  }, [cursor]);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 1600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const run = useCallback((it?: Item) => {
    if (!it) return;
    it.run();
    if (it.id !== "copy") setOpen(false);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (c + 1) % Math.max(flat.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => (c - 1 + flat.length) % Math.max(flat.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(active);
    }
  };

  let index = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={() => setOpen(false)}
        >
          <motion.div
            className="cmdk-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.97, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, scale: 0.98, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <div className="cmdk-search">
              <FiSearch className="cmdk-search-icon" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t({ en: "Search sections, projects, actions…", de: "Abschnitte, Projekte, Aktionen suchen…", ja: "セクション・プロジェクト・操作を検索…" })}
                aria-label="Search"
                spellCheck={false}
              />
              <button className="cmdk-esc mono" onClick={() => setOpen(false)} aria-label="Close">
                esc
              </button>
            </div>

            <div className="cmdk-body">
              <div className="cmdk-list" ref={listRef} role="listbox">
                {flat.length === 0 && (
                  <div className="cmdk-empty">
                    <p>{t({ en: "Nothing matches", de: "Keine Treffer", ja: "該当なし" })} “{query}”.</p>
                    <button className="cmdk-empty-btn" onClick={() => run(items.find((i) => i.id === "chat"))}>
                      <FiMessageCircle /> {t({ en: "Ask the agent instead", de: "Stattdessen den Agenten fragen", ja: "エージェントに聞く" })}
                    </button>
                  </div>
                )}
                {sections.map((sec) => (
                  <div className="cmdk-group" key={sec.id}>
                    <span className="cmdk-group-label mono">{sec.label}</span>
                    {sec.items.map((it) => {
                      index += 1;
                      const i = index;
                      const on = active?.id === it.id;
                      const Ico = it.icon;
                      return (
                        <button
                          key={it.id}
                          role="option"
                          aria-selected={on}
                          className={`cmdk-item ${on ? "is-active" : ""}`}
                          onMouseMove={() => cursor !== i && setCursor(i)}
                          onClick={() => run(it)}
                        >
                          {on && <motion.span layoutId="cmdk-hl" className="cmdk-hl" transition={{ type: "spring", stiffness: 520, damping: 40 }} />}
                          <span className="cmdk-ico">
                            <Ico size={15} />
                          </span>
                          <span className="cmdk-label">{it.label}</span>
                          <span className="cmdk-tag mono">{it.tag}</span>
                          {it.external ? <FiArrowUpRight className="cmdk-go" /> : <FiCornerDownLeft className="cmdk-go" />}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <aside className="cmdk-preview" aria-hidden="true">
                <AnimatePresence mode="wait">
                  {active && (
                    <motion.div
                      key={active.id}
                      className="cmdk-preview-inner"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      {active.image ? (
                        <div className="cmdk-shot">
                          <img src={active.image} alt="" />
                        </div>
                      ) : (
                        <div className="cmdk-glyph">
                          <active.icon size={30} />
                        </div>
                      )}
                      <span className="cmdk-preview-kind mono">{active.tag}</span>
                      <strong className="cmdk-preview-title">{active.label}</strong>
                      <p className="cmdk-preview-detail">{active.detail}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </aside>
            </div>

            <div className="cmdk-foot mono">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> {t({ en: "move", de: "bewegen", ja: "移動" })}
              </span>
              <span>
                <kbd>↵</kbd> {t({ en: "open", de: "öffnen", ja: "開く" })}
              </span>
              <span>
                <kbd>esc</kbd> {t({ en: "close", de: "schließen", ja: "閉じる" })}
              </span>
              <AnimatePresence>
                {toast && (
                  <motion.span className="cmdk-toast" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {toast}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="cmdk-count">
                {flat.length} {t({ en: "results", de: "Treffer", ja: "件" })}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
