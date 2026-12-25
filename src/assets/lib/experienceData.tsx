// Experience timeline. Newest role first. Text is EN + DE; Japanese falls back to English.

type T = { en: string; de: string; ja?: string };

export type XpItem = { name: string; text: T; tags: string[] };

export type XpRole = {
  company: string;
  title: T;
  team: T;
  summary: T;
  duration: T;
  months: string;
  location: T;
  current?: boolean;
  items: XpItem[];
};

export const experience: XpRole[] = [
  {
    company: "SAP Labs India",
    title: { en: "STAR Scholar", de: "STAR Scholar", ja: "STARスカラー" },
    team: { en: "AI Learning Enablement", de: "AI Learning Enablement", ja: "AIラーニング推進チーム" },
    summary: {
      en: "Delivering technical enablement sessions and building the learning content and tools behind SAP's AI initiatives.",
      de: "Technische Enablement-Sessions und die Lerninhalte und Tools hinter SAPs KI-Initiativen.",
      ja: "SAPのAI施策に向けた技術セッションの提供と、学習コンテンツ・ツールの開発。",
    },
    duration: { en: "Jun 2026 – Present", de: "Jun 2026 – Heute", ja: "2026年6月 – 現在" },
    months: "7 mos",
    location: { en: "Bengaluru, India", de: "Bengaluru, Indien", ja: "ベンガルール、インド" },
    current: true,
    items: [
      {
        name: "Technical sessions",
        text: {
          en: "Delivered technical sessions on Retrieval-Augmented Generation (RAG), the Joule Work Desktop and Claude Code to internal audiences, including as a speaker for the 2026 Scholar Training and the Academy for Cloud Delivery.",
          de: "Technische Sessions zu Retrieval-Augmented Generation (RAG), dem Joule Work Desktop und Claude Code für interne Teams gehalten, u. a. als Speaker beim 2026 Scholar Training und der Academy for Cloud Delivery.",
        },
        tags: ["RAG", "Joule", "Claude Code", "Speaking"],
      },
      {
        name: "Invent for Customers",
        text: {
          en: "Core developer and maintainer of the Invent for Customers website and application on SAP BTP, keeping the event's planning and execution running smoothly; hands-on with UI design and resilient system design, using agentic AI to ship on a tight timeline.",
          de: "Kernentwickler und Maintainer der Invent-for-Customers-Website und -Anwendung auf SAP BTP für eine reibungslose Planung und Durchführung des Events; Praxis in UI- und resilientem Systemdesign, mit Agentic AI unter engem Zeitplan ausgeliefert.",
        },
        tags: ["SAP BTP", "UI design", "Resilience", "Agentic AI"],
      },
      {
        name: "Learning Fest 3.0",
        text: {
          en: "Built an automation that generated 1,500+ access-controlled folders scoped to registered participants, streamlining submissions for the AI Bronze Badge evaluation.",
          de: "Automatisierung gebaut, die 1.500+ zugriffsgeschützte Ordner für registrierte Teilnehmende erzeugte und die Einreichungen für die AI-Bronze-Badge-Bewertung vereinfachte.",
        },
        tags: ["Automation", "Access control", "1,500+ folders"],
      },
      {
        name: "Headroom Visualiser",
        text: {
          en: "Worked on token optimisation across several approaches, including building the Headroom Visualiser, an interactive hands-on activity around the open-source token-compression tool Headroom, with a slide deck and challenge exercises.",
          de: "An Token-Optimierung über mehrere Ansätze gearbeitet, u. a. den Headroom Visualiser gebaut: eine interaktive Übung rund um das Open-Source-Kompressionstool Headroom, inklusive Slides und Challenges.",
        },
        tags: ["Token optimisation", "Headroom", "Workshop"],
      },
      {
        name: "AI Code Camps chatbot",
        text: {
          en: "Built and iterated on the AI Code Camps FAQ chatbot, working through system-prompt design, knowledge-base architecture and failure analysis to improve routing precision.",
          de: "Den FAQ-Chatbot der AI Code Camps gebaut und iteriert: System-Prompt-Design, Wissensbasis-Architektur und Fehleranalyse für präziseres Routing.",
        },
        tags: ["Prompt design", "Knowledge base", "Failure analysis"],
      },
      {
        name: "SAP Document AI module",
        text: {
          en: "Researched and developed a structured learning module on SAP Document AI, following enterprise patterns and standards.",
          de: "Ein strukturiertes Lernmodul zu SAP Document AI recherchiert und entwickelt, nach Enterprise-Mustern und -Standards.",
        },
        tags: ["Document AI", "Enablement"],
      },
      {
        name: "AI Roadshow & Code Camps",
        text: {
          en: "Co-trained across multiple sessions at SAP's AI Roadshow (P&C and Corporate Functions) and AI Code Camps, engaging internal teams on applied AI practices.",
          de: "Bei mehreren Sessions der SAP AI Roadshow (P&C und Corporate Functions) und der AI Code Camps als Co-Trainer interne Teams zu angewandter KI begleitet.",
        },
        tags: ["Training", "Applied AI"],
      },
    ],
  },
  {
    company: "SAP Labs India",
    title: { en: "STAR Scholar", de: "STAR Scholar", ja: "STARスカラー" },
    team: { en: "MD's Office · Innovation Platforms", de: "MD's Office · Innovation Platforms", ja: "MDオフィス · イノベーション基盤" },
    summary: {
      en: "Developer tools, hackathon infrastructure and internal AI/ML systems, contributing end to end from architecture to deployment.",
      de: "Developer-Tools, Hackathon-Infrastruktur und interne KI/ML-Systeme – end to end von Architektur bis Deployment.",
      ja: "開発者ツール、ハッカソン基盤、社内AI/MLシステムをアーキテクチャからデプロイまで一貫して担当。",
    },
    duration: { en: "Aug 2025 – Jun 2026", de: "Aug 2025 – Jun 2026", ja: "2025年8月 – 2026年6月" },
    months: "11 mos",
    location: { en: "Bengaluru, India", de: "Bengaluru, Indien", ja: "ベンガルール、インド" },
    items: [
      {
        name: "Vibeathon",
        text: {
          en: "Designed and built an enterprise hackathon hosting platform on SAP BTP Kyma Runtime with an Istio service mesh, supporting 5 user roles, dual SSO (SAP XSUAA + Google OAuth), a real-time queue system and 4-phase security hardening: GDPR-compliant consent flows, audit logging, hardened token storage and pod-level network segmentation.",
          de: "Eine Enterprise-Hackathon-Plattform auf SAP BTP Kyma Runtime mit Istio-Service-Mesh entworfen und gebaut: 5 Rollen, duales SSO (SAP XSUAA + Google OAuth), Echtzeit-Warteschlange und 4-phasige Sicherheitshärtung mit DSGVO-konformen Einwilligungen, Audit-Logging, gehärtetem Token-Speicher und Netzwerksegmentierung auf Pod-Ebene.",
        },
        tags: ["SAP BTP Kyma", "Istio", "XSUAA + OAuth", "GDPR"],
      },
      {
        name: "AgentX",
        text: {
          en: "Represented the team at Invent for Scholars 2026, designing and presenting AgentX, an intent-driven API testing agent built on LangGraph orchestration with SAP Business Accelerator Hub integration.",
          de: "Das Team bei Invent for Scholars 2026 vertreten und AgentX entworfen und präsentiert: einen absichtsgesteuerten API-Test-Agenten auf LangGraph-Orchestrierung mit Integration des SAP Business Accelerator Hub.",
        },
        tags: ["LangGraph", "SAP API Hub", "Agents"],
      },
      {
        name: "Techingo",
        text: {
          en: "Built a real-time bingo-style learning game for 1,000+ concurrent players over WebSockets, using Redis pub/sub to sync state across horizontally scaled Kubernetes pods, with AI-generated content via Google Gemini (Firebase Genkit).",
          de: "Ein Echtzeit-Lernspiel im Bingo-Stil für 1.000+ gleichzeitige Spieler über WebSockets gebaut, mit Redis pub/sub zur Synchronisierung über horizontal skalierte Kubernetes-Pods und KI-generierten Inhalten via Google Gemini (Firebase Genkit).",
        },
        tags: ["WebSockets", "Redis pub/sub", "Kubernetes", "Gemini"],
      },
      {
        name: "Champion Circle",
        text: {
          en: "Drove significant improvements to the Champion Circle achievements dashboard, improving functionality and user experience for SAP's recognition platform.",
          de: "Das Champion-Circle-Achievements-Dashboard deutlich verbessert, in Funktion und Nutzererlebnis der SAP-Anerkennungsplattform.",
        },
        tags: ["Dashboards", "UX"],
      },
      {
        name: "d-com 2026",
        text: {
          en: "On the core organising team for d-com 2026, SAP Labs India's flagship two-day innovation event, and showcased Vibeathon and Techingo as builder demos to the wider organisation.",
          de: "Im Kern-Orga-Team von d-com 2026, dem zweitägigen Flaggschiff-Innovationsevent von SAP Labs India, und Vibeathon sowie Techingo als Builder-Demos präsentiert.",
        },
        tags: ["Events", "Builder demos"],
      },
      {
        name: "Community",
        text: {
          en: "Presented at SAP Inside Track and volunteered at AI Connect with Google, engaging the wider developer community on emerging AI and cloud practices.",
          de: "Bei SAP Inside Track vorgetragen und bei AI Connect with Google mitgeholfen – im Austausch mit der Entwickler-Community zu neuen KI- und Cloud-Praktiken.",
        },
        tags: ["SAP Inside Track", "Google", "Speaking"],
      },
      {
        name: "Platforms & products",
        text: {
          en: "Contributed to SAP Blue platform adoption initiatives, the SAP Startup Studio Dashboard and an AI-powered Crossword product.",
          de: "Zu SAP-Blue-Adoptionsinitiativen, dem SAP Startup Studio Dashboard und einem KI-gestützten Kreuzworträtsel-Produkt beigetragen.",
        },
        tags: ["SAP Blue", "Startup Studio", "GenAI"],
      },
    ],
  },
];

export const education = [
  {
    degree: { en: "M.Tech, Software Engineering", de: "M.Tech, Software Engineering", ja: "M.Tech ソフトウェア工学" },
    school: "BITS Pilani (WILP)",
    when: { en: "In progress", de: "Laufend", ja: "在学中" },
  },
  {
    degree: { en: "Bachelor of Computer Applications", de: "Bachelor of Computer Applications", ja: "コンピュータ応用学士" },
    school: "Graphic Era University, Dehradun",
    when: { en: "2022 – 2025 · CGPA 8.9", de: "2022 – 2025 · CGPA 8,9", ja: "2022 – 2025 · CGPA 8.9" },
  },
];

export const publication = {
  title: "Revolutionizing Brain Tumor Diagnosis with Convolutional Neural Networks",
  venue: "FTNCT-06 · Sixth International Conference on Futuristic Trends in Networks & Computing Technologies",
  where: "Graphic Era Hill University · Dec 2024",
  url: "https://www.sciencedirect.com/science/article/pii/S1877050925011020",
};
