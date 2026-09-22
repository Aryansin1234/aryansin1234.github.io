// Deep-dive narrative content for each project's case study page, keyed by slug(project.title).
export type CaseStudySection = { en: string; de: string };
export type CaseStudy = {
  problem: CaseStudySection;
  approach: CaseStudySection[];
  architecture: CaseStudySection[];
  impact: CaseStudySection[];
};

export const caseStudyData: Record<string, CaseStudy> = {
  inkdown: {
    problem: {
      en: "Converting Markdown into presentable documents usually means pasting content into a SaaS tool, losing formatting fidelity, or hand-fixing heading levels and page breaks every time content changes.",
      de: "Die Umwandlung von Markdown in präsentable Dokumente erfordert meist einen SaaS-Dienst, verliert dabei Formatierungstreue oder erzwingt manuelle Korrekturen der Überschriften und Seitenumbrüche bei jeder Änderung.",
    },
    approach: [
      { en: "Parse the document into a remark AST and run a Smart Analyzer pass that normalizes heading hierarchy and detects ASCII-art blocks that must stay unformatted.", de: "Dokument in einen remark-AST parsen und einen Smart-Analyzer-Durchlauf ausführen, der Überschriftenhierarchien normalisiert und ASCII-Art-Blöcke erkennt, die unformatiert bleiben müssen." },
      { en: "Insert page breaks programmatically based on section boundaries instead of relying on manual `\\pagebreak` markers.", de: "Seitenumbrüche werden anhand von Abschnittsgrenzen automatisch eingefügt, statt sich auf manuelle `\\pagebreak`-Marker zu verlassen." },
      { en: "Render two parallel outputs from the same normalized AST: Puppeteer drives headless Chrome for pixel-perfect PDFs, Pandoc generates native Word docs with real heading styles.", de: "Aus demselben normalisierten AST werden zwei parallele Ausgaben erzeugt: Puppeteer steuert ein Headless-Chrome für pixelgenaue PDFs, Pandoc erzeugt native Word-Dokumente mit echten Formatvorlagen." },
      { en: "Expose the whole pipeline through a REST API, a CLI, and a live-preview web UI so it fits both scripted and interactive workflows.", de: "Die gesamte Pipeline wird über eine REST-API, eine CLI und eine Live-Preview-Web-UI bereitgestellt, damit sie sowohl in Skripten als auch interaktiv nutzbar ist." },
    ],
    architecture: [
      { en: "Ingestion — Markdown source read from CLI arg, API payload, or the browser editor.", de: "Ingestion — Markdown-Quelle aus CLI-Argument, API-Payload oder Browser-Editor." },
      { en: "Smart Analyzer — remark-based AST transform: heading normalization, ASCII-art detection, page-break insertion.", de: "Smart Analyzer — remark-basierte AST-Transformation: Überschriftennormalisierung, ASCII-Art-Erkennung, Einfügen von Seitenumbrüchen." },
      { en: "Render layer — Puppeteer (headless Chrome → PDF) and Pandoc (→ DOCX) run against the same normalized document in parallel.", de: "Render-Ebene — Puppeteer (Headless Chrome → PDF) und Pandoc (→ DOCX) laufen parallel auf demselben normalisierten Dokument." },
      { en: "Delivery — Express REST API + CLI wrapper + live-preview web UI, all fully local, no third-party upload.", de: "Delivery — Express-REST-API + CLI-Wrapper + Live-Preview-Web-UI, vollständig lokal, kein Upload zu Drittanbietern." },
    ],
    impact: [
      { en: "Fully local execution — no document content ever leaves the machine, unlike SaaS converters.", de: "Vollständig lokale Ausführung — Dokumentinhalte verlassen nie den Rechner, im Gegensatz zu SaaS-Konvertern." },
      { en: "One normalized AST feeds two output formats, eliminating drift between the PDF and Word versions.", de: "Ein normalisierter AST speist zwei Ausgabeformate und verhindert Abweichungen zwischen PDF- und Word-Version." },
    ],
  },
  fusevault: {
    problem: {
      en: "Most 'encrypted folder' tools either trust the OS filesystem cache with plaintext keys in memory, or bolt encryption on top of an existing filesystem without a tamper-evident audit trail.",
      de: "Die meisten 'verschlüsselten Ordner'-Tools vertrauen entweder dem OS-Dateisystem-Cache mit Klartextschlüsseln im Speicher oder setzen Verschlüsselung nachträglich auf ein bestehendes Dateisystem, ohne manipulationssicheres Audit-Log."
    },
    approach: [
      { en: "Implement a FUSE filesystem in C so encryption/decryption happens transparently at the syscall layer — any program can read/write through it unmodified.", de: "Ein FUSE-Dateisystem in C implementieren, sodass Ver-/Entschlüsselung transparent auf Syscall-Ebene passiert — jedes Programm kann unverändert darüber lesen/schreiben." },
      { en: "Derive the master key with Argon2id (memory-hard KDF) and encrypt each file individually with AES-256-CBC, so a single compromised file never exposes the rest.", de: "Den Masterschlüssel mit Argon2id (speicherhartem KDF) ableiten und jede Datei einzeln mit AES-256-CBC verschlüsseln, sodass eine kompromittierte Datei nie den Rest offenlegt." },
      { en: "Chain every audit-log entry with SHA-256 so any retroactive tampering with the log breaks the hash chain and is immediately detectable.", de: "Jeden Audit-Log-Eintrag mit SHA-256 verketten, sodass nachträgliche Manipulation des Logs die Hash-Kette bricht und sofort erkennbar ist." },
      { en: "Keep key material out of swap using mlock() and wipe it from memory with OPENSSL_cleanse() as soon as it's no longer needed.", de: "Schlüsselmaterial mit mlock() aus dem Swap heraushalten und mit OPENSSL_cleanse() aus dem Speicher löschen, sobald es nicht mehr benötigt wird." },
    ],
    architecture: [
      { en: "FUSE layer — intercepts read/write/open syscalls and routes them through the encryption engine before touching disk.", de: "FUSE-Schicht — fängt read/write/open-Syscalls ab und leitet sie vor dem Diskzugriff durch die Verschlüsselungs-Engine." },
      { en: "Crypto engine — Argon2id key derivation + per-file AES-256-CBC envelope encryption.", de: "Crypto-Engine — Argon2id-Schlüsselableitung + AES-256-CBC-Envelope-Verschlüsselung pro Datei." },
      { en: "Audit log — SHA-256 hash-chained, append-only, tamper-evident record of every filesystem operation.", de: "Audit-Log — SHA-256-hash-verkettetes, append-only, manipulationssicheres Protokoll jeder Dateisystemoperation." },
      { en: "Secure memory — mlock()'d key buffers, OPENSSL_cleanse() on release, animated TUI for mount/unmount status, all containerized in Docker.", de: "Sicherer Speicher — mlock()-geschützte Schlüsselpuffer, OPENSSL_cleanse() beim Freigeben, animierte TUI für Mount/Unmount-Status, alles in Docker containerisiert." },
    ],
    impact: [
      { en: "Any single compromised file, or a tampered log entry, is cryptographically detectable rather than silently trusted.", de: "Eine einzelne kompromittierte Datei oder ein manipulierter Log-Eintrag ist kryptographisch nachweisbar statt stillschweigend vertraut." },
      { en: "Runs as a normal mounted filesystem — no application changes needed to get encryption-at-rest.", de: "Läuft als normales gemountetes Dateisystem — keine Anwendungsänderungen nötig, um Verschlüsselung im Ruhezustand zu erhalten." },
    ],
  },
  "neuro-detect": {
    problem: {
      en: "A brain-tumor classification model is only useful if it can be deployed, scaled, and updated reliably — most ML demos stop at a Jupyter notebook.",
      de: "Ein Modell zur Klassifikation von Hirntumoren ist nur nützlich, wenn es zuverlässig deployt, skaliert und aktualisiert werden kann — die meisten ML-Demos enden bei einem Jupyter-Notebook."
    },
    approach: [
      { en: "Wrap the EfficientNetB3 model in a Flask app so inference is served over a simple HTTP interface.", de: "Das EfficientNetB3-Modell in eine Flask-App verpacken, sodass Inferenz über eine einfache HTTP-Schnittstelle bereitgestellt wird." },
      { en: "Containerize with Docker so the exact same image runs locally and in the cloud.", de: "Mit Docker containerisieren, sodass exakt dasselbe Image lokal und in der Cloud läuft." },
      { en: "Provision the cloud infrastructure (compute, networking) declaratively with Terraform instead of clicking through a console.", de: "Die Cloud-Infrastruktur (Compute, Networking) deklarativ mit Terraform bereitstellen statt manuell in der Konsole." },
      { en: "Deploy onto Kubernetes for scalable container orchestration and wire a Jenkins pipeline for CI/CD so every push rebuilds, tests, and redeploys automatically.", de: "Auf Kubernetes für skalierbare Container-Orchestrierung deployen und eine Jenkins-Pipeline für CI/CD einrichten, sodass jeder Push automatisch baut, testet und neu deployt." },
    ],
    architecture: [
      { en: "Model layer — EfficientNetB3 image classifier served via Flask.", de: "Modell-Schicht — EfficientNetB3-Bildklassifikator, bereitgestellt über Flask." },
      { en: "Container layer — Docker image, identical across dev/staging/prod.", de: "Container-Schicht — Docker-Image, identisch über Dev/Staging/Prod hinweg." },
      { en: "Infra layer — Terraform-provisioned cloud resources, Kubernetes for orchestration and scaling.", de: "Infra-Schicht — Terraform-bereitgestellte Cloud-Ressourcen, Kubernetes für Orchestrierung und Skalierung." },
      { en: "CI/CD layer — Jenkins pipeline: build → test → containerize → deploy on every push.", de: "CI/CD-Schicht — Jenkins-Pipeline: Build → Test → Containerisierung → Deployment bei jedem Push." },
    ],
    impact: [
      { en: "Went from a trained model to a publicly reachable, auto-deploying service (live at neurodetect.devopsjourney.tech).", de: "Vom trainierten Modell zu einem öffentlich erreichbaren, automatisch deploybaren Dienst (live unter neurodetect.devopsjourney.tech)." },
      { en: "Infrastructure-as-code means the entire environment can be torn down and rebuilt reproducibly.", de: "Infrastructure-as-Code bedeutet, dass die gesamte Umgebung reproduzierbar ab- und wiederaufgebaut werden kann." },
    ],
  },
  "dev-sphere": {
    problem: {
      en: "A portfolio needs to prove technical range without turning into a slow, generic template site — especially when targeting recruiters across multiple countries and languages.",
      de: "Ein Portfolio muss technische Bandbreite beweisen, ohne zu einer langsamen, generischen Template-Seite zu werden — besonders wenn Recruiter in mehreren Ländern und Sprachen angesprochen werden sollen."
    },
    approach: [
      { en: "Build on React 18 + TypeScript + Vite for fast dev iteration and small, code-split production bundles.", de: "Auf React 18 + TypeScript + Vite aufbauen für schnelle Entwicklungsiteration und kleine, code-gesplittete Produktions-Bundles." },
      { en: "Add a region-aware theming layer (Sakura / Nordic / Alpine) driven by browser locale, each with its own ambient particle system and color tokens.", de: "Eine regionsbewusste Theming-Ebene (Sakura / Nordic / Alpine) hinzufügen, gesteuert durch die Browsersprache, jeweils mit eigenem Ambient-Partikelsystem und Farb-Tokens." },
      { en: "Layer in Framer Motion + GSAP for section transitions, and Lenis for smooth scrolling, always behind `prefers-reduced-motion` guards.", de: "Framer Motion + GSAP für Sektionsübergänge einsetzen und Lenis für sanftes Scrollen, stets hinter `prefers-reduced-motion`-Schutz." },
      { en: "Wire an AI chat widget backed by a serverless function so visitors can ask natural-language questions about the résumé content.", de: "Ein KI-Chat-Widget mit serverloser Funktion anbinden, damit Besucher Fragen zum Lebenslauf in natürlicher Sprache stellen können." },
    ],
    architecture: [
      { en: "Context layer — theme, region, language, and active-section contexts drive cross-cutting UI state (the graph's 'god nodes').", de: "Kontext-Schicht — Theme-, Region-, Sprach- und Active-Section-Kontexte steuern querschnittlichen UI-State (die 'God Nodes' des Graphen)." },
      { en: "Component layer — feature-scoped components (Hero3D, WorkGlobe, ProjectSlider, Certifications, ChatWidget) lazy-loaded per section.", de: "Komponenten-Schicht — feature-bezogene Komponenten (Hero3D, WorkGlobe, ProjectSlider, Certifications, ChatWidget), pro Sektion lazy geladen." },
      { en: "Serverless layer — a Vercel edge function proxies chat requests to an LLM with a résumé-grounded system prompt.", de: "Serverless-Schicht — eine Vercel-Edge-Function leitet Chat-Anfragen mit einem lebenslauf-basierten System-Prompt an ein LLM weiter." },
    ],
    impact: [
      { en: "Ships with EN / DE / JA support, three region-adaptive visual themes, and an interactive knowledge graph of its own codebase (this graph).", de: "Bietet EN / DE / JA-Unterstützung, drei regionsadaptive visuelle Themes und einen interaktiven Wissensgraphen der eigenen Codebasis (dieser Graph)." },
    ],
  },
  "crew-multi-agent-ai-coding-platform": {
    problem: {
      en: "A single LLM call struggles with large, multi-file coding tasks — it needs specialization, memory across sessions, and a safety gate before anything reaches a real repository.",
      de: "Ein einzelner LLM-Aufruf tut sich schwer mit großen, dateiübergreifenden Coding-Aufgaben — er braucht Spezialisierung, Gedächtnis über Sitzungen hinweg und eine Sicherheitsschranke, bevor etwas ein echtes Repository erreicht."
    },
    approach: [
      { en: "Route incoming tasks through a LangGraph-based ORACLE layer that dispatches work to 6 specialized agents (Architect, Backend, Security, DevOps, QA, UI) instead of one generalist model.", de: "Eingehende Aufgaben über eine LangGraph-basierte ORACLE-Schicht routen, die Arbeit an 6 spezialisierte Agenten (Architect, Backend, Security, DevOps, QA, UI) verteilt statt an ein einzelnes Allzweckmodell." },
      { en: "Give every agent semantic access to the target codebase via a ChromaDB vector store with an 8k–12k token retrieval budget, so context stays relevant without blowing the context window.", de: "Jedem Agenten semantischen Zugriff auf die Ziel-Codebasis über einen ChromaDB-Vektorspeicher mit 8k–12k-Token-Retrieval-Budget geben, damit der Kontext relevant bleibt, ohne das Kontextfenster zu sprengen." },
      { en: "Persist long-term memory across sessions with Mem0, so the platform remembers prior decisions on a project instead of starting cold every run.", de: "Langzeitgedächtnis über Sitzungen hinweg mit Mem0 persistieren, damit die Plattform frühere Entscheidungen zu einem Projekt behält, statt bei jedem Lauf neu zu starten." },
      { en: "Stream every agent's tokens in real time to the UI, and require a human-in-the-loop approval gate before any diff is pushed to GitHub.", de: "Die Tokens jedes Agenten in Echtzeit an die UI streamen und ein Human-in-the-Loop-Freigabetor verlangen, bevor ein Diff zu GitHub gepusht wird." },
    ],
    architecture: [
      { en: "ORACLE routing layer — LangGraph state machine deciding which of the 6 agents handles each subtask.", de: "ORACLE-Routing-Schicht — LangGraph-Zustandsautomat, der entscheidet, welcher der 6 Agenten jede Teilaufgabe übernimmt." },
      { en: "Retrieval layer — ChromaDB semantic knowledge graph of the codebase, budgeted to 8k–12k tokens per query.", de: "Retrieval-Schicht — ChromaDB-Wissensgraph der Codebasis, budgetiert auf 8k–12k Tokens pro Anfrage." },
      { en: "Memory layer — Mem0 long-term store carrying decisions and context forward between sessions.", de: "Gedächtnis-Schicht — Mem0-Langzeitspeicher, der Entscheidungen und Kontext zwischen Sitzungen weiterträgt." },
      { en: "Safety gate — human approval step required before any agent-generated change is pushed to GitHub.", de: "Sicherheitsschranke — menschliche Freigabe erforderlich, bevor eine agentengenerierte Änderung zu GitHub gepusht wird." },
    ],
    impact: [
      { en: "Splits one hard problem into 6 specialized, streaming agents instead of one overloaded generalist prompt.", de: "Teilt ein schwieriges Problem in 6 spezialisierte, streamende Agenten auf, statt in einen überladenen Allzweck-Prompt." },
      { en: "No agent-written code reaches GitHub without an explicit human approval step.", de: "Kein agentengenerierter Code erreicht GitHub ohne einen expliziten menschlichen Freigabeschritt." },
    ],
  },
};
