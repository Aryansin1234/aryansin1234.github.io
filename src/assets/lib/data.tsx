import htmlicon from "../../assets/icons/htmlicon.svg";
import cssicon from "../../assets/icons/cssicon.svg";
import javascripticon from "../../assets/icons/javascripticon.svg";
import reacticon from "../../assets/icons/reacticon.svg";
import nodejsicon from "../../assets/icons/nodejsicon.svg";
import mongodbicon from "../../assets/icons/mongoicon.svg";
import axiosicon from "../../assets/icons/axiosicon.svg";
import neurodetectimage from "../../assets/img/neurodetect.webp";
import DevSphere from "../../assets/img/Dev Sphere.jpeg";
import fusevaultimage from "../../assets/img/Fusevault.png";
import inkdownimage from "../../assets/img/InkDown.png";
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


import { GoHome, GoPerson, GoMail, GoStack, GoProject, GoBriefcase, GoStar } from "react-icons/go";
import { FiAward } from "react-icons/fi";
import { FiGithub, FiLink, FiLinkedin, FiMail, FiFileText } from "react-icons/fi";
import Imprint from "../../components/Imprint";
import Privacy from "../../components/Privacy";

export const headerIntroData = {
  title: {
    de: "Hi, ich bin Aryan",
    en: "Hi, I'm Aryan",
    ja: "こんにちは、Aryanです",
  },
  subtitle: {
    de: "DevOps & Agentic AI Engineer",
    en: "DevOps & Agentic AI Engineer",
    ja: "DevOps & エージェントAIエンジニア",
  },
  description: {
    de: "Ich bin Aryan Singh, STAR Scholar bei SAP Labs India und M.Tech-Student an der BITS Pilani. Ich baue produktionsreife Systeme an der Schnittstelle von Cloud-Infrastruktur und Agentic AI — von LangGraph-basierten Multi-Agenten-Plattformen bis hin zu Kubernetes-nativen Deployments auf SAP BTP. Ich gehe über oberflächliche Tool-Nutzung hinaus und verstehe Systeme auf fundamentaler Ebene.",
    en: "I'm Aryan Singh, STAR Scholar at SAP Labs India and M.Tech student at BITS Pilani. I build production systems at the intersection of cloud infrastructure and agentic AI — from LangGraph-based multi-agent platforms to Kubernetes-native deployments on SAP BTP. I go beyond surface-level tool usage to understand systems at a fundamental level.",
    ja: "SAP Labs IndiaのSTARスカラーであり、BITSピラニのM.Tech生のAryan Singhです。クラウドインフラとエージェントAIの交差点でプロダクションシステムを構築しています。LangGraphベースのマルチエージェントプラットフォームからSAP BTP上のKubernetesネイティブデプロイまで、表面的なツール利用を超えてシステムを根本から理解します。",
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
      "Entwicklung eines selbst gehosteten Markdown-zu-Dokument-Konverters mit einer zweistufigen Pipeline: ein remark-AST-basierter Smart Analyzer normalisiert Überschriftenhierarchien, erkennt ASCII-Art und fügt Seitenumbrüche ein — anschließend rendert Puppeteer pixel-perfekte PDFs via Headless Chrome und Pandoc generiert native Word-Dokumente mit echten Überschrift-Stilen. Vollständig lokale Ausführung mit REST-API, CLI und Live-Preview-Web-UI.",
    description_EN:
      "Built a self-hosted Markdown-to-document converter with a two-stage pipeline: a remark AST-based Smart Analyzer normalizes heading hierarchy, detects ASCII art, and inserts page breaks — then Puppeteer renders pixel-perfect PDFs via headless Chrome while Pandoc generates native Word documents with real heading styles. Fully local execution with a REST API, CLI, and live-preview web UI.",
    description_JA:
      "remark ASTベースのスマートアナライザーが見出し階層を正規化しASCIIアートを検出する2段パイプラインを持つ自己ホスト型Markdownドキュメント変換ツールを構築。PuppeteerによるヘッドレスChromeでのPDF生成とPandocによるWordドキュメント生成を実現。REST API、CLI、ライブプレビューWebUI付き。",
    technologies: [
      { name: "Node.js", icon: nodejsicon },
      { name: "Express", icon: expressiconwhite },
      { name: "JavaScript", icon: javascripticon },
      { name: "Puppeteer", icon: puppeteericon },
    ],
    image: inkdownimage,
    deploymenturl: "",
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
      "Entwicklung eines verschlüsselten FUSE-Dateisystems in C mit transparenter AES-256-CBC-Verschlüsselung pro Datei und Argon2id-Schlüsselableitung. Implementierung einer manipulationssicheren SHA-256-Hash-Chain-Audit-Log, sicherer Speicherverwaltung mit mlock() und OPENSSL_cleanse() sowie einer interaktiven TUI mit Echtzeit-Animationen, die vollständig in Docker containerisiert ist.",
    description_EN:
      "Built a custom encrypted FUSE filesystem in C with transparent per-file AES-256-CBC envelope encryption and Argon2id key derivation. Implemented a tamper-evident SHA-256 hash-chained audit log, secure memory management with mlock() and OPENSSL_cleanse(), and an interactive animated TUI — fully containerized in Docker.",
    description_JA:
      "C言語でカスタム暗号化FUSEファイルシステムを構築。ファイルごとのAES-256-CBC暗号化とArgon2idキー導出を実装。改ざん検知SHA-256ハッシュチェーン監査ログ、mlock()とOPENSSL_cleanse()によるセキュアメモリ管理、インタラクティブTUIをDocker上に完全コンテナ化。",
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
      "Entwicklung einer Dockerized Flask-Anwendung zur Hirntumorerkennung mit EfficientNetB3 und Bereitstellung auf einer Cloud-Plattform mit Kubernetes für skalierbares Containermanagement. Automatisierte Infrastrukturbereitstellung mit Terraform und Einrichtung einer Jenkins CI/CD-Pipeline für eine nahtlose Bereitstellung.",
    description_EN:
      "Developed a Dockerized Flask application for brain tumor detection using EfficientNetB3 and deployed it on a cloud platform with Kubernetes for scalable container management. Automated infrastructure provisioning with Terraform and set up a Jenkins CI/CD pipeline for seamless deployment.",
    description_JA:
      "EfficientNetB3を使用した脳腫瘍検出のDockerized Flaskアプリを開発し、Kubernetesでスケーラブルなコンテナ管理を実現。Terraformでインフラ自動化、JenkinsによるCI/CDパイプラインを構築してクラウドにデプロイ。",
    technologies: [
      { name: "Html", icon: htmlicon },
      { name: "CSS", icon: cssicon },
      { name: "JavaScript", icon: javascripticon },
      { name: "Bash", icon: bashicon},
      { name: "AWS", icon: awsiconwhite },
      { name: "Terraform", icon: terraformicon },
      { name: "Jenkins", icon: jenkinsicon },
      { name: "Docker", icon: dockericon },
      { name: "Python", icon: pythonicon },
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
      "Entwicklung einer selbst gehosteten Multi-Agenten-Coding-Plattform mit einem LangGraph-basierten ORACLE-Routing-Layer, der Aufgaben an 6 spezialisierte Agenten (Architect, Backend, Security, DevOps, QA, UI) mit Echtzeit-Token-Streaming verteilt. ChromaDB-basierter semantischer Wissensgraph für Codebase-Retrieval mit 8k–12k-Token-Budget-Engine, Langzeitgedächtnis (Mem0) und einem Human-in-the-Loop-Approval-Gate vor jedem GitHub-Push.",
    description_EN:
      "Built a self-hosted multi-agent coding platform with a LangGraph-based ORACLE routing layer dispatching tasks across 6 specialized agents (Architect, Backend, Security, DevOps, QA, UI) with real-time token streaming. ChromaDB semantic knowledge graph for codebase retrieval with an 8k–12k token budget engine, long-term agent memory via Mem0, and a human-in-the-loop approval gate before any code reaches GitHub.",
    description_JA:
      "LangGraphベースのORACLEルーティングレイヤーで6つの専門エージェント（Architect、Backend、Security、DevOps、QA、UI）にタスクをリアルタイムトークンストリーミングで分配する自己ホスト型マルチエージェントコーディングプラットフォームを構築。ChromaDBセマンティック知識グラフ、8k〜12kトークン予算エンジン、Mem0による長期エージェントメモリ、GitHubプッシュ前のHuman-in-the-Loopゲートを実装。",
    technologies: [
      { name: "Python", icon: pythonicon },
      { name: "FastAPI", icon: expressiconwhite },
      { name: "Next.js", icon: nextjsiconwhite },
      { name: "TypeScript", icon: typescripticon },
      { name: "MongoDB", icon: mongodbicon },
      { name: "Redis", icon: redisicon },
    ],
    image: fusevaultimage,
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
  { de: "Startseite",  en: "Home",           ja: "ホーム",       hash: "#home",          icon: GoHome },
  { de: "Fähigkeiten", en: "Skills",          ja: "スキル",       hash: "#skills",        icon: GoStack },
  { de: "Projekte",    en: "Projects",        ja: "プロジェクト", hash: "#projects",      icon: GoProject },
  { de: "Über mich",   en: "About me",        ja: "自己紹介",     hash: "#about-me",      icon: GoPerson },
  { de: "Erfahrung",   en: "Experience",      ja: "経験",         hash: "#experience",    icon: GoBriefcase },
  { de: "Zertifikate", en: "Certifications",  ja: "資格",         hash: "#certifications",icon: FiAward },
  { de: "Rückmeldung", en: "Feedback",        ja: "フィードバック",hash: "#feedback",     icon: GoStar },
  { de: "Kontakt",     en: "Contact",         ja: "お問い合わせ", hash: "#contact",       icon: GoMail },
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
      title: "Meine Freizeit-Leidenschaften",
      description: "Wenn ich nicht code, verbringe ich meine Zeit gerne mit Musik hören, Gaming, Reisen und dem Erkunden neuer Technologien. Diese vielfältigen Interessen halten meinen Geist frisch und inspiriert für neue kreative Lösungen.",
      icon: caricon,
    },
    {
      title: "Meine technologischen Ziele",
      description: "Mein Lebensziel ist es, in der Technologiebranche stets auf dem neuesten Stand zu bleiben – sei es in DevOps, KI, Sicherheit oder Cloud-Computing. Ich strebe danach, mich kontinuierlich mit Themen zu beschäftigen, die meine Begeisterung und Motivation fördern.",
      icon: hardwareicon,
    },
    {
      title: "Kontinuierliches Lernen als Lebensprinzip",
      description: "Ich glaube fest daran, dass Wachstum durch ständiges Lernen entsteht. Jeden Tag widme ich Zeit dem Erwerb neuer Fähigkeiten oder der Vertiefung bestehender Kenntnisse. Diese Lernreise ist nicht nur beruflich wertvoll, sondern bereichert auch mein persönliches Leben.",
      icon: travelicon,
    },
  ],
  paragraphs_EN: [
    {
      title: "My Leisure Passions",
      description: "When I'm not coding, I love listening to music, gaming, traveling, and learning about emerging technologies and curious stuff. These diverse interests keep my mind fresh and inspired for new creative solutions.",
      icon: caricon,
    },
    {
      title: "My Tech Goals",
      description: "My goal in life is to keep myself updated in the tech field, whether in DevOps, AI, Security, or Cloud. I want to keep engaging myself in areas that drive my willingness and motivation.",
      icon: hardwareicon,
    },
    {
      title: "Continuous Learning as a Life Principle",
      description: "I firmly believe that growth comes through constant learning. Each day, I dedicate time to acquiring new skills or deepening existing knowledge. This journey of learning is not only valuable professionally but enriches my personal life as well.",
      icon: travelicon,
    },
  ],
  paragraphs_JA: [
    {
      title: "趣味と情熱",
      description: "コーディング以外の時間は、音楽鑑賞、ゲーム、旅行、新技術の探求を楽しんでいます。これらの多様な趣味が、新しい創造的解決策へのインスピレーションを与えてくれます。",
      icon: caricon,
    },
    {
      title: "技術的な目標",
      description: "DevOps、AI、セキュリティ、クラウドなど、テクノロジー分野で常に最新の知識を持ち続けることが私の目標です。自分の熱意とモチベーションを高める分野に継続的に取り組んでいきたいと思っています。",
      icon: hardwareicon,
    },
    {
      title: "継続的な学習を人生の原則として",
      description: "成長は絶え間ない学習から生まれると強く信じています。毎日、新しいスキルの習得や既存の知識の深化に時間を費やしています。この学習の旅は、職業的にも個人的にも人生を豊かにしてくれます。",
      icon: travelicon,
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
