/*
 * Offline answers for the portfolio chat. No model or API: each question is matched against
 * hand-written intents by keyword score, so it works on static hosting and never makes
 * anything up. Update answers here when the portfolio changes.
 */

export type Reply = { content: string; follow: string[] };

type Intent = {
  id: string;
  /** phrases matched at word starts; longer phrases score higher, "~" marks a generic word that counts less */
  keys: string[];
  answer: string;
  /** shown as tappable follow-up questions */
  follow: string[];
  /** used when the visitor asks "tell me more" right after this answer */
  more?: string;
};

const LINKS = {
  github: "https://github.com/Aryansin1234",
  linkedin: "https://www.linkedin.com/in/aryansingh1312",
  email: "aryansin2468@gmail.com",
  paper: "https://www.sciencedirect.com/science/article/pii/S1877050925011020",
  resume: "/Aryan%20Singh%20Resume.pdf",
};

const INTENTS: Intent[] = [
  {
    id: "greeting",
    keys: ["~hi", "~hello", "~hey", "~hola", "~namaste", "~good morning", "~good evening", "~yo", "~sup"],
    answer:
      "Hey! I'm Aryan's portfolio agent. I can tell you about his **work at SAP**, his **projects** (like CREW and FuseVault), his **stack**, or how to **get in touch**. What would you like to know?",
    follow: ["Who is Aryan?", "What has Aryan shipped at SAP?", "Tell me about the CREW agent platform"],
  },
  {
    id: "about",
    keys: ["who is aryan", "who are you", "about aryan", "about him", "introduce", "summary", "overview", "tell me about aryan", "~background", "himself", "~profile"],
    answer: `**Aryan Singh** is an **agentic AI and cloud engineer**, an all-rounder who works across the stack and loves picking up whatever's new in tech. He's a **STAR Scholar at SAP Labs India** in Bengaluru, on the AI Learning Enablement team.

He builds at the point where cloud infrastructure meets multi-agent systems:
- **Agents:** LangChain / LangGraph orchestration, RAG, LLM systems
- **Platform:** AWS, GCP, SAP BTP (Cloud Foundry, Kyma), Kubernetes, CI/CD
- **Depth:** from an encrypted filesystem written in C to Kubernetes-native security hardening

He's **open to new roles in 2026**.`,
    follow: ["What has Aryan shipped at SAP?", "What makes Aryan stand out?", "How can I contact him?"],
  },
  {
    id: "sap",
    keys: ["sap", "~experience", "work history", "~job", "current role", "~currently", "star scholar", "scholar", "employer", "~company", "where does he work", "labs india", "internship"],
    answer: `Aryan is a **STAR Scholar at SAP Labs India** and has held two roles there:

### AI Learning Enablement · Jun 2026 – present
- Speaks on **RAG**, the **Joule Work Desktop** and **Claude Code** (2026 Scholar Training, Academy for Cloud Delivery)
- Core developer of the **Invent for Customers** app on SAP BTP
- Automation for **Learning Fest 3.0** that created **1,500+** access-controlled folders
- **Headroom Visualiser** for token optimisation, and the **AI Code Camps FAQ chatbot**

### MD's Office, Innovation Platforms · Aug 2025 – Jun 2026
- **Vibeathon:** enterprise hackathon platform on SAP BTP Kyma with Istio and dual SSO
- **AgentX:** LangGraph API-testing agent, presented at Invent for Scholars 2026
- **Techingo:** real-time game for **1,000+ concurrent players** on Kubernetes + Redis`,
    follow: ["Tell me about Vibeathon", "What is AgentX?", "What is Techingo?"],
    more: `A few more things from his SAP time:
- Researched and built a structured learning module on **SAP Document AI**
- Co-trained at SAP's **AI Roadshow** and **AI Code Camps**
- Improved the **Champion Circle** achievements dashboard
- Core organising team for **d-com 2026**, SAP Labs India's flagship innovation event
- Presented at **SAP Inside Track** and volunteered at **AI Connect with Google**
- Contributed to **SAP Blue** adoption, the **SAP Startup Studio Dashboard** and an AI-powered **Crossword** product`,
  },
  {
    id: "enablement",
    keys: ["enablement", "learning enablement", "sessions", "speaker", "speaking", "talks", "teach", "training", "trainer", "joule", "claude code session", "learning fest", "bronze badge", "headroom", "code camp", "faq chatbot", "document ai", "invent for customers", "roadshow"],
    answer: `On the **AI Learning Enablement** team (Jun 2026 – present), Aryan:
- Delivers technical sessions on **RAG**, the **Joule Work Desktop** and **Claude Code**, including as a speaker at the **2026 Scholar Training** and the **Academy for Cloud Delivery**
- Is a core developer and maintainer of the **Invent for Customers** website and app on **SAP BTP**, using agentic AI to ship on a tight timeline
- Built an automation for **Learning Fest 3.0** that generated **1,500+ access-controlled folders** for AI Bronze Badge submissions
- Built the **Headroom Visualiser**, an interactive activity on token compression
- Iterated on the **AI Code Camps FAQ chatbot**: system prompts, knowledge-base design and failure analysis`,
    follow: ["What did he do before that at SAP?", "What's his agentic AI stack?", "How can I contact him?"],
  },
  {
    id: "vibeathon",
    keys: ["vibeathon", "hackathon platform", "hackathon"],
    answer: `**Vibeathon** is an enterprise hackathon platform Aryan designed and built at SAP:
- Runs on **SAP BTP Kyma Runtime** with an **Istio** service mesh
- **5 user roles** and **dual SSO** (SAP XSUAA + Google OAuth)
- A **real-time queue** system
- **4-phase security hardening:** GDPR-compliant consent flows, audit logging, hardened token storage and pod-level network segmentation

He showcased it as a builder demo at **d-com 2026**.`,
    follow: ["What is AgentX?", "What is Techingo?", "What's his cloud & DevOps stack?"],
  },
  {
    id: "agentx",
    keys: ["agentx", "agent x", "api testing", "invent for scholars"],
    answer: `**AgentX** is an **intent-driven API testing agent** Aryan designed and presented at **Invent for Scholars 2026**, representing his team.

It's built on **LangGraph** orchestration and integrates the **SAP Business Accelerator Hub**, so you describe what you want tested and the agent works out the API calls.`,
    follow: ["Tell me about the CREW agent platform", "What's his agentic AI stack?", "Tell me about Vibeathon"],
  },
  {
    id: "techingo",
    keys: ["techingo", "bingo", "~game", "websocket", "concurrent"],
    answer: `**Techingo** is a real-time, bingo-style learning game Aryan built at SAP:
- **1,000+ concurrent players** over **WebSockets**
- **Redis pub/sub** across horizontally scaled **Kubernetes** pods
- AI-generated content via **Google Gemini** (Firebase Genkit)

He demoed it at **d-com 2026**.`,
    follow: ["Tell me about Vibeathon", "What's his cloud & DevOps stack?", "What projects has he built?"],
  },
  {
    id: "projects",
    keys: ["~projects", "~project", "portfolio", "~built", "~build", "work samples", "side project", "github repos", "what has he made"],
    answer: `Aryan's main projects:
1. **CREW:** self-hosted multi-agent coding platform (LangGraph, 6 parallel agents)
2. **Systems Notebook:** interactive, offline-first system design and agentic AI notebook (185 topics, live simulators)
3. **FuseVault:** encrypted FUSE filesystem written from scratch in **C**
4. **InkDown:** open-source Markdown → PDF / Word / EPUB / slides engine, also a **VS Code extension**
5. **Neuro Detect:** published brain-tumour detection CNN, deployed on **AWS** with **Terraform**
6. **Dev Sphere:** the previous version of this portfolio

Each one has a case study in the **Work** section.`,
    follow: ["Tell me about the CREW agent platform", "What is FuseVault?", "What is InkDown?"],
  },
  {
    id: "crew",
    keys: ["crew", "multi agent", "multi-agent", "oracle", "coding platform", "agent platform"],
    answer: `**CREW** is a self-hosted **multi-agent coding platform**:
- A **LangGraph ORACLE** routing layer dispatches work to **6 specialised agents** (Architect, Backend, Security, DevOps, QA, UI) running **in parallel** with real-time token streaming
- A **ChromaDB** knowledge graph feeds each agent **8–12k tokens** of cosine-ranked context
- **Mem0** long-term memory
- A **human-in-the-loop gate** before anything is pushed to GitHub

**Stack:** Python, FastAPI, LangGraph, ChromaDB, Claude, Next.js, Mem0.`,
    follow: ["What is FuseVault?", "What's his agentic AI stack?", "What makes Aryan stand out?"],
  },
  {
    id: "systemsnotebook",
    keys: ["systems notebook", "system notebook", "notebook", "system design", "hld", "lld", "interview prep", "simulator"],
    answer: `**Systems Notebook** is an interactive, **offline-first notebook** for system design, AI and agentic systems, HLD, LLD, deployment and interview prep:
- **185 topics** across **13 domains**, each with live **Mermaid** diagrams and a playable hop-by-hop request walkthrough
- **11 learning paths** and a flashcard drill built from every interview question
- Live simulators: load balancer, hash ring, token bucket, CAP, cache eviction, sharding
- Installable **PWA**; progress and notes stay in your browser

**Stack:** React 19, Vite 8, MDX, Mermaid, vite-plugin-pwa, GitHub Actions → GitHub Pages.
- [Live site](https://aryansin1234.github.io/systems-notebook/)
- [GitHub](${LINKS.github}/systems-notebook)`,
    follow: ["Tell me about the CREW agent platform", "What is InkDown?", "What projects has he built?"],
  },
  {
    id: "fusevault",
    keys: ["fusevault", "fuse", "filesystem", "file system", "encryption", "encrypted", "aes", "argon2"],
    answer: `**FuseVault** is an **encrypted FUSE filesystem written from scratch in C**:
- **AES-256-CBC** on every write
- **Argon2id** key derivation and **AWS KMS-style envelope encryption**
- A **SHA-256 hash-chained audit log**
- \`mlock()\` and \`OPENSSL_cleanse()\` so keys never hit swap

Source: [github.com/Aryansin1234/FuseVault](${LINKS.github}/FuseVault)`,
    follow: ["What is InkDown?", "What security work has he done?", "Tell me about the CREW agent platform"],
  },
  {
    id: "inkdown",
    keys: ["inkdown", "ink down", "markdown", "vs code extension", "vscode", "extension", "~pdf"],
    answer: `**InkDown** is an open-source **Markdown engine** that produces **PDF, Word, EPUB, self-contained HTML and Reveal.js slides**, with **Mermaid** diagrams and **KaTeX** maths.

It ships as a local web app, a CLI, a REST microservice and a **VS Code extension**, all 100% local with no telemetry.
- [GitHub](${LINKS.github}/InkDown)
- [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=inkdown.inkdown-vscode)`,
    follow: ["What is FuseVault?", "Tell me about his research paper", "What projects has he built?"],
  },
  {
    id: "neuro",
    keys: ["neuro", "brain", "tumor", "tumour", "mri", "cnn", "medical", "deep learning", "machine learning", "~ml"],
    answer: `**Neuro Detect** is a brain-tumour detection app built on a **transfer-learning CNN**, with a web tool for MRI analysis. It's **Dockerised on AWS EC2**, provisioned with **Terraform** and Bash.

The work is published as a research paper. Ask me about the paper for details.

Source: [GitHub](${LINKS.github}/Brain-Tumor-Detection-Application)`,
    follow: ["Tell me about his research paper", "What's his cloud & DevOps stack?", "What projects has he built?"],
  },
  {
    id: "paper",
    keys: ["paper", "publication", "published", "research", "journal", "conference", "sciencedirect"],
    answer: `Aryan's published paper: **"Revolutionizing Brain Tumor Diagnosis with Convolutional Neural Networks"**, presented at **FTNCT-06** (Sixth International Conference on Futuristic Trends in Networks & Computing Technologies), Graphic Era Hill University, **December 2024**.

[Read it on ScienceDirect](${LINKS.paper})`,
    follow: ["What is Neuro Detect?", "What's his education?", "What projects has he built?"],
  },
  {
    id: "fit",
    keys: ["forward deployed", "fde", "all rounder", "all-rounder", "generalist", "passionate", "~fit", "why hire", "hire him", "why should", "good fit", "strengths", "strength", "what makes him", "stand out", "unique"],
    answer: `What makes Aryan stand out:
- **He ships end to end.** At SAP he's taken platforms from architecture to deployment (Vibeathon on Kyma, Techingo at 1,000+ concurrent users).
- **He covers both layers.** Agent systems (LangGraph, RAG, multi-agent orchestration) *and* the platform they run on (Kubernetes, Istio, SSO, CI/CD).
- **He's customer-facing.** He presents and trains regularly: Scholar Training, Academy for Cloud Delivery, AI Roadshow, Invent for Scholars.
- **He goes deep.** He wrote an encrypted filesystem in C and does security hardening, not just glue code.
- **He chases what's next.** From LLM agents to new cloud tooling, he picks up trending tech early and ships something real with it.

His approach in four moves: **Embed → Prototype → Productionize → Scale & hand off.**`,
    follow: ["How does he approach a new problem?", "What has Aryan shipped at SAP?", "How can I contact him?"],
  },
  {
    id: "approach",
    keys: ["approach", "~process", "how does he work", "methodology", "~workflow", "phases", "four moves", "embed", "prototype", "productionize", "hand off"],
    answer: `Aryan works in **four moves**:
1. **Embed (days 0–2):** sit with the people who feel the pain, map the workflow, data and constraints, and agree what "done" means in their words.
2. **Prototype:** get a working agent in front of users in days, not weeks.
3. **Productionize:** harden it: Kubernetes, SSO, audit logs, evals and monitoring.
4. **Scale & hand off:** document, train the team and make sure it runs without him.`,
    follow: ["What makes Aryan stand out?", "What's his agentic AI stack?", "How can I contact him?"],
  },
  {
    id: "stack",
    keys: ["~stack", "~skills", "~skill", "technologies", "~tech", "~tools", "toolkit", "what does he use", "proficient", "expertise"],
    answer: `Aryan's stack:
- **Agentic AI:** LangChain, LangGraph, multi-agent orchestration, RAG, prompt engineering, ChromaDB, Mem0, Claude / OpenAI / Gemini APIs
- **Cloud & platform:** AWS, GCP, SAP BTP (Cloud Foundry, Kyma), Kubernetes, Docker, Terraform, Ansible, Istio, Jenkins, Grafana
- **Languages:** Python, Go, Java, TypeScript, Bash, C
- **Data:** MongoDB, MySQL, Redis
- **Security:** AES-256, OAuth 2.0 / JWT, RBAC, mTLS, GDPR-compliant design, audit logging`,
    follow: ["What's his cloud & DevOps stack?", "What's his agentic AI stack?", "What certifications is he working on?"],
  },
  {
    id: "cloud",
    keys: ["cloud", "devops", "kubernetes", "k8s", "docker", "aws", "gcp", "terraform", "ansible", "istio", "ci/cd", "cicd", "jenkins", "infrastructure", "infra", "kyma", "btp", "platform engineering", "sre"],
    answer: `On the **cloud & DevOps** side Aryan works with:
- **Clouds:** AWS (EC2, S3, Lambda, RDS, IAM), GCP, SAP BTP (Cloud Foundry and Kyma)
- **Containers:** Kubernetes, Docker, Istio service mesh
- **IaC & config:** Terraform, Ansible
- **CI/CD & observability:** Jenkins, GitHub-based pipelines, Grafana, Prometheus

In practice: Vibeathon runs on **Kyma with Istio**, Techingo scales across **Kubernetes pods with Redis pub/sub**, and Neuro Detect is provisioned on **AWS with Terraform**.`,
    follow: ["Tell me about Vibeathon", "What certifications is he working on?", "What's his agentic AI stack?"],
  },
  {
    id: "ai",
    keys: ["agentic", "ai stack", "llm", "langchain", "langgraph", "rag", "genai", "gen ai", "generative", "prompt", "chromadb", "mem0", "claude", "openai", "gemini", "~agents", "~agent"],
    answer: `Aryan's **agentic AI** toolkit:
- **Orchestration:** LangGraph and LangChain, multi-agent routing (CREW's ORACLE, AgentX)
- **Retrieval & memory:** RAG, ChromaDB, Mem0, token budgeting and context ranking
- **Models:** Anthropic Claude, OpenAI, Google Gemini
- **Craft:** prompt and system-prompt design, knowledge-base architecture, failure analysis and evals

He also **teaches** this: RAG and Claude Code sessions at SAP.`,
    follow: ["Tell me about the CREW agent platform", "What is AgentX?", "How does he approach a new problem?"],
  },
  {
    id: "security",
    keys: ["security", "secure", "gdpr", "oauth", "jwt", "rbac", "mtls", "audit", "hardening", "sso", "xsuaa"],
    answer: `Security comes up across Aryan's work:
- **Vibeathon:** 4-phase hardening with GDPR consent flows, audit logging, hardened token storage, pod-level network segmentation, and dual SSO (XSUAA + Google OAuth)
- **FuseVault:** AES-256, Argon2id, envelope encryption and a hash-chained audit log, written in C
- **Skills:** OAuth 2.0 / JWT, RBAC, mTLS, GDPR-compliant design`,
    follow: ["What is FuseVault?", "Tell me about Vibeathon", "What's his cloud & DevOps stack?"],
  },
  {
    id: "languages",
    keys: ["programming language", "languages", "python", "golang", "go", "java", "typescript", "javascript", "bash", "c language", "~coding"],
    answer: `Aryan codes in **Python, Go, Java, TypeScript, Bash and C**.
- **Python:** agents and APIs (CREW on FastAPI)
- **C:** systems work (FuseVault)
- **TypeScript / React:** web apps, including this site`,
    follow: ["What's his agentic AI stack?", "What is FuseVault?", "What projects has he built?"],
  },
  {
    id: "education",
    keys: ["education", "degree", "college", "university", "study", "studied", "bits", "pilani", "m.tech", "mtech", "bca", "graphic era", "cgpa", "gpa", "qualification"],
    answer: `Aryan's education:
- **M.Tech, Software Engineering:** BITS Pilani (WILP), in progress
- **Bachelor of Computer Applications:** Graphic Era University, Dehradun (2022–2025), **CGPA 8.9**`,
    follow: ["Tell me about his research paper", "What certifications is he working on?", "What has Aryan shipped at SAP?"],
  },
  {
    id: "certs",
    keys: ["certs", "cert", "certification", "certifications", "certified", "certificate", "cka", "ckad", "aws certified", "solutions architect", "terraform associate", "cca"],
    answer: `Certifications Aryan is **currently working towards**:
- AWS Certified Solutions Architect – **Associate** and **Professional**
- **Certified Kubernetes Administrator** (CKA)
- **Certified Kubernetes Application Developer** (CKAD)
- HashiCorp Certified: **Terraform Associate**
- **Claude Certified Architect – Foundations** (CCA-F)`,
    follow: ["What's his cloud & DevOps stack?", "What's his education?", "How can I contact him?"],
  },
  {
    id: "contact",
    keys: ["contact", "email", "mail", "reach", "get in touch", "talk to him", "connect", "linkedin", "phone", "message him", "dm"],
    answer: `Ways to reach Aryan:
- **Email:** [${LINKS.email}](mailto:${LINKS.email})
- **LinkedIn:** [aryansingh1312](${LINKS.linkedin})
- **GitHub:** [Aryansin1234](${LINKS.github})

You can also send a brief through the **Contact** form at the bottom of the page. He usually replies **within 24 hours**.`,
    follow: ["Is he open to new roles?", "Where is he based?", "What makes Aryan stand out?"],
  },
  {
    id: "availability",
    keys: ["available", "availability", "open to", "looking for", "hiring", "opportunities", "opportunity", "~roles", "~role", "job offer", "~join", "notice period", "relocate", "relocation", "remote", "freelance"],
    answer: `Yes. Aryan is **open to new roles in 2026**, especially work that combines **agentic AI** with production **cloud / platform** engineering, or anything new and exciting in tech.

The best next step is to email him at [${LINKS.email}](mailto:${LINKS.email}) or use the **Contact** form with a quick brief. For specifics like start dates or location, he'll answer directly.`,
    follow: ["How can I contact him?", "Where is he based?", "What makes Aryan stand out?"],
  },
  {
    id: "location",
    keys: ["~where", "location", "based", "city", "country", "bengaluru", "bangalore", "india", "timezone", "time zone"],
    answer: "Aryan is based in **Bengaluru, India** (IST, UTC+5:30), at **SAP Labs India**.",
    follow: ["Is he open to new roles?", "How can I contact him?", "What has Aryan shipped at SAP?"],
  },
  {
    id: "resume",
    keys: ["resume", "résumé", "cv", "curriculum"],
    answer: `Here's Aryan's résumé: [open the PDF](${LINKS.resume}) (it opens in a new tab). You'll also find a **Résumé** button in the hero and the footer.`,
    follow: ["What has Aryan shipped at SAP?", "What's his education?", "How can I contact him?"],
  },
  {
    id: "salary",
    keys: ["salary", "compensation", "pay", "rate", "ctc", "package", "expected"],
    answer: `That's best discussed with Aryan directly. Email [${LINKS.email}](mailto:${LINKS.email}) or send a brief through the **Contact** form.`,
    follow: ["Is he open to new roles?", "How can I contact him?"],
  },
  {
    id: "site",
    keys: ["this site", "this website", "portfolio built", "how was this", "website", "dev sphere", "your tech", "built with", "how did he make"],
    answer: `This portfolio is built with **React, TypeScript and Vite**, with **GSAP + Lenis** for scroll and motion, a **WebGL fluid-ink** simulation in the hero, and **Framer Motion** for the navbar. It's hosted on **GitHub Pages** via a GitHub Actions pipeline.

The previous version, **Dev Sphere**, used React, Tailwind, Framer Motion and EmailJS.`,
    follow: ["What projects has he built?", "What's his stack?", "How can I contact him?"],
  },
  {
    id: "bot",
    keys: ["are you ai", "are you a bot", "are you real", "chatgpt", "what are you", "how do you work", "who made you"],
    answer:
      "I'm a small assistant built into Aryan's portfolio. I answer from a fixed set of facts about him, so I won't make things up. If I don't know something, I'll point you to him directly.",
    follow: ["Who is Aryan?", "How can I contact him?"],
  },
  {
    id: "thanks",
    keys: ["~thanks", "~thank you", "~thx", "~cheers", "~appreciate", "~great", "~awesome", "~cool", "~nice"],
    answer: "Happy to help! Anything else you'd like to know about Aryan?",
    follow: ["How can I contact him?", "What projects has he built?", "Is he open to new roles?"],
  },
  {
    id: "bye",
    keys: ["~bye", "~goodbye", "~see you", "~later", "~cya"],
    answer: `Thanks for stopping by! If you'd like to continue the conversation, Aryan is at [${LINKS.email}](mailto:${LINKS.email}).`,
    follow: [],
  },
];

