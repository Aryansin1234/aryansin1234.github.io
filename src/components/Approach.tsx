import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../context/language-context";
import { gsap, ScrollTrigger, useSmoothScroll } from "../lib/smooth";
import { SectionHead, useReveal } from "./ui/primitives";

const STEPS = [
  {
    title: { en: "Embed", de: "Eintauchen", ja: "現場に入る" },
    body: {
      en: "Sit with the people who feel the pain. Map the workflow, the data, the constraints — and what “done” means in their words, not mine.",
      de: "Mit den Betroffenen zusammensitzen. Workflow, Daten und Rahmenbedingungen verstehen — und was „fertig“ in ihren Worten bedeutet.",
      ja: "課題を抱える人の隣に座り、業務フロー・データ・制約、そして彼らの言葉での「完成」を把握します。",
    },
    when: "Day 0–2",
    ships: ["Problem brief, signed off", "Success metrics", "Data-access map"],
    tags: ["Discovery", "Stakeholders", "Scoping"],
    log: ["$ interview --with ops,eng,security", "→ 14 pain points · 3 worth automating"],
  },
  {
    title: { en: "Prototype", de: "Prototyp", ja: "プロトタイプ" },
    body: {
      en: "Agent PoC in days, not quarters. LangGraph routing, tool use and retrieval — wired to real data and demoed live with the customer.",
      de: "Agenten-PoC in Tagen statt Quartalen. LangGraph-Routing, Tool-Use und Retrieval — mit echten Daten, live beim Kunden demonstriert.",
      ja: "四半期ではなく数日でエージェントPoC。LangGraphルーティング、ツール利用、検索を実データにつなぎ、顧客の前でライブデモ。",
    },
    when: "Day 3–7",
    ships: ["Working agent demo", "Eval baseline", "Go / no-go call"],
    tags: ["LangGraph", "Tool use", "RAG", "Evals"],
    log: ['$ crew run --task "triage tickets"', "→ oracle → 3 agents · resolved in 41s"],
  },
  {
    title: { en: "Productionize", de: "Produktiv setzen", ja: "本番化" },
    body: {
      en: "Harden it for the real world: Kubernetes, IaC, SSO, audit logs, network policy and observability. Secure and boring by default.",
      de: "Für die echte Welt härten: Kubernetes, IaC, SSO, Audit-Logs, Netzwerk-Policies und Observability. Standardmäßig sicher und unspektakulär.",
      ja: "現実に耐える堅牢化：Kubernetes、IaC、SSO、監査ログ、ネットワークポリシー、可観測性。安全で退屈なのがデフォルト。",
    },
    when: "Week 2–4",
    ships: ["IaC + CI/CD", "SSO, audit & policies", "Dashboards & alerts"],
    tags: ["Kubernetes", "Terraform", "Istio", "XSUAA"],
    log: ["$ terraform apply && kubectl rollout status", '→ deployment "agent-api" rolled out'],
  },
  {
    title: { en: "Scale & hand off", de: "Skalieren & übergeben", ja: "拡張と引き継ぎ" },
    body: {
      en: "Measure, iterate, document. Feed field learnings back into the product so the next deployment ships faster than this one.",
      de: "Messen, iterieren, dokumentieren. Erkenntnisse aus dem Feld zurück ins Produkt spielen, damit das nächste Deployment schneller geht.",
      ja: "計測し、改善し、文書化する。現場の学びをプロダクトに還元し、次のデプロイをより速くします。",
    },
    when: "Ongoing",
    ships: ["Runbooks", "Product feedback loop", "Clean handover"],
    tags: ["Grafana", "Runbooks", "Feedback loops"],
    log: ["$ grafana --panel p95", "→ p95 420ms · 0 incidents · runbook.md shipped"],
  },
];

const TICKS = 72;

/*
 * A mission dial. Scrolling turns the rotor so the active phase sits under the gold
 * pointer, the arc fills, and the brief on the right swaps phase by phase.
 */
