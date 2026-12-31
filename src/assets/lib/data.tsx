import javascripticon from "../../assets/icons/javascripticon.svg";
import reacticon from "../../assets/icons/reacticon.svg";
import nodejsicon from "../../assets/icons/nodejsicon.svg";
import mongodbicon from "../../assets/icons/mongoicon.svg";
import axiosicon from "../../assets/icons/axiosicon.svg";
import neurodetectimage from "../../assets/img/neurodetect.webp";
import DevSphere from "../../assets/img/Dev Sphere.jpeg";
import fusevaultimage from "../../assets/img/Fusevault.png";
import inkdownimage from "../../assets/img/InkDown.png";
import crewcover from "../../assets/img/crew-cover.svg";
import systemsnotebookimage from "../../assets/img/systems-notebook.jpg";
import nextjsiconwhite from "../../assets/icons/nextjsiconwhite.svg";
import profilepicture from "../img/profile.jpg";
import caricon from "../../assets/icons/car-icon.svg";
import travelicon from "../../assets/icons/travel-icon.svg";
import hardwareicon from "../../assets/icons/hardware-icon.svg";
import pythonicon from "../../assets/icons/pythonicon.svg";
import linuxicon from "../../assets/icons/linuxicon.svg";
import giticon from "../../assets/icons/giticon.svg";
import githubicon from "../../assets/icons/githubicon.svg";
import githubiconwhite from "../../assets/icons/githubiconwhite.svg";
import grafanaicon from "../../assets/icons/grafanaicon.svg";
import vscodeicon from "../../assets/icons/vscodeicon.svg";
import awsicon from "../../assets/icons/awsicon.svg";
import dockericon from "../../assets/icons/dockericon.svg";
import k8icon from "../../assets/icons/k8icon.svg";
import argocdicon from "../../assets/icons/argocdicon.svg"
import terraformicon from "../../assets/icons/terraformicon.svg";
import ansibleicon from "../../assets/icons/ansibleicon.svg"; 
import ansibleiconwhite from "../../assets/icons/ansibleiconwhite.svg";
import typescripticon from "../../assets/icons/typescripticon.svg";
import vaulticon from "../../assets/icons/vaulticon.svg";
import vaultlighticon from "../../assets/icons/vaultlighticon.svg";
import pulumiicon from "../../assets/icons/pulumi-on-white.svg"
import bashicon from "../../assets/icons/bashicon.svg";
import golangicon from "../../assets/icons/golangicon.svg";
import awsiconwhite from "../../assets/icons/awsiconwhite.svg";
import redisicon from "../../assets/icons/redisicon.svg";
import mysqlicon from "../../assets/icons/mysqlicon.svg";
import jenkinsicon from "../../assets/icons/jenkins1icon.svg";
import vitejsicon from "../../assets/icons/vitejsicon.svg";
import tailwindcssicon from  "../../assets/icons/tailwindicon.svg";
import framermotionicon from  "../../assets/icons/framermotionicon.svg";
import Emailjsicon from  "../../assets/icons/Emailjsicon.svg";
import Eslinticon from  "../../assets/icons/eslinticon.svg";
import cicon from "../../assets/icons/C.svg";
import expressiconwhite from "../../assets/icons/expressiconwhite.svg";
import puppeteericon from "../../assets/icons/puppeteericon.svg";
import langchainicon from "../../assets/icons/langchain-icon.svg";
import langgraphicon from "../../assets/icons/langgraph-light-icon.svg";
import langgraphdarkicon from "../../assets/icons/langgraph-dark-icon.png";
import claudeicon from "../../assets/icons/claude-icon.svg";
import mem0icon from "../../assets/icons/mem0-icon.png";
import chromadbicon from "../../assets/icons/Chromadb-icon.svg";
import fastapiicon from "../../assets/icons/fastapiicon.svg";
import istioicon from "../../assets/icons/istio-icon.svg";
import Prometheusicon from "../../assets/icons/Prometheusicon.svg";


import { GoHome, GoPerson, GoMail, GoStack, GoProject, GoBriefcase, GoStar, GoRocket } from "react-icons/go";
import { FiAward } from "react-icons/fi";
import { FiGithub, FiLink, FiLinkedin, FiMail, FiFileText } from "react-icons/fi";

