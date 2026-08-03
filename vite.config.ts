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
- Role: DevOps & Agentic AI Engineer
- Current position: STAR Scholar at SAP Labs India
- Education: M.Tech student at BITS Pilani
- Location: Bengaluru, India

## Professional Summary
Aryan builds production systems at the intersection of cloud infrastructure and agentic AI — from LangGraph-based multi-agent platforms to Kubernetes-native deployments on SAP BTP. He goes beyond surface-level tool usage to understand systems at a fundamental level.

## Work Experience at SAP Labs India (Sept 2025 – Present)
- Built Vibeathon: enterprise hackathon platform on SAP BTP Kyma Runtime with Istio service mesh, 5 user roles, dual SSO (SAP XSUAA + Google OAuth), real-time queue system, GDPR-compliant consent flows, structured audit logging, and pod-level network segmentation.
- Built Techingo: real-time bingo-style learning game for 1,000+ concurrent players over WebSockets, Redis pub/sub for state sync across horizontally-scaled Kubernetes pods, AI-generated content via Google Gemini (Firebase Genkit).
- Designed AgentX: intent-driven API testing service built on LangGraph agent orchestration with SAP Business Accelerator Hub integration, for InVent for Scholars 2026 hackathon.
- Architected AI-powered FAQ bot for Microsoft Teams using Power Automate and Azure OpenAI, confidence-score-based routing and self-improvement feedback loop for the SAP AI Learning team.
- Delivered Champions Circle achievements dashboard and contributed to SAP Blue platform adoption initiatives.

## Projects
1. InkDown — Self-hosted Markdown-to-document converter. Two-stage pipeline: remark AST Smart Analyzer + Puppeteer PDF + Pandoc Word. REST API, CLI, live-preview web UI. GitHub: https://github.com/Aryansin1234/InkDown
2. FuseVault — Custom encrypted FUSE filesystem in C. AES-256-CBC per-file encryption, Argon2id key derivation, SHA-256 hash-chained audit log, secure memory with mlock()/OPENSSL_cleanse(), animated TUI, Dockerized. GitHub: https://github.com/Aryansin1234/FuseVault
3. Neuro Detect — Flask app for brain tumor detection using EfficientNetB3, deployed on AWS with Kubernetes, Terraform infra, Jenkins CI/CD. Live: https://neurodetect.devopsjourney.tech/
4. Dev Sphere — This portfolio. React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, multi-language (EN/DE/JA).
5. CREW — Self-hosted multi-agent coding platform. LangGraph ORACLE routing to 6 agents (Architect, Backend, Security, DevOps, QA, UI), ChromaDB semantic knowledge graph, Mem0 long-term memory, human-in-the-loop approval gate.

## Certifications (In Progress)
- AWS Certified Solutions Architect – Associate & Professional
- Certified Kubernetes Administrator (CKA)
- HashiCorp Certified: Terraform Associate
- Claude Certified Architect – Foundations (CCA-F)

## Technical Skills
- Cloud & DevOps: AWS, GCP, SAP BTP, Docker, Kubernetes, Terraform, Ansible, ArgoCD, Jenkins, Pulumi, Istio, Prometheus, Grafana
- AI/ML: LangChain, LangGraph, Claude API, Mem0, ChromaDB, FastAPI
- Languages: Python, Go, TypeScript, JavaScript, C, Bash
- Databases: MongoDB, Redis, MySQL
- Frontend: React, Next.js, Tailwind CSS, Framer Motion

## Personal
- Interests: Music, gaming, traveling, emerging tech
- Goal: Stay updated across DevOps, AI, Security, Cloud
- Believes in continuous learning as a life principle

## Contact
- GitHub: https://github.com/Aryansin1234
- Portfolio: https://creative-portfolio-bay.vercel.app/`;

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
        name: "Aryan Singh | DevOps & Cloud",
        short_name: "Aryan Singh",
        description: "DevOps & Agentic AI Engineer portfolio",
        theme_color: "#0f172a",
        background_color: "#0f172a",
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