const Approach: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const rotorRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);
  const stRef = useRef<ScrollTrigger | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  useReveal(ref, [language]);

  const ARC = 2 * Math.PI * 176;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      let last = -1;
      const rot = gsap.quickTo(rotorRef.current, "--rot", { duration: 0.6, ease: "power3.out" });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".dial-stage",
          start: "top top+=100",
          end: () => `+=${window.innerHeight * 1.4}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const turns = gsap.utils.clamp(0, STEPS.length - 1, p * STEPS.length - 0.5);
            rot(-turns * (360 / STEPS.length));
            if (arcRef.current) arcRef.current.style.strokeDashoffset = String(ARC * (1 - p));
            const idx = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length * 0.999));
            if (idx !== last) {
              last = idx;
              setStep(idx);
            }
          },
        },
      });
      stRef.current = tl.scrollTrigger ?? null;
      return () => {
        stRef.current = null;
        setPinned(false);
      };
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  /* Desktop: jump to the middle of a phase's scroll band. Mobile: swipe the carousel to it. */
  const go = (i: number) => {
    const st = stRef.current;
    if (st) {
      scrollTo(st.start + (st.end - st.start) * ((i + 0.5) / STEPS.length));
      return;
    }
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (track && card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    setStep(i);
  };

  /* Mobile: keep the active tab visible in its scrolling row */
  useEffect(() => {
    if (pinned) return;
    const tabs = tabsRef.current;
    const tab = tabs?.children[step] as HTMLElement | undefined;
    if (tabs && tab) tabs.scrollTo({ left: tab.offsetLeft - tabs.offsetLeft - 16, behavior: "smooth" });
  }, [step, pinned]);

  /* Mobile carousel: the card nearest the left edge is the active phase */
  const onTrackScroll = () => {
    if (pinned) return;
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let best = 0;
    let bestD = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setStep((p) => (p === best ? p : best));
  };

  return (
    <section id="approach" ref={ref} className="section approach">
      <div className="wrap">
        <SectionHead
          index="02"
          label={t({ en: "Approach", de: "Ansatz", ja: "アプローチ" })}
          title={t({
            en: "From *field* to *fleet* in four moves.",
            de: "Vom *Feld* zur *Flotte* in vier Schritten.",
            ja: "*現場*から*本番*へ、4つのステップ。",
          })}
          aside={
            <p>
              {t({
                en: "Forward deployed means owning the outcome, not the ticket. This is how I take an ambiguous problem to a system people depend on.",
                de: "Forward Deployed heißt: Verantwortung für das Ergebnis, nicht für das Ticket. So bringe ich ein unklares Problem zu einem System, auf das sich Menschen verlassen.",
                ja: "フォワードデプロイドとは、チケットではなく成果を担うこと。曖昧な課題を人々が頼るシステムへ導く方法です。",
              })}
            </p>
          }
        />

        <div className={`dial-stage ${pinned ? "is-pinned" : ""}`}>
          <div className="dial">
            <svg className="dial-svg" viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="176" className="dial-track" />
              <circle
                ref={arcRef}
                cx="200"
                cy="200"
                r="176"
                className="dial-arc"
                style={{ strokeDasharray: ARC, strokeDashoffset: pinned ? ARC : 0 }}
              />
              {Array.from({ length: TICKS }).map((_, i) => {
                const a = (i / TICKS) * Math.PI * 2;
                const major = i % (TICKS / 4) === 0;
                const r1 = major ? 150 : 158;
                return (
                  <line
                    key={i}
                    x1={200 + Math.sin(a) * r1}
                    y1={200 - Math.cos(a) * r1}
                    x2={200 + Math.sin(a) * 164}
                    y2={200 - Math.cos(a) * 164}
                    className={major ? "dial-tick is-major" : "dial-tick"}
                  />
                );
              })}
              <circle cx="200" cy="200" r="118" className="dial-inner" />
            </svg>
            <span className="dial-pointer" />

            <div className="dial-rotor" ref={rotorRef}>
              {STEPS.map((s, i) => (
                <span
                  key={i}
                  className={`dial-label ${i === step ? "is-active" : ""}`}
                  style={{ ["--a" as string]: `${i * (360 / STEPS.length)}deg` }}
                >
                  <button className="dial-label-inner" onClick={() => go(i)}>
                    <b className="mono">0{i + 1}</b> {t(s.title)}
                  </button>
                </span>
              ))}
            </div>

            <div className="dial-core">
              <span className="dial-core-num" key={step}>
                0{step + 1}
              </span>
              <span className="mono dial-core-when">{STEPS[step].when}</span>
            </div>
          </div>

          <div className="dial-tabs" ref={tabsRef} role="tablist" aria-label={t({ en: "Phases", de: "Phasen", ja: "フェーズ" })}>
            {STEPS.map((st, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === step}
                className={`dial-tab ${i === step ? "is-active" : ""}`}
                onClick={() => go(i)}
              >
                <span className="mono">0{i + 1}</span>
                {t(st.title)}
              </button>
            ))}
          </div>

          <div className="dial-briefs" ref={trackRef} onScroll={onTrackScroll}>
            {STEPS.map((s, i) => (
              <article
                key={i}
                className={`brief ${!pinned || i === step ? "is-active" : ""} ${pinned && i < step ? "is-past" : ""}`}
              >
                <div className="brief-kicker mono">
                  <span>{t({ en: "Phase", de: "Phase", ja: "フェーズ" })} 0{i + 1}</span>
                  <span className="brief-rule" />
                  <span>{s.when}</span>
                </div>
                <h3 className="brief-title">{t(s.title)}</h3>
                <p className="brief-body">{t(s.body)}</p>
                <div className="brief-grid">
                  <div>
                    <span className="mono brief-label">{t({ en: "What ships", de: "Was geliefert wird", ja: "成果物" })}</span>
                    <ul className="brief-ships">
                      {s.ships.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="mono brief-label">{t({ en: "Toolkit", de: "Werkzeuge", ja: "ツール" })}</span>
                    <ul className="chips">
                      {s.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="brief-log mono">
                  <span className="brief-cmd">{s.log[0]}</span>
                  <span className="brief-out">{s.log[1]}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
