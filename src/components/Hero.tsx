import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import FluidInk from "./three/FluidInk";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { gsap, useSmoothScroll } from "../lib/smooth";
import { onIntroDone } from "../lib/intro";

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
          <h1 className="hero-h1 hero-in">
            {t({
              en: "I build agents and stay until they run in production",
              de: "Ich baue Agenten und bleibe, bis sie in Produktion laufen",
              ja: "エージェントを作り、本番で動くまで伴走します",
            })}
          </h1>
          <div className="hero-row hero-in">
            <p className="hero-p">
              {t({
                en: "I sit with the team that has the problem, prototype the agent in days, then harden it on Kubernetes with SSO, audit logs and evals. Currently at SAP Labs India.",
                de: "Ich sitze beim Team mit dem Problem, baue den Agenten in Tagen als Prototyp und härte ihn dann auf Kubernetes mit SSO, Audit-Logs und Evals. Aktuell bei SAP Labs India.",
                ja: "課題を持つチームの隣で数日でエージェントを試作し、SSO・監査ログ・評価付きでKubernetes上に堅牢化します。現在SAP Labs India。",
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