export const headerIntroData = {
  title: {
    de: "Hi, ich bin Aryan",
    en: "Hi, I'm Aryan",
    ja: "こんにちは、Aryanです",
  },
  subtitle: {
    de: "Agentic AI & Cloud Engineer",
    en: "Agentic AI & Cloud Engineer",
    ja: "エージェントAI & クラウドエンジニア",
  },
  description: {
    de: "Ich bin Aryan Singh, STAR Scholar bei SAP Labs India und M.Tech-Student (Software Engineering) an der BITS Pilani. Ich baue Produktionssysteme an der Schnittstelle von Cloud-Infrastruktur und Agentic AI – mit Praxis in Multi-Cloud (AWS, GCP, SAP BTP Cloud Foundry & Kyma), Kubernetes und CI/CD sowie wachsender Tiefe in LangGraph-Multi-Agenten-Orchestrierung, RAG und LLM-Systemen. Heute im AI Learning Enablement Team, wo ich Teams RAG, Joule und Claude Code näherbringe und die Tools dahinter baue. Ich gehe über oberflächliche Tool-Nutzung hinaus – vom verschlüsselten Dateisystem in C bis zur Kubernetes-nativen Sicherheitshärtung.",
    en: "I'm Aryan Singh, STAR Scholar at SAP Labs India and an M.Tech (Software Engineering) student at BITS Pilani. I build production systems at the intersection of cloud infrastructure and agentic AI, with hands-on multi-cloud experience (AWS, GCP, SAP BTP Cloud Foundry & Kyma), Kubernetes and CI/CD, and growing depth in LangGraph multi-agent orchestration, RAG and LLM systems. Today I'm on the AI Learning Enablement team, teaching internal teams RAG, Joule and Claude Code and building the tools behind it. I go beyond surface-level tool usage, from writing an encrypted filesystem in C to designing Kubernetes-native security hardening.",
    ja: "SAP Labs IndiaのSTARスカラーで、BITSピラニのM.Tech（ソフトウェア工学）在学中のAryan Singhです。クラウド基盤とエージェントAIの交差点で本番システムを構築しています。マルチクラウド（AWS、GCP、SAP BTP Cloud Foundry & Kyma）、Kubernetes、CI/CDの実務経験に加え、LangGraphによるマルチエージェント、RAG、LLMシステムを深めています。現在はAIラーニング推進チームで、RAG・Joule・Claude Codeを社内に教え、その裏側のツールを作っています。C言語の暗号化ファイルシステムからKubernetesネイティブのセキュリティ強化まで、表面的なツール利用を超えて理解します。",
  },

  buttons: [
    {
      name: "Contact",
      label: {
        de: "Kontaktiere mich",
        en: "Contact me",
        ja: "お問い合わせ",
      },
      icon: FiMail,
      color: "main-btn",
    },
    {
      name: "Resume",
      label: {
        de: "Mein Lebenslauf",
        en: "My Resume",
        ja: "履歴書",
      },
      icon: FiFileText,
      color: "secondary-btn",
    },
  ],
  profilepicture: profilepicture,
} as const;

