import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FiArrowLeft, FiArrowRight, FiLink, FiGithub,
  FiCheckCircle, FiLayers, FiZap, FiCpu,
} from "react-icons/fi";
import { motion, useScroll, useSpring } from "framer-motion";
import Layout from "../layout/layout";
import Button from "../components/Button";
import { projectsData } from "../assets/lib/data";
import { caseStudyData } from "../assets/lib/caseStudyData";
import { slugify } from "../assets/lib/slug";
import { useLanguage } from "../context/language-context";

const IN_VIEW = { once: true, margin: "-60px" };

/* ── Section nav items ──────────────────────────────────────────────── */
const SECTION_NAV = [
  { id: "overview",     de: "Überblick",   en: "Overview",      ja: "概要"         },
  { id: "problem",      de: "Problem",     en: "Problem",       ja: "課題"         },
  { id: "approach",     de: "Vorgehen",    en: "Approach",      ja: "アプローチ"   },
  { id: "architecture", de: "Architektur", en: "Architecture",  ja: "アーキテクチャ"},
  { id: "impact",       de: "Ergebnis",    en: "Impact",        ja: "成果"         },
] as const;

/* ── Stagger container ──────────────────────────────────────────────── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/* ── Active section tracker ─────────────────────────────────────────── */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [ids]);
  return active;
}

