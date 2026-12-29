import React, { useLayoutEffect, useRef } from "react";
import { headerIntroData, aboutMeData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { gsap } from "../lib/smooth";
import { SectionHead, SplitWords, useReveal } from "./ui/primitives";

/** `question` is sent to the chat as-is (the chat matches English keywords); `label` is what the chip shows */
const ASK = [
  { question: "How does CREW orchestrate 6 agents?", label: { en: "How CREW runs 6 agents at once", de: "Wie CREW 6 Agenten parallel steuert", ja: "CREWが6つのエージェントを動かす仕組み" } },
  { question: "Why build a filesystem in C?", label: { en: "Why I wrote a filesystem in C", de: "Warum ich ein Dateisystem in C schrieb", ja: "C言語でファイルシステムを書いた理由" } },
  { question: "What has Aryan shipped at SAP?", label: { en: "What I've shipped at SAP", de: "Was ich bei SAP ausgeliefert habe", ja: "SAPでリリースしたもの" } },
  { question: "Which sessions does he teach?", label: { en: "The sessions I teach", de: "Die Sessions, die ich halte", ja: "担当しているセッション" } },
  { question: "How does he approach a new problem?", label: { en: "How I take on a new problem", de: "Wie ich ein neues Problem angehe", ja: "新しい課題への向き合い方" } },
  { question: "Tell me about the research paper", label: { en: "My published research", de: "Meine veröffentlichte Forschung", ja: "発表した研究論文" } },
];

const ask = (question: string) => window.dispatchEvent(new CustomEvent("chat:open", { detail: { question } }));

type L = { en: string; de: string; ja: string };
/** proof chips under each principle, in the same order as aboutMeData.paragraphs_* */
const PROOF: (string | L)[][] = [
  [
    { en: "Discovery", de: "Discovery", ja: "ヒアリング" },
    { en: "Scoping", de: "Scoping", ja: "要件定義" },
    { en: "Any stack", de: "Jeder Stack", ja: "どんな技術でも" },
  ],
  ["M.Tech · BITS", "AWS", "CKA · CKAD", "Terraform"],
  [
    { en: "Music", de: "Musik", ja: "音楽" },
    { en: "Gaming", de: "Gaming", ja: "ゲーム" },
    { en: "Travel", de: "Reisen", ja: "旅" },
  ],
];

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, [language]);

  const paragraphs =
    language === "DE" ? aboutMeData.paragraphs_DE : language === "JA" ? aboutMeData.paragraphs_JA : aboutMeData.paragraphs_EN;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto .wi",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ".manifesto", start: "top 78%", end: "bottom 45%", scrub: true },
        },
      );

      gsap.fromTo(
        ".portrait",
        { clipPath: "inset(18% 12% 18% 12% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0.6rem)",
          ease: "none",
          scrollTrigger: { trigger: ".portrait", start: "top 90%", end: "top 30%", scrub: true },
        },
      );
      gsap.fromTo(
        ".portrait img",
        { scale: 1.3, yPercent: -6 },
        { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: ".portrait", start: "top bottom", end: "bottom top", scrub: true } },
      );

      gsap.utils.toArray<HTMLElement>(".principle-line").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: true } },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [language]);

  return (
    <section id="about" ref={ref} className="section about">
      <div className="wrap">
        <SectionHead
          index="01"
          label={t({ en: "About", de: "Über mich", ja: "自己紹介" })}
          title={t({ en: "Builder, *embedded.*", de: "Builder, *eingebettet.*", ja: "現場に*入り込む*ビルダー" })}
        />

        <p className="manifesto" key={language}>
          <SplitWords
            text={t({
              en: "I'm the engineer between the *customer's problem* and *production.* I scope it with the people who feel the pain, prototype it with agents in days, harden it on Kubernetes and stay until it works. Then I teach it, so the next team doesn't need me.",
              de: "Ich bin der Engineer zwischen dem *Problem des Kunden* und der *Produktion.* Ich definiere es mit den Betroffenen, baue in Tagen einen Agenten-Prototyp, härte ihn auf Kubernetes und bleibe, bis er läuft. Dann bringe ich es anderen bei, damit das nächste Team mich nicht mehr braucht.",
              ja: "私は*顧客の課題*と*本番環境*の間に立つエンジニアです。現場の人と課題を定義し、数日でエージェントを試作し、Kubernetesで堅牢化して動くまで伴走します。そして次のチームが自走できるよう、それを教えます。",
            })}
          />
        </p>

        <div className="about-grid">
          <figure className="portrait" data-cursor={t({ en: "Hi!", de: "Hallo!", ja: "やあ" })}>
            <img src={headerIntroData.profilepicture} alt="Aryan Singh" loading="lazy" />
            <figcaption className="mono">
              <span>Aryan Singh</span>
              <span>Bengaluru, IN</span>
            </figcaption>
          </figure>

          <div className="about-body">
            <p className="about-bio" data-reveal>
              {t(headerIntroData.description)}
            </p>

            <div className="ask" data-reveal>
              <p className="ask-head mono">
                <span className="ask-dot" aria-hidden />
                {t({ en: "Ask me about", de: "Frag mich nach", ja: "聞いてみて" })}
                <span className="ask-note">{t({ en: "answers in the chat", de: "Antwort im Chat", ja: "チャットで回答" })}</span>
              </p>
              <ul className="ask-list">
                {ASK.map((a, i) => (
                  <li key={a.question} data-reveal data-delay={0.06 + i * 0.05}>
                    <button type="button" className="ask-chip" onClick={() => ask(a.question)} data-cursor={t({ en: "Ask", de: "Fragen", ja: "質問" })}>
                      <span>{t(a.label)}</span>
                      <svg viewBox="0 0 16 16" aria-hidden>
                        <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="principles-wrap">
              <p className="principles-head mono" data-reveal>
                {t({ en: "Three things to know", de: "Drei Dinge über mich", ja: "知っておいてほしい3つのこと" })}
                <span>/ 03</span>
              </p>
              <ol className="principles">
                {paragraphs.map((p, i) => (
                  <li key={p.title} className="principle" data-reveal data-delay={i * 0.08}>
                    <span className="principle-line" aria-hidden />
                    <span className="principle-idx" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="principle-body">
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      {PROOF[i] && (
                        <ul className="principle-tags mono">
                          {PROOF[i].map((tag) => {
                            const label = typeof tag === "string" ? tag : t(tag);
                            return <li key={label}>{label}</li>;
                          })}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