export const projectsData = [
  {
    title: "InkDown",
    description:
      "Open-Source-Engine, die Markdown in produktionsreife PDFs, Word-Dokumente, EPUB-E-Books, eigenständiges HTML und Reveal.js-Slides umwandelt – mit vollem Mermaid-Diagramm- und KaTeX-Mathe-Rendering. Ausgeliefert als lokale Web-App, CLI, REST-Microservice und VS-Code-Erweiterung, alles zu 100 % lokal und ohne Telemetrie.",
    description_EN:
      "An open-source engine that converts Markdown into production-quality PDFs, Word documents, EPUB e-books, self-contained HTML and Reveal.js slide decks, with full Mermaid diagram and KaTeX math rendering. Shipped as a local web app, CLI, REST microservice and VS Code extension, all running 100% locally with no telemetry.",
    description_JA:
      "MarkdownをPDF、Word、EPUB電子書籍、単体HTML、Reveal.jsスライドへ変換するオープンソースエンジン。MermaidとKaTeXを完全サポート。ローカルWebアプリ、CLI、RESTマイクロサービス、VS Code拡張として提供し、すべて100%ローカル・テレメトリなしで動作。",
    technologies: [
      { name: "TypeScript", icon: typescripticon },
      { name: "Node.js", icon: nodejsicon },
      { name: "Express", icon: expressiconwhite },
      { name: "Puppeteer", icon: puppeteericon },
      { name: "JavaScript", icon: javascripticon },
    ],
    image: inkdownimage,
    deploymenturl: "",
    marketplaceurl: "https://marketplace.visualstudio.com/items?itemName=inkdown.inkdown-vscode",
    githuburl: "https://github.com/Aryansin1234/InkDown",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#FF4757",
    },
  },
  {
    title: "FuseVault",
    description:
      "Ein FUSE-basiertes verschlüsseltes Dateisystem, von Grund auf in C gebaut: Jede Datei wird beim Schreiben transparent mit AES-256-CBC verschlüsselt, mit Argon2id-Schlüsselableitung und einem Envelope-Encryption-Modell im Stil von AWS KMS. Ein SHA-256-hash-verkettetes Audit-Log erkennt Manipulationen, und mlock()/OPENSSL_cleanse() sorgen dafür, dass Schlüssel nie im Swap landen.",
    description_EN:
      "A FUSE-based encrypted filesystem built from scratch in C that transparently AES-256-CBC encrypts every file on write, using Argon2id key derivation and an AWS KMS-style envelope encryption model. A SHA-256 hash-chained audit log detects tampering, and mlock()/OPENSSL_cleanse() keep encryption keys out of swap memory.",
    description_JA:
      "C言語でゼロから構築したFUSEベースの暗号化ファイルシステム。書き込み時に全ファイルをAES-256-CBCで透過的に暗号化し、Argon2idによる鍵導出とAWS KMS風のエンベロープ暗号化を採用。SHA-256ハッシュチェーンの監査ログで改ざんを検知し、mlock()/OPENSSL_cleanse()で鍵がスワップに残らないようにしています。",
    technologies: [
      { name: "C", icon: cicon },
      { name: "Bash", icon: bashicon },
      { name: "Docker", icon: dockericon },
      { name: "Linux", icon: linuxicon },
    ],
    image: fusevaultimage,
    deploymenturl: "",
    githuburl: "https://github.com/Aryansin1234/FuseVault",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#00D7FF",
    },
  },
  {
    title: "Neuro Detect",
    description:
      "Veröffentlichtes Forschungsprojekt: ein Deep-Learning-Modell zur Hirntumorerkennung mit Transfer Learning, integriert in ein webbasiertes MRT-Analysetool. Dockerisiert und auf AWS EC2 bereitgestellt, mit Terraform und Bash für die automatisierte Provisionierung. Vorgestellt auf der FTNCT-06 (Dezember 2024).",
    description_EN:
      "A published research project: a deep-learning model for brain tumour detection using transfer learning, integrated into a web-based MRI analysis tool. Dockerised and deployed on AWS EC2, with Terraform and Bash for automated provisioning. Presented at FTNCT-06 in December 2024.",
    description_JA:
      "論文として発表した研究プロジェクト。転移学習による脳腫瘍検出のディープラーニングモデルを、WebベースのMRI解析ツールに統合。Docker化してAWS EC2にデプロイし、TerraformとBashでプロビジョニングを自動化。2024年12月のFTNCT-06で発表。",
    technologies: [
      { name: "Python", icon: pythonicon },
      { name: "Docker", icon: dockericon },
      { name: "Terraform", icon: terraformicon },
      { name: "AWS", icon: awsiconwhite },
      { name: "Bash", icon: bashicon },
      { name: "JavaScript", icon: javascripticon },
    ],
    image: neurodetectimage,
    deploymenturl: "https://neurodetect.devopsjourney.tech/",
    githuburl: "https://github.com/Aryansin1234/Brain-Tumor-Detection-Application",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#70B9BE",
    },
  },
  {
    title: "Dev Sphere",
    description:
      "Ein modernes React 18-Portfolio, erstellt mit TypeScript, Vite und Tailwind CSS. Es bietet flüssige Framer Motion-Animationen, responsives Design, Theme-Umschaltung, Mehrsprachenunterstützung und EmailJS-Kontaktintegration. Optimiert mit ESLint, modularer Architektur und GZIP-Komprimierung für produktionsreife Leistung.",
    description_EN:
      "A modern React 18 portfolio built with TypeScript, Vite, and Tailwind CSS. Features smooth Framer Motion animations, responsive design, theme switching, multi-language support, and EmailJS contact integration. Optimized with ESLint, modular architecture, and gzip compression for production-ready performance.",
    description_JA:
      "TypeScript、Vite、Tailwind CSSで構築したReact 18製モダンポートフォリオ。Framer Motionによるスムーズアニメーション、レスポンシブデザイン、テーマ切替、多言語対応、EmailJSコンタクト機能を実装。ESLintとgzip圧縮でプロダクション品質に最適化。",
    technologies: [
      { name: "React", icon: reacticon },
      { name: "Typescript", icon: typescripticon },
      { name: "Vitejs", icon: vitejsicon },
      { name: "NodeJS", icon: nodejsicon },
      { name: "TailwindCSS", icon: tailwindcssicon },
      { name: "Framer Motion", icon: framermotionicon },
      { name: "Axios", icon: axiosicon },
      { name: "EmailJs", icon: Emailjsicon },
      { name: "Eslint", icon: Eslinticon },
    ],
    image: DevSphere,
    deploymenturl: "https://creative-portfolio-bay.vercel.app/",
    githuburl:
      "",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#FFD5BD",
    },
  },
  {
    title: "CREW — Multi-Agent AI Coding Platform",
    description:
      "Eine selbst gehostete Multi-Agenten-Coding-Plattform: Ein LangGraph-basierter ORACLE-Routing-Layer verteilt Aufgaben an 6 spezialisierte Agenten (Architect, Backend, Security, DevOps, QA, UI), die parallel mit Echtzeit-Token-Streaming laufen. Ein ChromaDB-Wissensgraph liefert Codebase-Kontext mit 8k–12k-Token-Budget und Cosine-Ranking, Mem0 gibt den Agenten ein Langzeitgedächtnis, und ein Human-in-the-Loop-Gate prüft alles, bevor Code GitHub erreicht.",
    description_EN:
      "A self-hosted multi-agent coding platform. A LangGraph-based ORACLE routing layer dispatches tasks across 6 specialised agents (Architect, Backend, Security, DevOps, QA, UI) running in parallel with real-time token streaming. A ChromaDB knowledge graph serves codebase context with an 8k–12k token budget and cosine-ranked selection, Mem0 gives the agents long-term memory, and a human-in-the-loop approval gate checks everything before code reaches GitHub.",
    description_JA:
      "セルフホスト型のマルチエージェント・コーディング基盤。LangGraphベースのORACLEルーティング層が6つの専門エージェント（Architect、Backend、Security、DevOps、QA、UI）にタスクを分配し、リアルタイムのトークンストリーミングで並列実行。ChromaDBの知識グラフが8k〜12kトークン予算とコサイン類似度で文脈を選び、Mem0が長期記憶を担い、GitHubに届く前に人間の承認ゲートを通します。",
    technologies: [
      { name: "Python", icon: pythonicon },
      { name: "FastAPI", icon: fastapiicon },
      { name: "LangGraph", icon: langgraphicon },
      { name: "ChromaDB", icon: chromadbicon },
      { name: "Claude", icon: claudeicon },
      { name: "Mem0", icon: mem0icon },
      { name: "Next.js", icon: nextjsiconwhite },
    ],
    image: crewcover,
    deploymenturl: "",
    githuburl: "https://github.com/Aryansin1234",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#9daaf2",
    },
  },
  {
    title: "Systems Notebook",
    description:
      "Ein interaktives, offline-fähiges Notizbuch für System Design, KI- und agentische Systeme, HLD, LLD, Deployment und Interview-Vorbereitung: 185 Themen in 13 Bereichen, jeweils mit Live-Mermaid-Diagrammen, abspielbaren Schritt-für-Schritt-Request-Walkthroughs, Vergleichstabellen und echten Interview-Folgefragen. Dazu 11 Lernpfade, ein Karteikarten-Drill und Live-Simulatoren (Load Balancer, Hash Ring, Token Bucket, CAP, Cache-Eviction, Sharding), installierbar als PWA.",
    description_EN:
      "An interactive, offline-first notebook for system design, AI and agentic systems, HLD, LLD, deployment and interview prep: 185 topics across 13 domains, each with live Mermaid diagrams, playable hop-by-hop request walkthroughs, comparison tables and the follow-up questions interviewers actually ask. Adds 11 learning paths, a flashcard drill and live simulators (load balancer, hash ring, token bucket, CAP, cache eviction, sharding), all installable as a PWA.",
    description_JA:
      "システム設計、AI・エージェントシステム、HLD、LLD、デプロイ、面接対策のためのインタラクティブでオフラインファーストなノートブック。13分野185トピックそれぞれに、ライブMermaid図、ホップごとに再生できるリクエストのウォークスルー、比較表、実際の面接で聞かれるフォローアップ質問を収録。11の学習パス、フラッシュカード、ライブシミュレーター（ロードバランサー、ハッシュリング、トークンバケット、CAP、キャッシュ追い出し、シャーディング）も備え、PWAとしてインストール可能。",
    technologies: [
      { name: "React", icon: reacticon },
      { name: "Vitejs", icon: vitejsicon },
      { name: "JavaScript", icon: javascripticon },
      { name: "NodeJS", icon: nodejsicon },
      { name: "GitHub Actions", icon: githubiconwhite },
    ],
    image: systemsnotebookimage,
    deploymenturl: "https://aryansin1234.github.io/systems-notebook/",
    githuburl: "https://github.com/Aryansin1234/systems-notebook",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#F26B3A",
    },
  },
] as const;