const FALLBACK: Reply = {
  content: `I don't have an answer for that one. I only know what's on Aryan's portfolio. I can tell you about:
- his **work at SAP** (Vibeathon, AgentX, Techingo, AI enablement)
- his **projects** (CREW, Systems Notebook, FuseVault, InkDown, Neuro Detect)
- his **stack**, **education**, **certifications** and **research paper**
- how to **contact** him

For anything else, email him at [${LINKS.email}](mailto:${LINKS.email}).`,
  follow: ["Who is Aryan?", "What projects has he built?", "How can I contact him?"],
};

const MORE = /^(tell me )?(more|more details?|go on|continue|elaborate|and\??|what else\??|anything else\??)[.!?]*$/;

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9.'/+\- ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

function score(text: string, intent: Intent) {
  let total = 0;
  for (const k of intent.keys) {
    const weak = k.startsWith("~");
    const key = norm(weak ? k.slice(1) : k);
    // word-start match so "deploy" finds "deployed" but "go" doesn't match "google"
    const re = key.length <= 3 ? new RegExp(`(^|\\s)${escape(key)}(\\s|$|[?.!,])`) : new RegExp(`(^|\\s)${escape(key)}`);
    if (re.test(text)) total += (1 + key.split(" ").length * 1.5 + key.length / 10) * (weak ? 0.4 : 1);
  }
  return total;
}

/** Picks the best answer for `question`; `lastId` lets "tell me more" continue the previous topic. */
export function answer(question: string, lastId?: string): Reply & { id?: string } {
  const text = norm(question);
  if (!text) return FALLBACK;

  if (lastId && MORE.test(text)) {
    const last = INTENTS.find((i) => i.id === lastId);
    if (last?.more) return { id: last.id, content: last.more, follow: last.follow };
    if (last) return { id: last.id, content: `Here's where you can go next on that topic:`, follow: last.follow };
  }

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const s = score(text, intent);
    if (s > bestScore) {
      best = intent;
      bestScore = s;
    }
  }
  if (!best || bestScore < 1) return FALLBACK;
  return { id: best.id, content: best.answer, follow: best.follow };
}
