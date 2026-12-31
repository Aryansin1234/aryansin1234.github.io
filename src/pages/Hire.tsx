import React, { useState } from "react";
import { Link } from "react-router-dom";
import QRCode from "react-qr-code";
import { FiArrowLeft, FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail, FiPrinter } from "react-icons/fi";
import Layout from "../layout/layout";
import { experience, education, publication } from "../assets/lib/experienceData";
import { skillsDataAI, skillsDataDesign, skillsDataWeb, sideBarRightMail } from "../assets/lib/data";
import { certificationsData } from "../assets/lib/certificationsData";
import { META, keyOf, projects } from "../assets/lib/projectMeta";
import { slugify } from "../assets/lib/slug";
import { useLanguage } from "../context/language-context";
import { usePageTitle } from "../lib/title";
import { trackEvent } from "../lib/analytics";

const SITE = "https://aryansin1234.github.io";
const RESUME = "/Aryan%20Singh%20Resume.pdf";
const EMAIL = sideBarRightMail.text;

const SKILLS = [...skillsDataAI, ...skillsDataWeb, ...skillsDataDesign].map((g) => ({
  group: g.skillsTitle,
  items: g.skills.map((s) => s.title),
}));

const CERTS = certificationsData.map((c) => c.title);

/*
 * The recruiter one-pager: everything needed to forward Aryan internally on a single
 * sheet, with print / save-as-PDF styling so it comes out as a clean A4 page.
 */