export const liveTickerData = {
  content: {
    de: "Weitere Projekte auf Github",
    en: "More Projects on Github",
    ja: "Githubでもっとプロジェクトを見る",
  },
} as const;

export const skillsDataWeb = [
  {
    skillsTitle: "DevOps Stack",
    skillsTitle_JA: "DevOpsスタック",
    skills: [
      { title: "AWS",        hash: "#AWS",        icon: [awsicon, awsiconwhite], color: ["#387EB8", "#FFFFFF"] },
      { title: "Docker",     hash: "#Docker",     icon: dockericon, color: "#1572B6" },
      { title: "Kubernetes", hash: "#Kubernetes", icon: k8icon,     color: "#326CE5" },
      { title: "Istio",      hash: "#Istio",      icon: istioicon,  color: "#466BB0" },
      { title: "Terraform",  hash: "#Terraform",  icon: terraformicon, color: "#6042EA" },
      { title: "Pulumi",     hash: "#Pulumi",     icon: pulumiicon, color: "#6025EA" },
      { title: "Ansible",    hash: "#Ansible",    icon: [ansibleicon, ansibleiconwhite], color: ["#000000", "#FFFFFF"] },
      { title: "Jenkins",    hash: "#Jenkins",    icon: jenkinsicon, color: "#D24939" },
      { title: "Argo CD",    hash: "#ArgoCD",     icon: argocdicon, color: "#E52E2E" },
      { title: "Grafana",    hash: "#Grafana",    icon: grafanaicon, color: "#F9C800" },
      { title: "Prometheus", hash: "#Prometheus", icon: Prometheusicon, color: "#E64A19" },
      { title: "Vault",      hash: "#Vault",      icon: [vaulticon, vaultlighticon], color: ["#000000", "#ffd814"] },
      { title: "Linux",      hash: "#Linux",      icon: linuxicon,  color: "#F9C800" },
      { title: "Bash",       hash: "#Bash",       icon: bashicon,   color: "#4FC08D" },
      { title: "Python",     hash: "#Python",     icon: pythonicon, color: "#387EB8" },
      { title: "Golang",     hash: "#Golang",     icon: golangicon, color: "#00ADD8" },
    ],
  },
] as const;