/* ════════════════════════════════════════════════════════════════════ */
const CaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  const navIds = SECTION_NAV.map((s) => s.id);
  const active = useActiveSection(navIds);

  const index        = projectsData.findIndex((p) => slugify(p.title) === slug);
  const project      = index >= 0 ? projectsData[index] : undefined;
  const study        = slug ? caseStudyData[slug] : undefined;
  const prevProject  = index >= 0 ? projectsData[(index - 1 + projectsData.length) % projectsData.length] : undefined;
  const nextProject  = index >= 0 ? projectsData[(index + 1) % projectsData.length] : undefined;

  /* ── 404 ── */
  if (!project) {
    return (
      <Layout>
        <main className="flex flex-col items-center justify-center gap-8 py-40 px-8 text-center">
          <h1>{t({ de: "Projekt nicht gefunden", en: "Project not found", ja: "プロジェクトが見つかりません" })}</h1>
          <Link to="/#projects">
            <Button label={t({ de: "Zurück", en: "Back to portfolio", ja: "戻る" })} iconSVG={FiArrowLeft} buttoncolor="main-btn" iconcolor="white" />
          </Link>
        </main>
      </Layout>
    );
  }

  const description =
    language === "JA" ? (project as any).description_JA ?? project.description_EN
    : language === "DE" ? project.description
    : project.description_EN;

  const accent   = project.colors.projectcolor;
  const accentRGB = hexToRGB(accent);

  /* ── helpers ── */
  function lang(s: { en: string; de: string }) {
    return language === "DE" ? s.de : s.en;
  }

  return (
    <Layout>
      {/* ── Scroll progress bar ── */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[9999] h-[3px] origin-left"
        style={{ scaleX, background: `linear-gradient(90deg, ${accent}, var(--primary))` }}
      />

      <main className="relative flex flex-col">

        {/* ════════ HERO ════════════════════════════════════════════════ */}
        <header className="relative min-h-[72vh] flex flex-col justify-end overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title}-cover`}
            className="absolute inset-0 w-full h-full object-cover scale-105"
            style={{ filter: "saturate(0.85)" }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(170deg,
                rgba(0,0,0,0.18) 0%,
                rgba(0,0,0,0.45) 40%,
                var(--blackblue, #0c1220) 95%)`,
            }}
          />
          {/* Accent colour tint at bottom */}
          <div
            className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
            style={{
              background: `linear-gradient(0deg, ${accent}22 0%, transparent 100%)`,
            }}
          />

          {/* Back button */}
          <Link to="/#projects" className="absolute top-8 left-8 z-10 w-max group">
            <span className="flex items-center gap-3 px-5 py-3 rounded-full glass-card !bg-black/30 text-white text-lg transition-all group-hover:gap-4">
              <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
              {t({ de: "Zurück", en: "Back", ja: "戻る" })}
            </span>
          </Link>

          {/* Hero content */}
          <motion.div
            className="relative z-10 px-8 max-lg:px-6 pb-16 max-w-[110rem] mx-auto w-full"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* Breadcrumb */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-5">
              <span
                className="px-3 py-1 rounded-full text-white text-sm font-mono tracking-widest uppercase"
                style={{ background: `${accent}33`, border: `1px solid ${accent}55` }}
              >
                {t({ de: "Fallstudie", en: "Case Study", ja: "ケーススタディ" })}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={fadeUp} className="!text-white max-w-[18ch] leading-tight" style={{ fontSize: "clamp(3rem,6vw,6.4rem)", textShadow: "0 2px 32px rgba(0,0,0,0.5)" }}>
              {project.title}
            </motion.h1>

            {/* Description */}
            <motion.p variants={fadeUp} className="max-w-[70ch] !text-white/80 mt-5" style={{ fontSize: "clamp(1.6rem,1.8vw,2rem)" }}>
              {description}
            </motion.p>

            {/* Meta row */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-white/10">
              {[
                { label: t({ de: "Technologien", en: "Stack", ja: "スタック" }), value: project.technologies.slice(0, 3).map(t => t.name).join(", ") + (project.technologies.length > 3 ? ` +${project.technologies.length - 3}` : "") },
                { label: t({ de: "Art", en: "Type", ja: "タイプ" }), value: t({ de: "Full-Stack Projekt", en: "Full-Stack Project", ja: "フルスタック" }) },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-white/45 text-sm uppercase tracking-widest font-mono">{label}</span>
                  <span className="text-white font-semibold text-lg">{value}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-8">
              {project.deploymenturl && (
                <Button label={t({ de: "Live Demo", en: "Live Demo", ja: "ライブデモ" })} link={project.deploymenturl} iconSVG={FiLink} buttoncolor="main-btn" iconcolor="white" />
              )}
              {project.githuburl && (
                <Button label={t({ de: "GitHub", en: "GitHub", ja: "GitHub" })} link={project.githuburl} iconSVG={FiGithub} buttoncolor="secondary-btn" iconcolor="white" />
              )}
            </motion.div>
          </motion.div>
        </header>

        {/* ════════ STICKY SECTION NAV ══════════════════════════════════ */}
        <nav className="sticky top-0 z-20 backdrop-blur-xl border-b border-[--glass-border]"
          style={{ background: "var(--page-bg, #0c1220)cc" }}>
          <div className="max-w-[110rem] mx-auto px-8 max-lg:px-6 flex gap-0 overflow-x-auto no-scrollbar">
            {(study ? SECTION_NAV : SECTION_NAV.slice(0, 1)).map((section) => {
              const isActive = active === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="relative whitespace-nowrap py-5 px-4 text-[1.4rem] font-mono tracking-wide transition-colors"
                  style={{ color: isActive ? accent : "var(--text-secondary)" }}
                >
                  {t({ de: section.de, en: section.en, ja: section.ja })}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                      style={{ background: accent }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>

        {/* ════════ BODY ════════════════════════════════════════════════ */}
        <div className="flex flex-col gap-20 max-w-[110rem] mx-auto w-full px-8 max-lg:px-6 py-20">

          {/* ── OVERVIEW / TECH STACK ──────────────────────────────────── */}
          <section id="overview">
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={IN_VIEW} className="flex flex-col gap-10">

              {/* Section heading */}
              <motion.div variants={fadeUp} className="flex items-center gap-4">
                <span className="w-10 h-[2px] rounded-full" style={{ background: accent }} />
                <h3 style={{ color: accent, margin: 0 }}>
                  {t({ de: "Technologien", en: "Tech Stack", ja: "技術スタック" })}
                </h3>
              </motion.div>

              {/* Tech chips grid */}
              <motion.div variants={fadeUp} className="glass-card rounded-2xl p-10 max-lg:p-6">
                <div className="flex flex-wrap gap-5">
                  {project.technologies.map((technology, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="flex items-center gap-3 px-5 py-3 rounded-xl cursor-default transition-all"
                      style={{
                        background: `${accentRGB}10`,
                        border: `1px solid ${accentRGB}22`,
                      }}
                    >
                      <img src={technology.icon} alt={technology.name} className="h-9 w-9 object-contain" />
                      <span className="text-[--text-primary] font-semibold text-lg">{technology.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </section>

          {study && (
            <>
              {/* ── PROBLEM ─────────────────────────────────────────────── */}
              <section id="problem">
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={IN_VIEW}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-2xl p-10 max-lg:p-7"
                  style={{
                    background: `linear-gradient(135deg, ${accent}12 0%, ${accent}05 100%)`,
                    border: `1px solid ${accent}30`,
                  }}
                >
                  {/* Big "?" watermark */}
                  <span
                    className="absolute right-8 top-1/2 -translate-y-1/2 text-[14rem] font-black leading-none select-none pointer-events-none"
                    style={{ color: `${accent}08`, fontFamily: "poppins-black" }}
                  >
                    ?
                  </span>

                  <div className="relative z-10 flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                      <span className="w-10 h-[2px] rounded-full" style={{ background: accent }} />
                      <h3 style={{ color: accent, margin: 0 }}>
                        {t({ de: "Das Problem", en: "The Problem", ja: "課題" })}
                      </h3>
                    </div>
                    <p className="max-w-[80ch] !text-[--text-primary] text-xl leading-relaxed">
                      {lang(study.problem)}
                    </p>
                  </div>
                </motion.div>
              </section>

              {/* ── APPROACH — vertical timeline ────────────────────────── */}
              <section id="approach" className="flex flex-col gap-10">
                <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={IN_VIEW} className="flex items-center gap-4">
                  <span className="w-10 h-[2px] rounded-full" style={{ background: accent }} />
                  <h3 style={{ color: accent, margin: 0 }}>
                    {t({ de: "Vorgehen", en: "Approach", ja: "アプローチ" })}
                  </h3>
                </motion.div>

                <ol className="flex flex-col relative">
                  {/* Connecting line */}
                  <div
                    className="absolute left-[2.8rem] top-14 bottom-14 w-[2px] max-lg:left-[2rem]"
                    style={{ background: `linear-gradient(to bottom, ${accent}60, ${accent}10)` }}
                  />

                  {study.approach.map((step, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={IN_VIEW}
                      transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="flex gap-8 max-lg:gap-5 pb-10 relative group"
                    >
                      {/* Step bubble */}
                      <div className="shrink-0 flex flex-col items-center" style={{ marginTop: "0.4rem" }}>
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-14 h-14 max-lg:w-11 max-lg:h-11 rounded-full flex items-center justify-center text-white font-black text-lg shadow-lg relative z-10"
                          style={{
                            background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
                            boxShadow: `0 0 20px ${accent}40`,
                          }}
                        >
                          {i + 1}
                        </motion.div>
                      </div>

                      {/* Content card */}
                      <div
                        className="flex-1 glass-card rounded-xl p-7 max-lg:p-5 transition-all duration-300 group-hover:border-[--accent]"
                        style={{ borderColor: `${accent}18` }}
                      >
                        <p className="!m-0 !text-[--text-primary] text-lg leading-relaxed">
                          {lang(step)}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </section>

              {/* ── ARCHITECTURE — layered stack ────────────────────────── */}
              <section id="architecture" className="flex flex-col gap-10">
                <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={IN_VIEW} className="flex items-center gap-4">
                  <span className="w-10 h-[2px] rounded-full" style={{ background: accent }} />
                  <h3 style={{ color: accent, margin: 0 }}>
                    {t({ de: "Architektur", en: "Architecture", ja: "アーキテクチャ" })}
                  </h3>
                </motion.div>

                <div className="relative flex flex-col gap-3">
                  {study.architecture.map((layer, i) => {
                    const depth = i / (study.architecture.length - 1 || 1);
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={IN_VIEW}
                        transition={{ delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ x: 6 }}
                        className="relative flex items-center gap-6 max-lg:gap-4 p-6 max-lg:p-4 rounded-xl overflow-hidden cursor-default"
                        style={{
                          background: `linear-gradient(135deg, ${accent}${Math.round((0.06 + depth * 0.08) * 255).toString(16).padStart(2, "0")} 0%, ${accent}05 100%)`,
                          border: `1px solid ${accent}${Math.round((0.15 + depth * 0.15) * 255).toString(16).padStart(2, "0")}`,
                        }}
                      >
                        {/* Layer icon */}
                        <div
                          className="shrink-0 w-12 h-12 max-lg:w-10 max-lg:h-10 rounded-xl flex items-center justify-center"
                          style={{ background: `${accent}20`, border: `1px solid ${accent}30` }}
                        >
                          {i === 0 ? <FiZap size={18} style={{ color: accent }} />
                            : i === study.architecture.length - 1 ? <FiCpu size={18} style={{ color: accent }} />
                            : <FiLayers size={18} style={{ color: accent }} />}
                        </div>

                        {/* Layer number */}
                        <span className="shrink-0 font-mono text-sm opacity-40" style={{ color: accent }}>
                          L{String(i + 1).padStart(2, "0")}
                        </span>

                        {/* Layer text */}
                        <p className="!m-0 !text-[--text-primary] text-lg flex-1">
                          {lang(layer)}
                        </p>

                        {/* Depth indicator bar */}
                        <div
                          className="shrink-0 w-1 self-stretch rounded-full"
                          style={{ background: `${accent}${Math.round((0.3 + depth * 0.5) * 255).toString(16).padStart(2, "0")}` }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              {/* ── IMPACT — stat-like highlight cards ──────────────────── */}
              <section id="impact" className="flex flex-col gap-10">
                <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={IN_VIEW} className="flex items-center gap-4">
                  <span className="w-10 h-[2px] rounded-full" style={{ background: accent }} />
                  <h3 style={{ color: accent, margin: 0 }}>
                    {t({ de: "Ergebnis", en: "Impact", ja: "成果" })}
                  </h3>
                </motion.div>

                <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-5">
                  {study.impact.map((point, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={IN_VIEW}
                      transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -3 }}
                      className="relative overflow-hidden glass-card rounded-xl p-8 max-lg:p-6 flex gap-5 group"
                    >
                      {/* Number label */}
                      <span
                        className="absolute top-3 right-4 font-black text-[5rem] leading-none select-none pointer-events-none"
                        style={{ color: `${accent}0d`, fontFamily: "poppins-black" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div
                        className="shrink-0 mt-1 w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ background: `${accent}20` }}
                      >
                        <FiCheckCircle size={20} style={{ color: accent }} />
                      </div>
                      <p className="!m-0 !text-[--text-primary] text-lg leading-relaxed relative z-10">
                        {lang(point)}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* ════════ PREV / NEXT ══════════════════════════════════════════ */}
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-5 pt-12 border-t border-[--glass-border]">
            {prevProject ? (
              <Link to={`/projects/${slugify(prevProject.title)}`} className="group">
                <motion.div
                  whileHover={{ x: -4 }}
                  className="glass-card rounded-xl p-7 flex items-center gap-5 h-full"
                >
                  <div
                    className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:-translate-x-1"
                    style={{ background: "var(--accent)20" }}
                  >
                    <FiArrowLeft className="text-[--accent]" size={20} />
                  </div>
                  <div>
                    <p className="!text-sm text-[--text-secondary] !m-0 uppercase tracking-widest font-mono">
                      {t({ de: "Vorheriges", en: "Previous", ja: "前へ" })}
                    </p>
                    <p className="!m-0 font-semibold text-xl text-[--text-primary] mt-1">{prevProject.title}</p>
                  </div>
                </motion.div>
              </Link>
            ) : <div />}

            {nextProject && (
              <Link to={`/projects/${slugify(nextProject.title)}`} className="group">
                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass-card rounded-xl p-7 flex items-center gap-5 justify-end text-right h-full"
                >
                  <div>
                    <p className="!text-sm text-[--text-secondary] !m-0 uppercase tracking-widest font-mono">
                      {t({ de: "Nächstes", en: "Next", ja: "次へ" })}
                    </p>
                    <p className="!m-0 font-semibold text-xl text-[--text-primary] mt-1">{nextProject.title}</p>
                  </div>
                  <div
                    className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:translate-x-1"
                    style={{ background: "var(--accent)20" }}
                  >
                    <FiArrowRight className="text-[--accent]" size={20} />
                  </div>
                </motion.div>
              </Link>
            )}
          </div>
        </div>
      </main>
    </Layout>
  );
};

/* ── Utility: #rrggbb → "rrggbb" passthrough for CSS rgba trick ─────── */
function hexToRGB(hex: string): string {
  return hex; // CSS vars already handle colour; used for transparent overlays as-is
}

export default CaseStudy;
