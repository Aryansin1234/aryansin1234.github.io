/*
 * Privacy-friendly visit stats via GoatCounter: no cookies, no personal data, free for
 * personal sites. Set VITE_GOATCOUNTER to your GoatCounter code (the "aryan" in
 * aryan.goatcounter.com) to switch it on; without it every call here does nothing.
 */
type GC = { count: (o: { path: string; title?: string; event?: boolean }) => void };
declare global {
  interface Window {
    goatcounter?: GC & { no_onload?: boolean };
  }
}

const CODE = import.meta.env.VITE_GOATCOUNTER as string | undefined;
const queue: Parameters<GC["count"]>[0][] = [];
let loading = false;

function load() {
  if (!CODE || loading || typeof window === "undefined") return;
  // local previews shouldn't skew the numbers
  if (/^(localhost|127\.|192\.168\.)/.test(location.hostname)) return;
  loading = true;
  // the router reports page views itself, so the script must not count on load
  window.goatcounter = { no_onload: true } as Window["goatcounter"];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
  s.onload = () => queue.splice(0).forEach((q) => window.goatcounter?.count(q));
  document.head.appendChild(s);
}

function send(o: Parameters<GC["count"]>[0]) {
  if (!CODE) return;
  load();
  if (window.goatcounter?.count) window.goatcounter.count(o);
  else queue.push(o);
}

export const trackPage = (path: string) => send({ path, title: document.title });

/** named events, e.g. "resume-open", "project/crew", "hire-print" */
export const trackEvent = (name: string) => send({ path: name, title: name, event: true });
