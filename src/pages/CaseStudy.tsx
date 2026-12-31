import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import ScrollShot from "../components/ui/ScrollShot";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiGithub, FiCheck } from "react-icons/fi";
import Layout from "../layout/layout";
import ChatWidget from "../components/ChatWidget";
import Footer from "../components/Footer";
import { caseStudyData, type CaseStudySection } from "../assets/lib/caseStudyData";
import { META, keyOf, projects, marketplaceOf } from "../assets/lib/projectMeta";
import { slugify } from "../assets/lib/slug";
import { useLanguage } from "../context/language-context";
import { gsap, ScrollTrigger, useSmoothScroll } from "../lib/smooth";
import { useReveal } from "../components/ui/primitives";
import { usePageTitle } from "../lib/title";

const CHAPTERS = [
  { id: "overview", en: "Overview", de: "Überblick", ja: "概要" },
  { id: "problem", en: "Problem", de: "Problem", ja: "課題" },
  { id: "approach", en: "Approach", de: "Vorgehen", ja: "アプローチ" },
  { id: "architecture", en: "Architecture", de: "Architektur", ja: "アーキテクチャ" },
  { id: "impact", en: "Impact", de: "Ergebnis", ja: "成果" },
  { id: "stack", en: "Stack", de: "Stack", ja: "技術" },
] as const;

/* "Name — detail" → [name, detail] */
const splitLayer = (s: string) => {
  const i = s.indexOf(" — ");
  if (i === -1) return ["", s];
  const detail = s.slice(i + 3);
  return [s.slice(0, i), detail.charAt(0).toUpperCase() + detail.slice(1)];
};

const CaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
  const { scrollTo } = useSmoothScroll();
  const ref = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState<string>("overview");

  const index = projects.findIndex((p) => slugify(p.title) === slug);
  const project = index >= 0 ? projects[index] : undefined;
  const study = slug ? caseStudyData[slug] : undefined;
  const next = index >= 0 ? projects[(index + 1) % projects.length] : undefined;
  const prev = index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : undefined;
  const lang = (s: CaseStudySection) => (language === "DE" ? s.de : s.en);

  useReveal(ref, [slug, language]);
  usePageTitle(project ? project.title.split(" — ")[0] : t({ en: "Project not found", de: "Projekt nicht gefunden", ja: "プロジェクトが見つかりません" }));

  /* Next/previous swaps the slug without a route remount, so re-measure here too */
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(id);
  }, [slug]);

  /* Reading progress + current chapter */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
      let cur: string = CHAPTERS[0].id;
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = c.id;
      }
      setActive((p) => (p === cur ? p : cur));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [slug]);

  /* Phones: keep the active chapter chip visible in its scrolling row */
  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const list = document.querySelector<HTMLElement>(".cs-index ul");
    const chip = list?.querySelector<HTMLElement>("button.is-active");
    if (list && chip) list.scrollTo({ left: chip.offsetLeft - list.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  /* Hero entrance, cover reveal + parallax, architecture connectors */
  useLayoutEffect(() => {
    if (!project) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cs-title .wi",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.05, ease: "expo.out", delay: 0.1 },
      );
      gsap.fromTo(".cs-fade", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: "power3.out", delay: 0.35 });
      gsap.fromTo(
        ".cs-cover",
        { clipPath: "inset(12% 8% 12% 8% round 3rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2.4rem)",
          ease: "none",
          scrollTrigger: { trigger: ".cs-cover", start: "top 90%", end: "top 25%", scrub: true },
        },
      );
      gsap.utils.toArray<HTMLElement>(".cs-flow-link").forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 6%", toggleActions: "play reverse play reverse" } });
      });
    }, ref);
    return () => ctx.revert();
  }, [slug, language, project]);

  if (!project || !study) {
    return (
      <Layout>
        <main className="cs-missing wrap">
          <h1>{t({ en: "Project not found", de: "Projekt nicht gefunden", ja: "プロジェクトが見つかりません" })}</h1>
          <Link to="/#work" className="btn btn-ghost">
            <FiArrowLeft />
            <span>{t({ en: "All work", de: "Alle Projekte", ja: "すべての作品" })}</span>
          </Link>
        </main>
      </Layout>
    );
  }

  const meta = META[keyOf(project)];
  const [name, tagline] = project.title.split(" — ");
  const description =
    language === "JA" ? project.description_JA : language === "DE" ? project.description : project.description_EN;
  const titleWords = name.split(" ");

  return (
    <Layout>
      <main ref={ref} className="cs" style={{ ["--pc" as string]: project.colors.projectcolor }} key={slug}>
        {/* ── Hero ── */}
        <header className="cs-hero wrap">
          <div className="cs-top cs-fade">
            <Link to="/#work" className="cs-back">
              <FiArrowLeft />
              {t({ en: "All work", de: "Alle Projekte", ja: "すべての作品" })}
            </Link>
            <span className="mono cs-count">
              {t({ en: "Case study", de: "Fallstudie", ja: "ケーススタディ" })} {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <span className="mono cs-kind cs-fade">{meta.kind}</span>
          <h1 className="cs-title" aria-label={name}>
            {titleWords.map((w, i) => (
              <React.Fragment key={i}>
                <span className="w" aria-hidden="true">
                  <span className="wi">{w}</span>
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>
          <p className="cs-line cs-fade">{tagline ?? t(meta.line)}</p>

          <dl className="cs-meta cs-fade">
            <div>
              <dt className="mono">{t({ en: "Discipline", de: "Disziplin", ja: "分野" })}</dt>
              <dd>{meta.kind}</dd>
            </div>
            <div>
              <dt className="mono">{t({ en: "Stack", de: "Stack", ja: "技術" })}</dt>
              <dd>
                {project.technologies
                  .slice(0, 4)
                  .map((x) => x.name)
                  .join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="mono">{t({ en: "Status", de: "Status", ja: "状態" })}</dt>
              <dd>
                {project.deploymenturl
                  ? t({ en: "Live in production", de: "Live in Produktion", ja: "本番稼働中" })
                  : marketplaceOf(project)
                    ? t({ en: "On the VS Code Marketplace", de: "Im VS Code Marketplace", ja: "VS Code Marketplaceで公開" })
                    : t({ en: "Open source", de: "Open Source", ja: "オープンソース" })}
              </dd>
            </div>
            <div className="cs-meta-links">
              {project.deploymenturl && (
                <a className="btn btn-primary" data-magnetic="0.2" href={project.deploymenturl} target="_blank" rel="noreferrer">
                  <span>{t({ en: "Visit live", de: "Live ansehen", ja: "ライブを見る" })}</span>
                  <FiArrowUpRight />
                </a>
              )}
              {marketplaceOf(project) && (
                <a className="btn btn-primary" data-magnetic="0.2" href={marketplaceOf(project)} target="_blank" rel="noreferrer">
                  <span>VS Code</span>
                  <FiArrowUpRight />
                </a>
              )}
              {project.githuburl && (
                <a className={`btn ${project.deploymenturl || marketplaceOf(project) ? "btn-ghost" : "btn-primary"}`} data-magnetic="0.2" href={project.githuburl} target="_blank" rel="noreferrer">
                  <FiGithub />
                  <span>{t({ en: "Source", de: "Quellcode", ja: "ソース" })}</span>
                </a>
              )}
            </div>
          </dl>
        </header>

        <figure className="cs-cover wrap" data-cursor={project.deploymenturl ? "Live" : undefined}>
          <ScrollShot
            className="cs-cover-frame"
            src={project.image}
            alt={`${name} — preview`}
            mode={canHover ? "hover" : "auto"}
            hint={t({ en: "Hover to scroll the page", de: "Hovern zum Scrollen", ja: "ホバーでスクロール" })}
          />
        </figure>

        {/* ── Body ── */}
        <div className="cs-body wrap">
          <aside className="cs-index" aria-label={t({ en: "Chapters", de: "Kapitel", ja: "目次" })}>
            <span className="cs-index-track">
              <span className="cs-index-fill" ref={barRef} />
            </span>
            <ul>
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <button className={active === c.id ? "is-active" : ""} onClick={() => scrollTo(`#${c.id}`, { offset: -110 })}>
                    <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                    {t(c)}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="cs-chapters">
            <section id="overview" className="cs-ch">
              <h2 className="cs-h mono" data-reveal>
                01 · {t(CHAPTERS[0])}
              </h2>
              <p className="cs-lead" data-reveal>
                {description}
              </p>
              {meta.facts && (
                <ul className="cs-facts" data-reveal>
                  {meta.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </section>

            <section id="problem" className="cs-ch">
              <h2 className="cs-h mono" data-reveal>
                02 · {t(CHAPTERS[1])}
              </h2>
              <blockquote className="cs-problem" data-reveal>
                {lang(study.problem)}
              </blockquote>
            </section>

            <section id="approach" className="cs-ch">
              <h2 className="cs-h mono" data-reveal>
                03 · {t(CHAPTERS[2])}
              </h2>
              <ol className="cs-steps">
                {study.approach.map((s, i) => (
                  <li key={i} data-reveal data-delay={i * 0.05}>
                    <span className="cs-step-num">{String(i + 1).padStart(2, "0")}</span>
                    <p>{lang(s)}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="architecture" className="cs-ch">
              <h2 className="cs-h mono" data-reveal>
                04 · {t(CHAPTERS[3])}
              </h2>
              <ol className="cs-flow">
                {study.architecture.map((a, i) => {
                  const [layer, detail] = splitLayer(lang(a));
                  return (
                    <li key={i} className="cs-flow-item">
                      {i > 0 && <span className="cs-flow-link" aria-hidden="true" />}
                      <div className="cs-flow-card" data-reveal>
                        <span className="mono cs-flow-idx">L{i + 1}</span>
                        <div>
                          {layer && <strong>{layer}</strong>}
                          <p>{detail}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section id="impact" className="cs-ch">
              <h2 className="cs-h mono" data-reveal>
                05 · {t(CHAPTERS[4])}
              </h2>
              <ul className="cs-impact">
                {study.impact.map((s, i) => (
                  <li key={i} data-reveal data-delay={i * 0.06}>
                    <span className="cs-impact-check">
                      <FiCheck />
                    </span>
                    <p>{lang(s)}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="stack" className="cs-ch">
              <h2 className="cs-h mono" data-reveal>
                06 · {t(CHAPTERS[5])}
              </h2>
              <ul className="cs-stack" data-reveal>
                {project.technologies.map((tech) => (
                  <li key={tech.name}>
                    <span className="cs-stack-plate">
                      <img src={tech.icon} alt="" />
                    </span>
                    {tech.name}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* ── Next / previous ── */}
        {next && prev && (
          <nav className="cs-next wrap" aria-label={t({ en: "More case studies", de: "Weitere Fallstudien", ja: "他のケーススタディ" })}>
            <Link to={`/projects/${slugify(prev.title)}`} className="cs-prev-link">
              <FiArrowLeft />
              <span>
                <span className="mono">{t({ en: "Previous", de: "Zurück", ja: "前へ" })}</span>
                {prev.title.split(" — ")[0]}
              </span>
            </Link>
            <Link to={`/projects/${slugify(next.title)}`} className="cs-next-link" data-cursor={t({ en: "Next", de: "Weiter", ja: "次へ" })}>
              <span className="mono cs-next-label">{t({ en: "Next case study", de: "Nächste Fallstudie", ja: "次のケーススタディ" })}</span>
              <span className="cs-next-title">{next.title.split(" — ")[0]}</span>
              <span className="cs-next-kind mono">{META[keyOf(next)].kind}</span>
              <span className="cs-next-thumb">
                <img src={next.image} alt="" loading="lazy" />
              </span>
              <span className="cs-next-arrow">
                <FiArrowUpRight />
              </span>
            </Link>
          </nav>
        )}
      </main>
      <Footer />
      <ChatWidget />
    </Layout>
  );
};

export default CaseStudy;
