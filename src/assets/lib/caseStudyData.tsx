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
      { en: "Render layer — Puppeteer (headless Chrome → PDF), Pandoc (→ DOCX, EPUB) and HTML / Reveal.js exporters run against the same normalised document, with Mermaid diagrams and KaTeX math.", de: "Render-Schicht — Puppeteer (Headless Chrome → PDF), Pandoc (→ DOCX, EPUB) sowie HTML- und Reveal.js-Exporter laufen auf demselben normalisierten Dokument, mit Mermaid-Diagrammen und KaTeX-Mathe." },
      { en: "Delivery — local web app, CLI, Express REST microservice and a VS Code extension; 100% local, no telemetry, no third-party upload.", de: "Delivery — lokale Web-App, CLI, Express-REST-Microservice und eine VS-Code-Erweiterung; zu 100 % lokal, ohne Telemetrie und ohne Upload an Dritte." },
    ],
    impact: [
      { en: "Fully local execution — no document content ever leaves the machine, unlike SaaS converters.", de: "Vollständig lokale Ausführung — Dokumentinhalte verlassen nie den Rechner, im Gegensatz zu SaaS-Konvertern." },
      { en: "One normalised AST feeds five output formats (PDF, Word, EPUB, HTML, Reveal.js slides), so versions never drift apart.", de: "Ein normalisierter AST speist fünf Ausgabeformate (PDF, Word, EPUB, HTML, Reveal.js-Slides), sodass die Versionen nie auseinanderlaufen." },
      { en: "Published to the VS Code Marketplace, so conversion happens right inside the editor.", de: "Im VS Code Marketplace veröffentlicht, sodass die Konvertierung direkt im Editor passiert." },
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
      en: "MRI-based brain-tumour screening is slow and specialist-bound, and most ML research stops at a notebook. The goal was a model accurate enough to publish and a tool clinicians could actually open in a browser.",
      de: "MRT-basiertes Hirntumor-Screening ist langsam und an Spezialisten gebunden, und die meiste ML-Forschung endet im Notebook. Ziel war ein Modell, das genau genug für eine Publikation ist, und ein Tool, das man einfach im Browser öffnet.",
    },
    approach: [
      { en: "Train a convolutional classifier with transfer learning (EfficientNetB3 backbone) so it reaches strong accuracy on a limited MRI dataset.", de: "Einen CNN-Klassifikator per Transfer Learning (EfficientNetB3-Backbone) trainieren, damit er auf einem begrenzten MRT-Datensatz hohe Genauigkeit erreicht." },
      { en: "Wrap the model in a Flask web app: upload an MRI scan, get a prediction back in the browser.", de: "Das Modell in eine Flask-Web-App verpacken: MRT-Scan hochladen, Vorhersage im Browser erhalten." },
      { en: "Containerise with Docker so the exact same image runs locally and in the cloud.", de: "Mit Docker containerisieren, sodass exakt dasselbe Image lokal und in der Cloud läuft." },
      { en: "Provision AWS EC2 with Terraform and Bash, so the whole environment is created from code instead of the console.", de: "AWS EC2 mit Terraform und Bash provisionieren, sodass die gesamte Umgebung aus Code statt per Konsole entsteht." },
    ],
    architecture: [
      { en: "Model layer — transfer-learned CNN (EfficientNetB3) classifying MRI scans.", de: "Modell-Schicht — per Transfer Learning trainiertes CNN (EfficientNetB3), das MRT-Scans klassifiziert." },
      { en: "App layer — Flask web app for upload, inference and results.", de: "App-Schicht — Flask-Web-App für Upload, Inferenz und Ergebnisse." },
      { en: "Container layer — one Docker image, identical across environments.", de: "Container-Schicht — ein Docker-Image, identisch in allen Umgebungen." },
      { en: "Infra layer — AWS EC2 provisioned with Terraform, bootstrapped with Bash.", de: "Infra-Schicht — AWS EC2, mit Terraform provisioniert und per Bash eingerichtet." },
    ],
    impact: [
      { en: "Published as “Revolutionizing Brain Tumor Diagnosis with Convolutional Neural Networks” at FTNCT-06, December 2024.", de: "Veröffentlicht als „Revolutionizing Brain Tumor Diagnosis with Convolutional Neural Networks“ auf der FTNCT-06, Dezember 2024." },
      { en: "Went from a trained model to a publicly reachable web tool, with infrastructure that can be torn down and rebuilt from code.", de: "Vom trainierten Modell zu einem öffentlich erreichbaren Web-Tool, mit Infrastruktur, die sich aus Code ab- und wieder aufbauen lässt." },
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
  "systems-notebook": {
    problem: {
      en: "Most system design notes are static boxes and arrows: they show the components but not how a request actually moves, and they rarely cover the follow-up questions interviewers ask or the newer world of LLM and agentic systems.",
      de: "Die meisten System-Design-Notizen sind statische Kästen und Pfeile: Sie zeigen die Komponenten, aber nicht, wie ein Request tatsächlich durchläuft, und decken selten die Folgefragen in Interviews oder die neuere Welt der LLM- und Agentensysteme ab.",
    },
    approach: [
      { en: "Write every topic as one MDX file, so adding or editing a topic is a single file that shows up automatically.", de: "Jedes Thema als eine MDX-Datei schreiben, sodass ein neues oder geändertes Thema nur eine Datei ist, die automatisch erscheint." },
      { en: "Give each topic live, theme-aware Mermaid diagrams plus a playable walkthrough that animates the request hop by hop.", de: "Jedem Thema live gerenderte, theme-bewusste Mermaid-Diagramme geben, dazu einen abspielbaren Walkthrough, der den Request Hop für Hop animiert." },
      { en: "Turn the core trade-offs into simulators you can break: load balancer, hash ring, token bucket, CAP, cache eviction and sharding.", de: "Die zentralen Trade-offs in Simulatoren verwandeln, die man kaputt machen kann: Load Balancer, Hash Ring, Token Bucket, CAP, Cache-Eviction und Sharding." },
      { en: "Ship it as an offline-first PWA with progress, saved topics and notes stored only in the browser, so no account is ever needed.", de: "Als offline-fähige PWA ausliefern, mit Fortschritt, gespeicherten Themen und Notizen nur im Browser, sodass nie ein Konto nötig ist." },
    ],
    architecture: [
      { en: "Content layer — 185 MDX topics across 13 domains, with reusable components (Callout, QA, Compare, ProsCons, KeyNumbers, Walkthrough).", de: "Content-Schicht — 185 MDX-Themen in 13 Bereichen, mit wiederverwendbaren Komponenten (Callout, QA, Compare, ProsCons, KeyNumbers, Walkthrough)." },
      { en: "App layer — React 19 and Vite 8 with hash routing, so it runs on any static host; Cmd/Ctrl + K command palette and a radial quick-settings dial.", de: "App-Schicht — React 19 und Vite 8 mit Hash-Routing, sodass es auf jedem statischen Host läuft; Cmd/Ctrl + K Command Palette und ein radiales Quick-Settings-Menü." },
      { en: "Reading layer — 11 fonts including OpenDyslexic, focus mode and a reading ruler, all tuned per reader.", de: "Lese-Schicht — 11 Schriften inklusive OpenDyslexic, Fokusmodus und Leselineal, individuell einstellbar." },
      { en: "Delivery — vite-plugin-pwa (Workbox) for full offline use, built and published to GitHub Pages by GitHub Actions on every push.", de: "Delivery — vite-plugin-pwa (Workbox) für vollständige Offline-Nutzung, bei jedem Push per GitHub Actions gebaut und auf GitHub Pages veröffentlicht." },
    ],
    impact: [
      { en: "185 topics, 11 learning paths and a flashcard drill built from every interview question, in one place.", de: "185 Themen, 11 Lernpfade und ein Karteikarten-Drill aus allen Interviewfragen, an einem Ort." },
      { en: "Works fully offline and installs on iPhone, Android and desktop, with nothing leaving the reader's browser.", de: "Funktioniert vollständig offline und lässt sich auf iPhone, Android und Desktop installieren, ohne dass etwas den Browser verlässt." },
    ],
  },
};
