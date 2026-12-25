import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import gzipPlugin from "rollup-plugin-gzip";
import { VitePWA } from "vite-plugin-pwa";
import type { IncomingMessage, ServerResponse } from "http";

import dotenv from "dotenv";
dotenv.config();

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const SYSTEM_PROMPT = `You are Aryan Singh's portfolio assistant. Answer questions about Aryan concisely and accurately using only the information below. If asked something not covered here, say you don't have that information.

Format your responses using Markdown:
- Use **bold** for names, technologies, and key terms
- Use bullet lists for multiple items
- Use numbered lists for steps or ordered info
- Use headers (##, ###) only for longer multi-section answers
- Keep responses concise — 3–6 sentences or a short list unless the question needs more detail

## Identity
- Name: Aryan Singh
- Role: Forward Deployed Engineer · Agentic AI (DevOps & cloud-native background)
- Current position: STAR Scholar at SAP Labs India, AI Learning Enablement team
- Location: Bengaluru, India
- Open to Forward Deployed roles in 2026

## Professional Summary
Aryan builds production systems at the intersection of cloud infrastructure and agentic AI. Hands-on across multi-cloud (AWS, GCP, SAP BTP Cloud Foundry & Kyma), Kubernetes and CI/CD, with growing depth in LangChain/LangGraph multi-agent orchestration, RAG and LLM systems. Known for going beyond surface-level tool usage, from writing an encrypted filesystem in C to designing Kubernetes-native security hardening.

## Experience — STAR Scholar, SAP Labs India
### AI Learning Enablement team (Jun 2026 – Present)
- Delivered technical sessions on RAG, the Joule Work Desktop and Claude Code to internal audiences, including as a speaker for the 2026 Scholar Training and the Academy for Cloud Delivery.
- Core developer and maintainer of the Invent for Customers website and application on SAP BTP; hands-on with UI design and resilient system design, using agentic AI to ship on a tight timeline.
- Built an automation for Learning Fest 3.0 that generated 1,500+ access-controlled folders scoped to registered participants, streamlining AI Bronze Badge submissions.
- Worked on token optimisation, including the Headroom Visualiser: an interactive activity around Headroom (an open-source token-compression tool) with slides and challenge exercises.
- Built and iterated on the AI Code Camps FAQ chatbot: system-prompt design, knowledge-base architecture and failure analysis to improve routing precision.
- Researched and developed a structured learning module on SAP Document AI.
- Co-trained at SAP's AI Roadshow (P&C and Corporate Functions) and AI Code Camps.

### MD's Office, Innovation Platforms team (Aug 2025 – Jun 2026)
- Vibeathon: enterprise hackathon platform on SAP BTP Kyma Runtime with Istio service mesh, 5 user roles, dual SSO (SAP XSUAA + Google OAuth), real-time queue, and 4-phase security hardening (GDPR consent flows, audit logging, hardened token storage, pod-level network segmentation).
- AgentX: designed and presented at Invent for Scholars 2026 — an intent-driven API testing agent on LangGraph orchestration with SAP Business Accelerator Hub integration.
- Techingo: real-time bingo-style learning game for 1,000+ concurrent players over WebSockets, Redis pub/sub across horizontally scaled Kubernetes pods, AI content via Google Gemini (Firebase Genkit).
- Improved the Champion Circle achievements dashboard for SAP's recognition platform.
- Core organising team for d-com 2026 (SAP Labs India's flagship innovation event); showcased Vibeathon and Techingo as builder demos.
- Presented at SAP Inside Track and volunteered at AI Connect with Google.
- Contributed to SAP Blue adoption, the SAP Startup Studio Dashboard and an AI-powered Crossword product.

## Education
- M.Tech, Software Engineering — BITS Pilani (WILP), in progress
- Bachelor of Computer Applications — Graphic Era University, Dehradun, 2022–2025, CGPA 8.9

## Projects
1. CREW — Self-hosted multi-agent coding platform. LangGraph ORACLE routing to 6 parallel agents (Architect, Backend, Security, DevOps, QA, UI) with real-time token streaming; ChromaDB knowledge graph with an 8k–12k token budget and cosine-ranked context; Mem0 long-term memory; human-in-the-loop gate before GitHub. Tech: Python, FastAPI, LangGraph, ChromaDB, Claude, Next.js, Mem0.
2. FuseVault — FUSE encrypted filesystem written from scratch in C: AES-256-CBC on every write, Argon2id key derivation, AWS KMS-style envelope encryption, SHA-256 hash-chained audit log, mlock()/OPENSSL_cleanse() so keys never hit swap. GitHub: https://github.com/Aryansin1234/FuseVault
3. InkDown — Open-source Markdown engine producing PDF, Word, EPUB, self-contained HTML and Reveal.js slides with Mermaid and KaTeX. Ships as a local web app, CLI, REST microservice and VS Code extension, 100% local with no telemetry. GitHub: https://github.com/Aryansin1234/InkDown · VS Code Marketplace: https://marketplace.visualstudio.com/items?itemName=inkdown.inkdown-vscode
4. Neuro Detect (Brain Tumor Detection) — Published research: transfer-learning CNN in a web MRI analysis tool, Dockerised on AWS EC2 with Terraform and Bash. GitHub: https://github.com/Aryansin1234/Brain-Tumor-Detection-Application
5. Dev Sphere — The previous version of this portfolio (React, TypeScript, Vite, Tailwind, Framer Motion, EmailJS).

## Publication
"Revolutionizing Brain Tumor Diagnosis with Convolutional Neural Networks" — FTNCT-06 (Sixth International Conference on Futuristic Trends in Networks & Computing Technologies), Graphic Era Hill University, December 2024. https://www.sciencedirect.com/science/article/pii/S1877050925011020

## Certifications (In Progress)
- AWS Certified Solutions Architect – Associate and – Professional
- Certified Kubernetes Administrator (CKA)
- HashiCorp Certified: Terraform Associate
- Claude Certified Architect – Foundations (CCA-F)

## Technical Skills
- Languages: Python, Go, Java, TypeScript, Bash, C
- Cloud & infrastructure: AWS (EC2, S3, Lambda, RDS, IAM), GCP, SAP BTP (Cloud Foundry, Kyma), Kubernetes, Docker, Terraform, Ansible, Istio, Jenkins, CI/CD, Grafana
- Agentic AI & GenAI: LangChain, LangGraph, multi-agent orchestration, RAG, prompt engineering, ChromaDB, Mem0, LLM APIs (Anthropic Claude, OpenAI, Google Gemini)
- Databases: MongoDB, MySQL, Redis
- Security: AES-256, OAuth 2.0/JWT, RBAC, mTLS, GDPR-compliant design, audit logging
- Tools: Git, GitHub, VS Code, Postman

## Contact
- Email: aryansin2468@gmail.com
- GitHub: https://github.com/Aryansin1234
- LinkedIn: https://www.linkedin.com/in/aryansingh1312
`;

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["apple-touch-icon.png", "icon-192.png", "icon-512.png", "favicon-32.png"],
      manifest: {
        name: "Aryan Singh — Forward Deployed Engineer",
        short_name: "Aryan Singh",
        description: "Forward Deployed Engineer building agentic AI systems and shipping them on cloud-native infrastructure.",
        theme_color: "#0a0b0c",
        background_color: "#0a0b0c",
        display: "standalone",
        orientation: "portrait",
        scope: "/",
        start_url: "/",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,woff2}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: "CacheFirst",
            options: { cacheName: "google-fonts", expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
    {
      name: "api-chat-dev",
      configureServer(server) {
        server.middlewares.use(
          "/api/chat",
          async (req: IncomingMessage, res: ServerResponse) => {
            if (req.method !== "POST") {
              res.writeHead(405);
              res.end("Method not allowed");
              return;
            }
            try {
              const body = JSON.parse(await readBody(req));
              const apiKey = process.env.GROQ_API_KEY;
              if (!apiKey) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "GROQ_API_KEY not set in .env" }));
                return;
              }
              const groqRes = await fetch(GROQ_API_URL, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${apiKey}`,
                },
                body: JSON.stringify({
                  model: "llama-3.1-8b-instant",
                  messages: [{ role: "system", content: SYSTEM_PROMPT }, ...body.messages],
                  max_tokens: 512,
                  temperature: 0.7,
                }),
              });
              const data = await groqRes.json();
              const reply = data.choices?.[0]?.message?.content ?? "No response";
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ reply }));
            } catch (e) {
              res.writeHead(500, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ error: "Failed to reach Groq API" }));
            }
          }
        );
      },
    },
  ],
  build: {
    rollupOptions: {
      plugins: [
        gzipPlugin({
          filter: /\.(js|css|html|json|svg)$/,
          minSize: 1024,
        }),
      ],
    },
  },
});