export const skillsDataDesign = [
  {
    skillsTitle: "Databases & DevTools",
    skillsTitle_JA: "データベース & 開発ツール",
    skills: [
      { title: "Mysql",
        hash: "#Mysql",
        icon: mysqlicon,
        color: "#E48E00"
      },
      {
        title: "MongoDB",
        hash: "#MongoDB",
        icon: mongodbicon,
        color: "#4FC08D",
      },
      { title: "Redis",
        hash: "#Redis",
        icon: redisicon,
        color: "#b71c1c"
      },
      {
        title: "Git",
        hash: "#Git",
        icon: giticon,
        color: "#F34F29",
      },
      {
        title: "GitHub",
        hash: "#GitHub",
        icon: [githubicon, githubiconwhite],
        color: ["#181717", "#FFFFFF"],
      },
      {
        title: "VSCode",
        hash: "#VSCode",
        icon: vscodeicon,
        color: "#007ACC",
      },
    ],
  },
] as const;

export const skillsDataCMS = [] as const;

export const skillsDataAI = [
  {
    skillsTitle: "Agentic AI",
    skillsTitle_JA: "エージェントAI",
    skills: [
      {
        title: "LangChain",
        hash: "#LangChain",
        icon: langchainicon,
        color: "#00C853",
      },
      {
        title: "LangGraph",
        hash: "#LangGraph",
        icon: [langgraphicon, langgraphdarkicon],
        color: "#52B788",
      },
      {
        title: "FastAPI",
        hash: "#FastAPI",
        icon: fastapiicon,
        color: "#009688",
      },
      {
        title: "ChromaDB",
        hash: "#ChromaDB",
        icon: chromadbicon,
        color: "#FF6D00",
      },
      {
        title: "Claude",
        hash: "#Claude",
        icon: claudeicon,
        color: "#D97757",
        tag: "Anthropic",
      },
      {
        title: "Mem0",
        hash: "#Mem0",
        icon: mem0icon,
        color: "#7C3AED",
        tag: "Agent Memory",
      },
    ],
  },
] as const;


