import { projectsData } from "./data";

export type Project = (typeof projectsData)[number];

export const META: Record<string, { kind: string; line: { en: string; de: string; ja: string }; facts?: string[] }> = {
  CREW: {
    kind: "Agentic AI · Platform",
    line: { en: "Multi-agent AI coding platform", de: "Multi-Agenten-Coding-Plattform", ja: "マルチエージェントAIコーディング基盤" },
    facts: ["6 specialised agents, in parallel", "8–12k token budget, cosine-ranked", "Human-in-the-loop gate"],
  },
  "Systems Notebook": {
    kind: "Learning · Open source",
    line: { en: "Interactive system design and agentic AI notebook", de: "Interaktives Notizbuch für System Design und agentische KI", ja: "システム設計とエージェントAIのインタラクティブノート" },
    facts: ["185 topics across 13 domains", "Playable request walkthroughs", "Offline-first PWA"],
  },
  FuseVault: {
    kind: "Systems · Security",
    line: { en: "Encrypted FUSE filesystem in C", de: "Verschlüsseltes FUSE-Dateisystem in C", ja: "C製の暗号化FUSEファイルシステム" },
    facts: ["AES-256-CBC on every write", "Argon2id + envelope keys", "Hash-chained audit log"],
  },
  InkDown: {
    kind: "Tooling · Open source",
    line: { en: "Markdown to PDF, Word, EPUB, HTML and slides", de: "Markdown zu PDF, Word, EPUB, HTML und Slides", ja: "MarkdownをPDF・Word・EPUB・HTML・スライドへ" },
    facts: ["5 output formats", "Mermaid + KaTeX", "VS Code extension"],
  },
  "Neuro Detect": {
    kind: "ML research · Published",
    line: { en: "Brain-tumour detection, published at FTNCT-06", de: "Hirntumor-Erkennung, veröffentlicht auf der FTNCT-06", ja: "脳腫瘍検出 · FTNCT-06で発表" },
    facts: ["Transfer learning (CNN)", "Published · Dec 2024", "AWS EC2 + Terraform"],
  },
  "Dev Sphere": {
    kind: "Frontend · DX",
    line: { en: "The previous chapter of this site", de: "Das vorherige Kapitel dieser Seite", ja: "このサイトの前章" },
  },
};

/* Some projects ship to a marketplace instead of a live URL */
export const marketplaceOf = (p: Project) => ("marketplaceurl" in p ? (p.marketplaceurl as string) : "");

export const ORDER = ["CREW", "Systems Notebook", "FuseVault", "InkDown", "Neuro Detect", "Dev Sphere"];
export const keyOf = (p: Project) => ORDER.find((o) => p.title.startsWith(o)) ?? p.title;
export const projects = [...projectsData].sort((a, b) => ORDER.indexOf(keyOf(a)) - ORDER.indexOf(keyOf(b)));