const Hire: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  usePageTitle(t({ en: "Hiring pack", de: "Recruiting-Paket", ja: "採用資料" }));

  const top = projects.slice(0, 3);

  const copy = async () => {
    trackEvent("hire-copy-email");
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = sideBarRightMail.link;
    }
  };

  const print = () => {
    trackEvent("hire-print");
    window.print();
  };

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Opportunity for Aryan Singh")}&body=${encodeURIComponent(
    "Hi Aryan,\n\nI came across your portfolio and would like to talk about a role:\n\n",
  )}`;

  return (
    <Layout>
      <main className="hire">
        <div className="wrap">
          <div className="hire-bar">
            <Link to="/" className="cs-back mono">
              <FiArrowLeft /> {t({ en: "Portfolio", de: "Portfolio", ja: "ポートフォリオ" })}
            </Link>
            <div className="hire-actions">
              <button className="btn btn-primary" onClick={print} data-magnetic="0.2">
                <FiPrinter />
                <span>{t({ en: "Print / save PDF", de: "Drucken / PDF", ja: "印刷 / PDF保存" })}</span>
              </button>
              <a className="btn btn-ghost" href={RESUME} target="_blank" rel="noreferrer" data-magnetic="0.2">
                <FiDownload />
                <span>{t({ en: "Full résumé", de: "Lebenslauf", ja: "履歴書" })}</span>
              </a>
              <a className="btn btn-ghost" href={mailto} data-magnetic="0.2">
                <FiMail />
                <span>{t({ en: "Email Aryan", de: "E-Mail schreiben", ja: "メールする" })}</span>
              </a>
              <button className={`icon-btn hire-copy ${copied ? "is-done" : ""}`} onClick={copy} aria-label="Copy email">
                {copied ? <FiCheck /> : <FiCopy />}
              </button>
            </div>
          </div>

          <article className="hire-sheet">
            <header className="hs-head">
              <div>
                <span className="mono hs-kicker">
                  <span className="status-dot" /> {t({ en: "Open to new roles", de: "Offen für neue Rollen", ja: "新しい機会を募集中" })} · Bengaluru, IN
                </span>
                <h1 className="hs-name">
                  Aryan <em>Singh</em>
                </h1>
                <p className="hs-role">{t({ en: "Agentic AI & Cloud Engineer", de: "Agentic AI & Cloud Engineer", ja: "エージェントAI & クラウドエンジニア" })}</p>
              </div>
              <div className="hs-qr">
                <QRCode value={SITE} size={84} bgColor="transparent" fgColor="currentColor" />
                <span className="mono">{t({ en: "Full portfolio", de: "Portfolio", ja: "ポートフォリオ" })}</span>
              </div>
            </header>

            <ul className="hs-contacts mono">
              <li>
                <a href={sideBarRightMail.link}>{EMAIL}</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/aryansingh1312" target="_blank" rel="noreferrer">
                  linkedin.com/in/aryansingh1312
                </a>
              </li>
              <li>
                <a href="https://github.com/Aryansin1234" target="_blank" rel="noreferrer">
                  github.com/Aryansin1234
                </a>
              </li>
              <li>
                <a href={SITE} target="_blank" rel="noreferrer">
                  aryansin1234.github.io
                </a>
              </li>
            </ul>

            <p className="hs-summary">
              {t({
                en: "An all-round engineer who builds agentic AI systems and ships them on cloud-native infrastructure. STAR Scholar at SAP Labs India, M.Tech student at BITS Pilani, and always early on whatever's new in tech, from multi-agent orchestration to Kubernetes security.",
                de: "Ein Allround-Engineer, der agentische KI-Systeme baut und auf Cloud-nativer Infrastruktur ausliefert. STAR Scholar bei SAP Labs India, M.Tech-Student an der BITS Pilani und immer früh dran an neuer Technik, von Multi-Agenten-Orchestrierung bis Kubernetes-Security.",
                ja: "エージェントAIシステムを構築し、クラウドネイティブ基盤で本番提供するオールラウンドなエンジニア。SAP Labs India STARスカラー、BITS Pilani M.Tech在学中。マルチエージェントからKubernetesセキュリティまで、新しい技術にいち早く取り組みます。",
              })}
            </p>

            <ul className="hs-facts">
              <li>
                <b>6</b>
                <span>{t({ en: "parallel agents in CREW", de: "parallele Agenten in CREW", ja: "CREWの並列エージェント" })}</span>
              </li>
              <li>
                <b>1,000+</b>
                <span>{t({ en: "concurrent users on Techingo", de: "gleichzeitige Nutzer bei Techingo", ja: "Techingoの同時接続" })}</span>
              </li>
              <li>
                <b>185</b>
                <span>{t({ en: "topics in Systems Notebook", de: "Themen im Systems Notebook", ja: "Systems Notebookのトピック" })}</span>
              </li>
              <li>
                <b>1</b>
                <span>{t({ en: "published ML paper", de: "veröffentlichtes ML-Paper", ja: "発表済みML論文" })}</span>
              </li>
            </ul>

            <div className="hs-grid">
              <div className="hs-main">
                <section className="hs-block">
                  <h2 className="mono hs-label">{t({ en: "Experience", de: "Erfahrung", ja: "経験" })}</h2>
                  {experience.map((r, i) => (
                    <div className="hs-role-item" key={i}>
                      <div className="hs-role-top">
                        <strong>
                          {t(r.title)} · {r.company}
                        </strong>
                        <span className="mono">{t(r.duration)}</span>
                      </div>
                      <p className="hs-team mono">{t(r.team)}</p>
                      <p>{t(r.summary)}</p>
                      <ul className="chips">
                        {r.items.slice(0, 5).map((it) => (
                          <li className="chip" key={it.name}>
                            {it.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="hs-block">
                  <h2 className="mono hs-label">{t({ en: "Selected projects", de: "Ausgewählte Projekte", ja: "主なプロジェクト" })}</h2>
                  {top.map((p) => {
                    const m = META[keyOf(p)];
                    return (
                      <div className="hs-project" key={p.title}>
                        <div className="hs-role-top">
                          <Link to={`/projects/${slugify(p.title)}`}>
                            <strong>{keyOf(p)}</strong> <FiArrowUpRight />
                          </Link>
                          <span className="mono">{m?.kind}</span>
                        </div>
                        <p>{m ? t(m.line) : ""}</p>
                        {m?.facts && <p className="hs-project-facts mono">{m.facts.join(" · ")}</p>}
                      </div>
                    );
                  })}
                </section>
              </div>

              <aside className="hs-side">
                <section className="hs-block">
                  <h2 className="mono hs-label">{t({ en: "Skills", de: "Skills", ja: "スキル" })}</h2>
                  {SKILLS.map((g) => (
                    <div className="hs-skill" key={g.group}>
                      <strong>{g.group}</strong>
                      <p>{g.items.join(", ")}</p>
                    </div>
                  ))}
                </section>

                <section className="hs-block">
                  <h2 className="mono hs-label">{t({ en: "Education", de: "Ausbildung", ja: "学歴" })}</h2>
                  {education.map((e) => (
                    <div className="hs-skill" key={e.school}>
                      <strong>{t(e.degree)}</strong>
                      <p>
                        {e.school} · {t(e.when)}
                      </p>
                    </div>
                  ))}
                </section>

                <section className="hs-block">
                  <h2 className="mono hs-label">{t({ en: "Research", de: "Forschung", ja: "研究" })}</h2>
                  <div className="hs-skill">
                    <a href={publication.url} target="_blank" rel="noreferrer">
                      <strong>{publication.title}</strong>
                    </a>
                    <p>{publication.where}</p>
                  </div>
                </section>

                <section className="hs-block">
                  <h2 className="mono hs-label">{t({ en: "Certifications in progress", de: "Zertifizierungen laufend", ja: "取得中の資格" })}</h2>
                  <ul className="hs-certs">
                    {CERTS.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </section>
              </aside>
            </div>
          </article>
        </div>
      </main>
    </Layout>
  );
};

export default Hire;
