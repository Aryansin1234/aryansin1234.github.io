import React, { useLayoutEffect, useRef, useState } from "react";
import ScrollShot from "./ui/ScrollShot";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { liveTickerData } from "../assets/lib/data";
import { META, keyOf, projects, type Project } from "../assets/lib/projectMeta";
import { slugify } from "../assets/lib/slug";
import { useLanguage } from "../context/language-context";
import { gsap } from "../lib/smooth";
import { SectionHead, useReveal } from "./ui/primitives";
import GitHubActivity from "./GitHubActivity";

const Work: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  useReveal(ref, [language]);

  const [featured, ...rest] = projects;
  const desc = (p: Project) => (language === "DE" ? p.description : language === "JA" ? p.description_JA : p.description_EN);
  const fMeta = META[keyOf(featured)];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feature-media img",
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: "none",
          scrollTrigger: { trigger: ".feature", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>(".wrow-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "expo.inOut", scrollTrigger: { trigger: line, start: "top 92%", end: "bottom 6%", toggleActions: "play reverse play reverse" } },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [language]);

  /* Floating preview that trails the cursor over the list */
  useLayoutEffect(() => {
    const el = previewRef.current;
    const section = ref.current;
    if (!el || !section || !window.matchMedia("(hover: hover)").matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const rTo = gsap.quickTo(el, "rotation", { duration: 0.8, ease: "power3.out" });
    let lastX = 0;
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
      rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    section.addEventListener("pointermove", onMove);
    return () => section.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section id="work" ref={ref} className="section work">
      <div className="wrap">
        <SectionHead
          index="03"
          label={t({ en: "Selected work", de: "Ausgewählte Projekte", ja: "プロジェクト" })}
          title={t({ en: "Things I've *shipped.*", de: "Was ich *gebaut* habe.", ja: "*出荷*してきたもの" })}
          aside={
            <p>
              {t({
                en: "Agent platforms, encrypted filesystems, ML in production and the tooling in between. Each one has a case study.",
                de: "Agenten-Plattformen, verschlüsselte Dateisysteme, ML in Produktion und Tooling dazwischen. Zu jedem gibt es eine Fallstudie.",
                ja: "エージェント基盤、暗号化ファイルシステム、本番ML、その間のツール群。すべてにケーススタディがあります。",
              })}
            </p>
          }
        />

        {/* Featured project */}
        <article className="feature" data-reveal style={{ ["--pc" as string]: featured.colors.projectcolor }}>
          <Link to={`/projects/${slugify(featured.title)}`} className="feature-media" data-cursor={t({ en: "View", de: "Ansehen", ja: "見る" })}>
            <img src={featured.image} alt={featured.title} loading="lazy" />
            <span className="feature-badge mono">
              <span className="status-dot" /> {t({ en: "Featured", de: "Highlight", ja: "注目" })} · 01
            </span>
          </Link>
          <div className="feature-info">
            <span className="mono feature-kind">{fMeta.kind}</span>
            <h3 className="feature-title">{featured.title.split(" — ")[0]}</h3>
            <p className="feature-line">{t(fMeta.line)}</p>
            <p className="feature-desc">{desc(featured)}</p>
            {fMeta.facts && (
              <ul className="feature-facts">
                {fMeta.facts.map((f) => (
                  <li key={f}>
                    <span className="feature-fact-dot" />
                    {f}
                  </li>
                ))}
              </ul>
            )}
            <ul className="chips">
              {featured.technologies.map((tech) => (
                <li className="chip" key={tech.name}>
                  {tech.name}
                </li>
              ))}
            </ul>
            <div className="feature-links">
              <Link className="btn btn-primary" data-magnetic="0.2" to={`/projects/${slugify(featured.title)}`}>
                <span>{t({ en: "Read case study", de: "Fallstudie lesen", ja: "ケーススタディ" })}</span>
                <FiArrowUpRight />
              </Link>
              {featured.githuburl && (
                <a className="btn btn-ghost" data-magnetic="0.2" href={featured.githuburl} target="_blank" rel="noreferrer">
                  <FiGithub />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </article>

        {/* Index of the rest */}
        <div className="wlist-head mono" data-reveal>
          <span>No.</span>
          <span>{t({ en: "Project", de: "Projekt", ja: "プロジェクト" })}</span>
          <span>{t({ en: "Discipline", de: "Disziplin", ja: "分野" })}</span>
          <span>Stack</span>
          <span />
        </div>
        <ul className={`wlist ${hover !== null ? "is-hovering" : ""}`} onMouseLeave={() => setHover(null)}>
          {rest.map((p, i) => {
            const m = META[keyOf(p)];
            return (
              <li key={p.title} className={hover === i ? "is-hover" : ""} onMouseEnter={() => setHover(i)}>
                <Link to={`/projects/${slugify(p.title)}`} className="wrow" style={{ ["--pc" as string]: p.colors.projectcolor }}>
                  <span className="mono wrow-idx">{String(i + 2).padStart(2, "0")}</span>
                  <span className="wrow-main">
                    <span className="wrow-title">{p.title}</span>
                    <span className="wrow-line-text">{t(m.line)}</span>
                  </span>
                  <span className="mono wrow-kind">{m.kind}</span>
                  <span className="mono wrow-stack">
                    {p.technologies
                      .slice(0, 3)
                      .map((x) => x.name)
                      .join(" · ")}
                  </span>
                  <span className="wrow-arrow">
                    <FiArrowUpRight />
                  </span>
                  <ScrollShot className="wrow-thumb" src={p.image} mode="auto" />
                </Link>
                <span className="wrow-line" />
              </li>
            );
          })}
        </ul>

        <GitHubActivity />

        <a className="wmore" href="https://github.com/Aryansin1234" target="_blank" rel="noreferrer" data-reveal>
          <span className="mono">({String(projects.length + 1).padStart(2, "0")})</span>
          <span className="wmore-title">{t(liveTickerData.content)}</span>
          <FiArrowUpRight className="wmore-icon" />
        </a>
      </div>

      <div ref={previewRef} className={`wpreview ${hover !== null ? "is-on" : ""}`} aria-hidden="true">
        <div className="wpreview-strip" style={{ transform: `translateY(${-(hover ?? 0) * 100}%)` }}>
          {rest.map((p, i) => (
            <div className="wpreview-item" key={p.title} style={{ ["--pc" as string]: p.colors.projectcolor }}>
              {/* the hovered project's page pans top to bottom while it's shown */}
              <ScrollShot src={p.image} mode={hover === i ? "auto" : "still"} />
            </div>
          ))}
        </div>
        <span className="wpreview-cta mono">{t({ en: "View case study", de: "Fallstudie ansehen", ja: "ケーススタディを見る" })}</span>
      </div>
    </section>
  );
};

export default Work;
