import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import FluidInk from "./three/FluidInk";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { gsap, useSmoothScroll } from "../lib/smooth";
import { onIntroDone } from "../lib/intro";
import WaveHeadline from "./ui/WaveHeadline";
import { skillsDataAI, skillsDataDesign, skillsDataWeb } from "../assets/lib/data";

type Skill = { title: string; icon: string | readonly string[] };
/* AI first, then platform, then data and tooling: roughly the order of the current work */
const TICKER: Skill[] = [...skillsDataAI, ...skillsDataWeb, ...skillsDataDesign].flatMap((g) => [...g.skills]);
const iconFor = (s: Skill, theme: string) => (typeof s.icon === "string" ? s.icon : theme === "dark" ? s.icon[1] : s.icon[0]);

const RESUME_URL = "/Aryan%20Singh%20Resume.pdf";

function useIst() {
  const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

const Hero: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const rootRef = useRef<HTMLElement>(null);
  const time = useIst();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero-in", { opacity: 0, y: 24 });
      gsap.to(".hero-text", {
        y: -70,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "65% top", scrub: true },
      });
    }, rootRef);

    const play = () => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(".hero-canvas", { scale: 1.12 }, { scale: 1, duration: 2.2 }, 0)
        .to(".hero-in", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.25);
    };
    // Subscribed after the context exists: when returning to Home the intro has already
    // run, so this callback fires synchronously and must not touch an uninitialised ctx.
    const stop = onIntroDone(() => ctx.add(play));

    return () => {
      stop();
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={rootRef} className="hero">
      <FluidInk theme={theme} />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-content wrap">
        <div className="hero-text">
          <p className="hero-kicker hero-in">
            <span className="hero-kicker-dot" />
            {t({
              en: "Aryan Singh, Forward Deployed Engineer",
              de: "Aryan Singh, Forward Deployed Engineer",
              ja: "Aryan Singh · フォワードデプロイドエンジニア",
            })}
          </p>
          <WaveHeadline
            className="hero-h1 hero-in"
            text={t({
              en: "From research to the cloud to AI agents, I\u00a0build what ships",
              de: "Von Forschung über die Cloud zu KI-Agenten: Ich baue, was live geht",
              ja: "研究からクラウド、そしてAIエージェントへ。動くものを作る",
            })}
          />
          <div className="hero-row hero-in">
            <p className="hero-p">
              {t({
                en: "I started in deep-learning research and published a paper, went deep on systems and cloud with an encrypted filesystem in C and Kubernetes on AWS and SAP BTP, and now build multi-agent AI at SAP Labs India, from first prototype to production.",
                de: "Angefangen habe ich in der Deep-Learning-Forschung mit einer Veröffentlichung, dann tief in Systeme und Cloud: ein verschlüsseltes Dateisystem in C, Kubernetes auf AWS und SAP BTP. Heute baue ich Multi-Agenten-KI bei SAP Labs India, vom ersten Prototyp bis in Produktion.",
                ja: "ディープラーニング研究と論文発表から始まり、C製の暗号化ファイルシステムやAWS・SAP BTP上のKubernetesでシステムとクラウドを深め、現在はSAP Labs Indiaでマルチエージェントを試作から本番まで構築しています。",
              })}
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" data-magnetic="0.25" onClick={() => scrollTo("#work")}>
                <span>{t({ en: "See the work", de: "Projekte ansehen", ja: "作品を見る" })}</span>
                <FiArrowDown />
              </button>
              <a className="btn btn-ghost" data-magnetic="0.25" href={RESUME_URL} target="_blank" rel="noreferrer">
                <span>{t({ en: "Résumé", de: "Lebenslauf", ja: "履歴書" })}</span>
                <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-ticker hero-in" aria-label={t({ en: "Tools I work with", de: "Tools, mit denen ich arbeite", ja: "使用ツール" })}>
          <div className="hero-ticker-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="hero-ticker-group" aria-hidden={dup === 1}>
                {TICKER.map((sk) => (
                  <li key={sk.title + dup}>
                    <img src={iconFor(sk, theme)} alt="" loading="lazy" />
                    <span>{sk.title}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="hero-foot hero-in">
          <span>
            {t({ en: "Open to Forward Deployed roles in 2026", de: "Offen für Forward-Deployed-Rollen 2026", ja: "2026年のFDE職を募集中" })}
          </span>
          <span className="mono">Bengaluru {time} IST</span>
          <span className="hero-hint">{t({ en: "Move to stir the ink", de: "Bewegen, um die Tinte zu rühren", ja: "動かしてインクをかき混ぜる" })}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