export const navLinks = [
  { de: "Start",       en: "Home",           ja: "ホーム",         hash: "#home",           icon: GoHome,      nav: false },
  { de: "Über mich",   en: "About",          ja: "自己紹介",       hash: "#about",          icon: GoPerson,    nav: true },
  { de: "Ansatz",      en: "Approach",       ja: "アプローチ",     hash: "#approach",       icon: GoRocket,    nav: true },
  { de: "Projekte",    en: "Work",           ja: "プロジェクト",   hash: "#work",           icon: GoProject,   nav: true },
  { de: "Erfahrung",   en: "Experience",     ja: "経験",           hash: "#experience",     icon: GoBriefcase, nav: true },
  { de: "Stack",       en: "Stack",          ja: "スキル",         hash: "#stack",          icon: GoStack,     nav: true },
  { de: "Zertifikate", en: "Certifications", ja: "資格",           hash: "#certifications", icon: FiAward,     nav: false },
  { de: "Stimmen",     en: "Voices",         ja: "フィードバック", hash: "#voices",         icon: GoStar,      nav: false },
  { de: "Kontakt",     en: "Contact",        ja: "お問い合わせ",   hash: "#contact",        icon: GoMail,      nav: true },
] as const;

export const FooterLinks: never[] = [];

export const sideBarRightMail = {
  link: "mailto:aryansin2468@gmail.com",
  text: "aryansin2468@gmail.com",
} as const;

export const sideBarLeftSocials = [
  {
    link: "https://www.linkedin.com/in/aryansingh1312",
    icon: FiLinkedin,
    altimgname: "linkedin",
  },
  {
    link: "https://github.com/Aryansin1234",
    icon: FiGithub,
    altimgname: "github",
  },
  {
    link: "mailto:aryansin2468@gmail.com",
    icon: FiMail,
    altimgname: "mail",
  },
] as const;

export const quotesData = [
  {
    de: '"Es ist überhaupt nicht wichtig, es beim ersten Mal richtig zu machen. Es ist entscheidend, es beim letzten Mal richtig zu machen."',
    en: `"It's not at all important to get it right the first time. It's vitally important to get it right the last time."`,
    ja: `「最初から正しくやることはさほど重要ではない。最後に正しくやることこそが肝心だ。」`,
    author: "Andrew Hunt",
  },
  {
    de: '"Cloud trägt, DevOps beschleunigt, KI denkt. Die Zukunft wird auf allen dreien ausgeliefert."',
    en: `"Cloud carries, DevOps accelerates, AI thinks. The future ships on all three."`,
    ja: `「クラウドが運び、DevOpsが加速し、AIが考える。未来はその三つの上に届く。」`,
  },
] as const;

// Re-export from feedbackData.tsx
export { feedbackData } from "./feedbackData";

export const techStackData = {
  title: "Fähigkeiten",
  title_EN: "Skills",
  title_JA: "スキル",
  description: "Meine technischen Fähigkeiten",
  description_EN: "My technical skills",
  description_JA: "私の技術スキル",
};

export const experienceData = {
  title: "Erfahrung",
  title_EN: "Experience",
  title_JA: "職務経験",
  description: "Meine Berufserfahrung",
  description_EN: "My Professional Experience",
  description_JA: "私の職務経験",
};

