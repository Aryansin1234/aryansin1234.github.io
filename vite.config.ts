import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import gzipPlugin from "rollup-plugin-gzip";
import { VitePWA } from "vite-plugin-pwa";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "favicon-32.png"],
      manifest: {
        name: "Aryan Singh — Forward Deployed Engineer",
        short_name: "Aryan Singh",
        description: "Forward Deployed Engineer building agentic AI systems and shipping them on cloud-native infrastructure.",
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
        navigateFallbackAllowlist: [/^\/$/, /^\/index\.html$/, /^\/projects\/[^/]+\/?$/, /^\/(imprint|privacy)\/?$/],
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

