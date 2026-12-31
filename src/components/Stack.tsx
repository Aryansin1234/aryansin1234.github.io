import React, { useRef, useState } from "react";
import { skillsDataAI, skillsDataWeb, skillsDataDesign } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";
import { SectionHead, useReveal } from "./ui/primitives";

type Skill = { title: string; icon: string | readonly string[] };
type GroupId = "all" | "ai" | "cloud" | "data";

const GROUPS: { id: Exclude<GroupId, "all">; title: { en: string; de: string; ja: string }; skills: readonly Skill[] }[] = [
  { id: "ai", title: { en: "Agentic AI", de: "Agentic AI", ja: "エージェントAI" }, skills: skillsDataAI[0].skills },
  { id: "cloud", title: { en: "Cloud & Platform", de: "Cloud & Plattform", ja: "クラウド & 基盤" }, skills: skillsDataWeb[0].skills },
  { id: "data", title: { en: "Data & Tooling", de: "Daten & Tools", ja: "データ & ツール" }, skills: skillsDataDesign[0].skills },
];

/* Where each tool has actually been shipped (from the experience & project data). */
const SHIPPED: Record<string, string[]> = {
  LangGraph: ["CREW", "AgentX"],
  LangChain: ["RAG sessions"],
  ChromaDB: ["CREW"],
  Mem0: ["CREW"],
  FastAPI: ["CREW"],
  Claude: ["CREW", "Claude Code sessions"],
  Kubernetes: ["Vibeathon", "Techingo", "Neuro Detect"],
  Istio: ["Vibeathon"],
  Docker: ["FuseVault", "Neuro Detect"],
  Terraform: ["Neuro Detect"],
  AWS: ["Neuro Detect"],
  Python: ["CREW", "Neuro Detect"],
  Bash: ["FuseVault", "Neuro Detect"],
  Linux: ["FuseVault"],
  Redis: ["Techingo"],
  Git: ["Daily driver"],
  GitHub: ["Daily driver"],
  VSCode: ["Daily driver"],
};

const ALSO = [
  "Java",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "C",
  "GCP",
  "SAP BTP · Cloud Foundry & Kyma",
  "AWS · EC2, S3, Lambda, RDS, IAM",
  "RAG",
  "OpenAI",
  "Google Gemini",
  "OAuth 2.0 / JWT",
  "RBAC",
  "mTLS",
  "WebSockets",
  "Firebase Genkit",
  "Postman",
];

const iconFor = (s: Skill, theme: string) => (typeof s.icon === "string" ? s.icon : theme === "dark" ? s.icon[1] : s.icon[0]);

const Stack: React.FC = () => {
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<GroupId>("all");
  useReveal(ref, [language]);

  const all = GROUPS.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.id })));
  const tabs: { id: GroupId; label: string; count: number }[] = [
    { id: "all", label: t({ en: "Everything", de: "Alles", ja: "すべて" }), count: all.length },
    ...GROUPS.map((g) => ({ id: g.id as GroupId, label: t(g.title), count: g.skills.length })),
  ];
  const tabIdx = tabs.findIndex((x) => x.id === filter);

  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="stack" ref={ref} className="section stack">
      <div className="wrap">
        <SectionHead
          index="05"
          label={t({ en: "Stack", de: "Stack", ja: "スキル" })}
          title={t({ en: "A generalist's *toolkit.*", de: "Das *Werkzeug* eines Generalisten.", ja: "ジェネラリストの*道具箱*" })}
          aside={
            <p>
              {t({
                en: "I don't stay in one layer, and I keep picking up whatever's new. Filter by layer; the dot marks tools I've shipped to production, and hovering a tool shows where.",
                de: "Ich bleibe nicht in einer Schicht und lerne ständig Neues dazu. Nach Schicht filtern; der Punkt markiert Tools, die ich in Produktion gebracht habe, beim Hovern steht, wo.",
                ja: "一つの層に留まらず、新しい技術を常に取り入れています。層で絞り込めます。点は本番に投入したツールで、ホバーすると導入先が表示されます。",
              })}
            </p>
          }
        />

        <div className="stack-bar" data-reveal>
          <div className="stack-tabs" role="tablist" style={{ ["--i" as string]: tabIdx, ["--n" as string]: tabs.length }}>
            <span className="stack-tab-thumb" aria-hidden="true" />
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={filter === tab.id}
                className={`stack-tab ${filter === tab.id ? "is-active" : ""}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
                <span className="mono stack-tab-count">{tab.count}</span>
              </button>
            ))}
          </div>
          <span className="mono stack-legend">
            <span className="stack-legend-dot" /> {t({ en: "Shipped to production", de: "In Produktion", ja: "本番投入済み" })}
          </span>
        </div>

        <ul className={`stack-grid ${filter !== "all" ? "is-filtered" : ""}`} onPointerMove={onMove} data-reveal>
          {all.map((s) => {
            const shipped = SHIPPED[s.title];
            const isProd = shipped && !["Daily driver", "CCA-F in progress"].includes(shipped[0]);
            const on = filter === "all" || filter === s.group;
            return (
              <li key={s.title} className={`tool ${on ? "is-on" : "is-off"}`}>
                <div className="tool-top">
                  <span className="tool-plate">
                    <img src={iconFor(s, theme)} alt="" loading="lazy" />
                  </span>
                  {isProd && <span className="tool-prod" title="Shipped to production" />}
                </div>
                <span className="tool-name">{s.title}</span>
                <span className="mono tool-group">{t(GROUPS.find((g) => g.id === s.group)!.title)}</span>
                <span className="tool-reveal">
                  <span className="mono tool-reveal-k">
                    {isProd
                      ? t({ en: "Shipped in", de: "Eingesetzt in", ja: "導入先" })
                      : shipped
                        ? t({ en: "Used as", de: "Genutzt als", ja: "用途" })
                        : t({ en: "Experience", de: "Erfahrung", ja: "経験" })}
                  </span>
                  <span className="tool-chips">
                    {(shipped ?? [t({ en: "Hands-on", de: "Praxis", ja: "実務経験" })]).map((x) => (
                      <i key={x}>{x}</i>
                    ))}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="stack-also" data-reveal>
          <span className="mono stack-also-label">{t({ en: "Also fluent in", de: "Außerdem", ja: "その他" })}</span>
          <div className="stack-also-viewport">
            <div className="stack-also-track">
              {[0, 1].map((dup) => (
                <span className="stack-also-group" key={dup} aria-hidden={dup === 1}>
                  {ALSO.map((a) => (
                    <span key={a + dup}>{a}</span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stack;
