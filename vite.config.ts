import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import gzipPlugin from "rollup-plugin-gzip";
import { VitePWA } from "vite-plugin-pwa";
import { readFileSync } from "node:fs";

const SITE = "https://aryansin1234.github.io";

/* sitemap.xml + robots.txt, with one entry per case study (keys of caseStudyData are the slugs) */
function seoFiles(): Plugin {
  return {
    name: "seo-files",
    apply: "build",
    generateBundle() {
      const src = readFileSync(new URL("./src/assets/lib/caseStudyData.tsx", import.meta.url), "utf8");
      const slugs = [...src.matchAll(/^ {2}"?([a-z0-9-]+)"?: \{/gm)].map((m) => m[1]);
      const today = new Date().toISOString().slice(0, 10);
      const urls = [
        { loc: "/", priority: "1.0" },
        { loc: "/hire", priority: "0.8" },
        ...slugs.map((s) => ({ loc: `/projects/${s}`, priority: "0.7" })),
      ];
      const sitemap =
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((u) => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join("\n") +
        `\n</urlset>\n`;
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    seoFiles(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "favicon-32.png"],
      manifest: {
        name: "Aryan Singh — Agentic AI & Cloud Engineer",
        short_name: "Aryan Singh",
        description: "Agentic AI & cloud engineer who builds across the stack and keeps chasing whatever's next in tech.",
        theme_color: "#090e10",
        background_color: "#090e10",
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
        // This is a user site, so other GitHub Pages projects live on the same origin
        // (aryansin1234.github.io/<repo>/). Only serve the app shell for the portfolio's own
        // routes; every other path goes to the network so those sites can load and register
        // their own service workers.
        navigateFallbackAllowlist: [/^\/$/, /^\/index\.html$/, /^\/projects\/[^/]+\/?$/, /^\/(imprint|privacy|hire)\/?$/],
        // let the browser open files like the résumé PDF instead of the app shell
        navigateFallbackDenylist: [/\.pdf$/i],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: "CacheFirst",
            options: { cacheName: "google-fonts", expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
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

