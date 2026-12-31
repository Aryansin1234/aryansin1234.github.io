import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { navLinks, sideBarLeftSocials, sideBarRightMail } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { gsap, useSmoothScroll } from "../lib/smooth";
import { SplitWords } from "./ui/primitives";
import FlowField from "./ui/FlowField";

const NAME = "Aryan Singh";

function useIst() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { scrollTo: smoothTo } = useSmoothScroll();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onHome = pathname === "/" || pathname === "/imprint" || pathname === "/privacy";
  // section links jump home first when we're on a case study page
  const scrollTo = (target: string | number) => {
    if (typeof target === "string" && target.startsWith("#") && !onHome) navigate(`/${target}`);
    else smoothTo(target);
  };
  const ref = useRef<HTMLElement>(null);
  const giantRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const time = useIst();
  const [copied, setCopied] = useState(false);

  /* Giant name rises letter by letter as the footer comes in */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // plays once it enters, so a stale scroll measurement can never leave it half-risen
      gsap.fromTo(
        ".fg-ch",
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.035,
          scrollTrigger: { trigger: ".foot-giant", start: "top 95%", toggleActions: "play none none reverse" },
        },
      );
      gsap.fromTo(
        ".foot-cta-title .wi",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: ".foot-cta", start: "top 85%", toggleActions: "play none none reverse" } },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  /* Size the giant name so it spans the container exactly, whatever the viewport */
  useLayoutEffect(() => {
    const el = giantRef.current;
    if (!el) return;
    const fit = () => {
      const inner = el.querySelector<HTMLElement>(".foot-giant-inner");
      if (!inner) return;
      el.style.fontSize = "100px";
      const natural = inner.getBoundingClientRect().width;
      const avail = el.clientWidth;
      // 4% slack leaves room for letters to thicken under the cursor
      if (natural > 0) el.style.fontSize = `${(avail / natural) * 100 * 0.96}px`;
    };
    fit();
    document.fonts?.ready.then(fit).catch(() => {});
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* Letters near the pointer thicken (variable weight), like the hero */
  useEffect(() => {
    const giant = giantRef.current;
    if (!giant || !window.matchMedia("(hover: hover)").matches) return;
    const chars = Array.from(giant.querySelectorAll<HTMLElement>(".fg-ch"));
    const setters = chars.map((el) => ({ el, w: gsap.quickTo(el, "--wght", { duration: 0.6, ease: "power3.out" }) }));
    const onMove = (e: PointerEvent) => {
      setters.forEach(({ el, w }) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
        const f = Math.max(0, 1 - d / (r.height * 1.1));
        w(400 + f * f * 220);
      });
    };
    const onLeave = () => setters.forEach(({ w }) => w(500));
    giant.addEventListener("pointermove", onMove);
    giant.addEventListener("pointerleave", onLeave);
    return () => {
      giant.removeEventListener("pointermove", onMove);
      giant.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* Back-to-top ring shows overall page progress */
  useEffect(() => {
    const C = 2 * Math.PI * 30;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(C * (1 - p));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sideBarRightMail.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = sideBarRightMail.link;
    }
  };

  const ctaWords = t({ en: "Got something worth *shipping?*", de: "Etwas, das es wert ist, *ausgeliefert* zu werden?", ja: "*出荷*する価値のあるもの、ありますか？" });
  const ringText = "LET'S TALK · AGENTIC AI · CLOUD · OPEN TO NEW ROLES · ";

  return (
    <footer className="footer" ref={ref}>
      <div className="wrap">
        {/* CTA band */}
        <div className="foot-cta">
          <FlowField className="foot-flow" />
          <h2 className="foot-cta-title">
            <SplitWords text={ctaWords} />
          </h2>
          <button className="foot-badge" data-magnetic="0.35" onClick={() => scrollTo("#contact")} aria-label="Go to contact">
            <svg viewBox="0 0 200 200" className="foot-badge-ring" aria-hidden="true">
              <defs>
                <path id="foot-ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#foot-ring-path">{ringText}</textPath>
              </text>
            </svg>
            <span className="foot-badge-core">
              <FiArrowUpRight />
            </span>
          </button>
        </div>

        {/* Columns */}
        <div className="foot-cols">
          <div className="foot-col foot-col--lead">
            <span className="mono foot-label">{t({ en: "Currently", de: "Aktuell", ja: "現在" })}</span>
            <p className="foot-lead">
              {t({
                en: "STAR Scholar at SAP Labs India on the AI Learning Enablement team, teaching RAG and agentic AI and building the tools behind it.",
                de: "STAR Scholar bei SAP Labs India im AI Learning Enablement Team – vermittelt RAG und Agentic AI und baut die Tools dahinter.",
                ja: "SAP Labs India STARスカラー（AIラーニング推進チーム）。RAGとエージェントAIを教え、その裏側のツールを開発中。",
              })}
            </p>
            <div className="foot-mail">
              <a href={sideBarRightMail.link}>{sideBarRightMail.text}</a>
              <button onClick={copy} aria-label="Copy email" className={copied ? "is-done" : ""}>
                {copied ? <FiCheck /> : <FiCopy />}
              </button>
            </div>
          </div>

          <nav className="foot-col" aria-label="Footer">
            <span className="mono foot-label">{t({ en: "Index", de: "Index", ja: "目次" })}</span>
            <ul>
              {navLinks
                .filter((l) => l.hash !== "#home")
                .map((l, i) => (
                  <li key={l.hash}>
                    <button className="foot-link" onClick={() => scrollTo(l.hash)}>
                      <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                      {t(l)}
                    </button>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="foot-col">
            <span className="mono foot-label">{t({ en: "Elsewhere", de: "Anderswo", ja: "リンク" })}</span>
            <ul>
              {sideBarLeftSocials.map((s) => (
                <li key={s.link}>
                  <a className="foot-link" href={s.link} target="_blank" rel="noreferrer">
                    {s.altimgname} <FiArrowUpRight className="foot-link-arrow" />
                  </a>
                </li>
              ))}
              <li>
                <a className="foot-link" href="/Aryan%20Singh%20Resume.pdf" target="_blank" rel="noreferrer">
                  {t({ en: "Résumé", de: "Lebenslauf", ja: "履歴書" })} <FiArrowUpRight className="foot-link-arrow" />
                </a>
              </li>
              <li>
                <button className="foot-link" onClick={() => navigate("/hire")}>
                  {t({ en: "Hiring pack", de: "Recruiting-Paket", ja: "採用資料" })} <FiArrowUpRight className="foot-link-arrow" />
                </button>
              </li>
            </ul>
          </div>

          <div className="foot-col foot-col--meta">
            <span className="mono foot-label">{t({ en: "Bengaluru, IN", de: "Bengaluru, IN", ja: "ベンガルール" })}</span>
            <span className="foot-time">
              {time} <small className="mono">IST</small>
            </span>
            <span className="mono foot-coords">12.9716° N · 77.5946° E</span>
            <button className="foot-top" onClick={() => scrollTo(0)} aria-label="Back to top" data-magnetic="0.3">
              <span className="foot-top-ring">
                <svg viewBox="0 0 68 68" className="foot-top-svg" aria-hidden="true">
                  <circle cx="34" cy="34" r="30" className="foot-top-track" />
                  <circle
                    ref={ringRef}
                    cx="34"
                    cy="34"
                    r="30"
                    className="foot-top-fill"
                    style={{ strokeDasharray: 2 * Math.PI * 30, strokeDashoffset: 2 * Math.PI * 30 }}
                  />
                </svg>
                <FiArrowUp />
              </span>
              <span className="mono foot-top-label">{t({ en: "Back to top", de: "Nach oben", ja: "トップへ" })}</span>
            </button>
          </div>
        </div>

        {/* Giant name */}
        <div className="foot-giant" ref={giantRef} aria-hidden="true">
          <span className="foot-giant-inner">
            {NAME.split("").map((c, i) => (
              <span className={`fg-ch ${i > 5 ? "is-serif" : ""}`} key={i}>
                {c === " " ? "\u00a0" : c}
              </span>
            ))}
          </span>
        </div>

        {/* Bottom bar */}
        <div className="foot-bottom">
          <span className="mono">© {new Date().getFullYear()} Aryan Singh</span>
          <span className="mono foot-built">
            {t({ en: "Built with", de: "Gebaut mit", ja: "使用技術" })} React · Three.js · GSAP · Lenis
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