export const aboutMeData = {
  title: "Über mich",
  title_EN: "About me",
  title_JA: "自己紹介",
  description: "Ein paar Codeschnippsel über mich",
  description_EN: "A few code snippets about me",
  description_JA: "私についてのコードスニペット",
  paragraphs_DE: [
    {
      title: "Erst das Problem, dann der Stack",
      description: "Ich fange bei den Menschen an, die das Problem spüren, und bei dem, was „fertig“ für sie bedeutet. Die Tools kommen danach, und braucht das Problem ein neues, arbeite ich bis Freitag produktiv damit.",
      icon: hardwareicon,
    },
    {
      title: "Lernen mit Absicht",
      description: "DevOps, KI, Security, Cloud: Ich nehme mir jeden Tag Zeit, eine Ebene tiefer zu gehen. Gerade sind das ein M.Tech an der BITS Pilani und Zertifizierungen in AWS, Kubernetes und Terraform.",
      icon: travelicon,
    },
    {
      title: "Abseits der Tastatur",
      description: "Musik, Gaming, Reisen und eine stetig wachsende Liste neugieriger Dinge, die ich als Nächstes lernen will. Die meisten neuen Ideen kommen mir abseits des Bildschirms.",
      icon: caricon,
    },
  ],
  paragraphs_EN: [
    {
      title: "Problem first, stack second",
      description: "I start with the people who feel the pain and what ‘done’ means to them. The tools come after, and if the problem needs a new one, I'll be productive with it by Friday.",
      icon: hardwareicon,
    },
    {
      title: "Learning on purpose",
      description: "DevOps, AI, security, cloud: I make time every day to go a layer deeper. Right now that's an M.Tech at BITS Pilani and certifications in AWS, Kubernetes and Terraform.",
      icon: travelicon,
    },
    {
      title: "Off the keyboard",
      description: "Music, gaming, travel and a running list of curious things to learn next. Most of my new ideas turn up away from the screen.",
      icon: caricon,
    },
  ],
  paragraphs_JA: [
    {
      title: "課題が先、技術は後",
      description: "まず課題を抱える人たちと、彼らにとっての「完成」から始めます。ツールはその後。課題が新しいツールを必要とするなら、金曜までには使いこなします。",
      icon: hardwareicon,
    },
    {
      title: "意図して学び続ける",
      description: "DevOps、AI、セキュリティ、クラウド。毎日時間をとって一段深く学んでいます。今はBITS PilaniでのM.Techと、AWS・Kubernetes・Terraformの認定資格に取り組んでいます。",
      icon: travelicon,
    },
    {
      title: "キーボードを離れて",
      description: "音楽、ゲーム、旅行、そして次に学びたい好奇心のリスト。新しいアイデアの多くは画面を離れたときに生まれます。",
      icon: caricon,
    },
  ],
};


export const contactData = {
  title: {
    de: "Kontakt",
    en: "Contact",
    ja: "お問い合わせ",
  },
  description: {
    de: "Schreib mir eine Nachricht und ich melde mich bei dir.",
    en: "Write me a message and I will get back to you.",
    ja: "メッセージをお送りください。折り返しご連絡いたします。",
  },
  inputfields: [
    {
      name: "user_name",
      placeholder: { de: "Dein Name", en: "Your Name", ja: "お名前" },
      type: "text",
      validation: { de: "Bitte gebe deinen Namen ein", en: "Please fill in your name", ja: "お名前を入力してください" },
      pattern: "{2}",
    },
    {
      name: "user_email",
      placeholder: { de: "Deine E-Mail Adresse", en: "Your E-Mail", ja: "メールアドレス" },
      type: "email",
      validation: { de: "Bitte gebe deine Email ein", en: "Please fill in your email", ja: "メールアドレスを入力してください" },
      pattern: "[@]{4}",
    },
    {
      name: "subject",
      placeholder: { de: "Deine Betreff", en: "Your Subject", ja: "件名" },
      type: "text",
      validation: { de: "Bitte gebe einen Betreff ein", en: "Please fill in your subject", ja: "件名を入力してください" },
      pattern: "{10}",
    },
  ],
  textarea: {
    placeholder: { de: "Deine Nachricht", en: "Your Message", ja: "メッセージ" },
    name: "message",
    rows: 10,
    validation: { de: "Bitte gebe deine Nachricht ein", en: "Please fill in your message", ja: "メッセージを入力してください" },
    pattern: "{10}",
  },
  button: {
    value: { de: "Absenden", en: "Send", ja: "送信" },
  },
  icon: FiMail,
  iconcolor: "#FFFFFF",
  colors: { main: "main-btn", second: "secondary-btn", icon: "white" },
  privacyOptIn: {
    checkbox: {
      de: "Ich stimme zu, dass Aryan meine personenbezogenen Daten (Name und E-Mail-Adresse) verwenden darf, um mit mir Kontakt aufzunehmen.",
      en: "I agree that Aryan may use my personal data (name and e-mail address) to contact me.",
      ja: "Aryanが私の個人データ（氏名・メールアドレス）を連絡目的で使用することに同意します。",
    },
    description: {
      de: "Durch Übermittlung dieser Anfrage bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben",
      en: "By submitting this request, you acknowledge that you have read the Private Policy",
      ja: "送信することで、プライバシーポリシーを読んだことを確認します",
    },
  },
} as const;

