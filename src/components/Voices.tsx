import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiLinkedin } from "react-icons/fi";
import { feedbackData } from "../assets/lib/feedbackData";
import { useLanguage } from "../context/language-context";
import { gsap } from "../lib/smooth";
import { SectionHead, SplitWords, useReveal } from "./ui/primitives";

const DURATION = 8000;

/* What each person worked on with Aryan — taken from their own words. */
const CONTEXT: Record<string, { en: string; de: string; ja: string }> = {
  "Mohd Shuaib": { en: "Deep-learning research", de: "Deep-Learning-Forschung", ja: "ディープラーニング研究" },
  "Aryan Chaudhary": { en: "Mango-leaf disease detection", de: "Mangoblatt-Erkennung", ja: "マンゴー葉の病気検出" },
  "Aditya Joshi": { en: "Research work", de: "Forschungsarbeit", ja: "研究活動" },
  "Divyanshu Rajwar": { en: "Full-stack & cloud projects", de: "Full-Stack- & Cloud-Projekte", ja: "フルスタック & クラウド" },
  "Ashmit Singh": { en: "Skin-cancer detection", de: "Hautkrebs-Erkennung", ja: "皮膚がん検出" },
};

const Voices: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const list = feedbackData.testimonials;
  useReveal(ref, [language]);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setIdx((i) => (i + 1) % list.length), DURATION);
    return () => window.clearTimeout(id);
  }, [idx, paused, list.length]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".vx-mark", { scale: 0.6, rotate: -12, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: "back.out(2)" });
      gsap.fromTo(
        ".vx-quote .wi",
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.012, delay: 0.05 },
      );
      gsap.fromTo(".vx-author", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.25, ease: "power3.out" });
    }, stageRef);
    return () => ctx.revert();
  }, [idx, language]);

  const cur = list[idx];
  const quote = (p: (typeof list)[number]) =>
    language === "DE" ? p.testimonial_DE : language === "JA" ? p.testimonial_JA : p.testimonial;
  const go = (d: number) => setIdx((i) => (i + d + list.length) % list.length);

  /* touch: swipe the quote left/right to change voice */
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s0 = touch.current;
    touch.current = null;
    if (!s0) return;
    const dx = e.changedTouches[0].clientX - s0.x;
    const dy = e.changedTouches[0].clientY - s0.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  };

  return (
    <section id="voices" ref={ref} className="section voices">
      <div className="wrap">
        <SectionHead
          index="07"
          label={t({ en: "Voices", de: "Stimmen", ja: "声" })}
          title={t({ en: "Said by people I've *built with.*", de: "Von Menschen, mit denen ich *gebaut* habe.", ja: "共に*作った*人たちの声" })}
        />

        <div className="vx" data-reveal onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="vx-stage" ref={stageRef} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="vx-top">
              <span className="vx-mark" aria-hidden="true">
                &ldquo;
              </span>
              <span className="mono vx-count">
                <b>{String(idx + 1).padStart(2, "0")}</b> / {String(list.length).padStart(2, "0")}
              </span>
            </div>

            <blockquote className="vx-quote" key={`${idx}-${language}`}>
              <SplitWords text={quote(cur)} />
            </blockquote>

            <div className="vx-foot">
              <a className="vx-author" href={cur.linkedinUrl} target="_blank" rel="noreferrer">
                <img src={cur.image} alt="" />
                <span>
                  <strong>{cur.name}</strong>
                  <span className="mono">{t(CONTEXT[cur.name] ?? { en: "Collaborator", de: "Kollaborateur", ja: "協力者" })}</span>
                </span>
                <span className="vx-linkedin" aria-label="LinkedIn">
                  <FiLinkedin />
                </span>
              </a>
              <div className="vx-arrows">
                <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous">
                  <FiArrowLeft />
                </button>
                <button className="icon-btn" onClick={() => go(1)} aria-label="Next">
                  <FiArrowRight />
                </button>
              </div>
            </div>
          </div>

          <ol className="vx-list">
            {list.map((p, i) => (
              <li key={p.name}>
                <button className={`vx-item ${i === idx ? "is-active" : ""}`} onClick={() => setIdx(i)} aria-current={i === idx} aria-label={p.name}>
                  <img src={p.image} alt="" />
                  <span className="vx-item-text">
                    <strong>{p.name}</strong>
                    <span className="mono">{t(CONTEXT[p.name] ?? { en: "Collaborator", de: "Kollaborateur", ja: "協力者" })}</span>
                  </span>
                  <span className="mono vx-item-idx">{String(i + 1).padStart(2, "0")}</span>
                  {i === idx && (
                    <span className="vx-item-bar" key={idx}>
                      <span style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }} />
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Voices;