export const toastMessages = {
  loadingProject: {
    de: "🦄 Die Live Demo wird gleich geöffnet. Server werden gestartet...",
    en: "🦄 The live demo will open shortly. Starting servers...",
    ja: "🦄 ライブデモをまもなく開きます。サーバーを起動中...",
  },
  successEmailSent: {
    de: "🦄 Vielen Dank für deine Email. Ich werde mich schnellstmöglich bei dir melden",
    en: "🦄 Thank you for your email. I will get back to you as soon as possible",
    ja: "🦄 メールありがとうございます。できるだけ早くご返信いたします。",
  },
  failedEmailSent: {
    de: "🦄 Leider hat der Versand deiner Email nicht geklappt. Bitte versuche es später noch einmal",
    en: "🦄 Unfortunately the sending of your email did not work. Please try again later",
    ja: "🦄 メールの送信に失敗しました。後ほど再度お試しください。",
  },
  failedValidationName: {
    de: "Bitte gebe deinen Namen ein",
    en: "Please fill in your name",
    ja: "お名前を入力してください",
  },
} as const;

export const buttonLabels = {
  language: {
    de: "DE",
    en: "EN",
  },
} as const;

export const directionStyles: Record<string, React.CSSProperties> = {
  "outer-right-to-inner-left": {
    marginRight: "4rem",
  },
  "outer-left-to-inner-right": {
    marginLeft: "4rem",
    transform: "scaleX(-1)",
  },
  "inner-right-to-middle": {
    width: "100%",
    transform: "scaleY(1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  "inner-left-to-middle": {
    width: "100%",
    transform: "scaleX(-1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  "middle-to-inner-right": {
    width: "100%",
    transform: "scale(1,-1)",
  },
  "middle-to-inner-left": {
    width: "100%",
    transform: "scale(-1,-1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  middle: {
    width: "100%",
    transform: "scaleX(-1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
};

export const heightStyles: Record<string, { heights: [string, string] }> = {
  small: {
    heights: ["25rem", "15rem"],
  },
  middle: {
    heights: ["35rem", "25rem"],
  },
  large: {
    heights: ["45rem", "35rem"],
  },
  extraLarge: {
    heights: ["55rem", "45rem"],
  },
};

export const spaceStyles: Record<string, React.CSSProperties> = {
  "outer-right-to-inner-left": {
    marginTop: "-6rem",
    width: "100%",
  },
  "outer-left-to-inner-right": {
    marginTop: "-6rem",
    width: "100%",
  },
  "inner-right-to-middle": {
    marginTop: "-20rem",
    width: "50%",
    zIndex: "-10",
  },
  "inner-left-to-middle": {
    marginTop: "-10rem",
    width: "50%",
    zIndex: "-10",
  },
  "middle-to-inner-right": {
    width: "75%",
  },
  "middle-to-inner-left": {
    marginTop: "-2.5rem",
    width: "50%",
  },
  middle: {
    marginTop: "-2.5rem",
    width: "0%",
    display: "none",
  },
};

export const widthStyles: Record<string, { widths: [string, string] }> = {
  "outer-right-to-inner-left": {
    widths: ["74.45%", "74.45%"],
  },
  "outer-left-to-inner-right": {
    widths: ["75%", "75%"],
  },
  "inner-right-to-middle": {
    widths: ["50.1%", "49%"],
  },
  "inner-left-to-middle": {
    widths: ["50.1%", "49%"],
  },
  "middle-to-inner-right": {
    widths: ["33.4%", "50.03%"],
  },
  "middle-to-inner-left": {
    widths: ["50.1%", "49%"],
  },
  middle: {
    widths: ["0%", "0%"],
  },
};
