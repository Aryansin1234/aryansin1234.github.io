import React, { useEffect, useRef } from "react";
import Button from "./Button";
import RadialGradient from "./RadialGradient";
import { headerIntroData, sideBarLeftSocials } from "../assets/lib/data";
import { useSectionInView } from "../assets/lib/hooks";
import { useActiveSectionContext } from "../context/active-section-context";
import { useLanguage } from "../context/language-context";
import { BsMouse } from "react-icons/bs";
import { Link } from "react-router-dom";
import resumePdf from "../assets/img/Aryan Singh Resume.pdf";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

const GREETINGS: Record<string, { greeting: string; name: string; flag: string }> = {
  ja: { greeting: "はじめまして",    name: "Aryanです",        flag: "🇯🇵" },
  de: { greeting: "Hallo",           name: "ich bin Aryan",    flag: "🇩🇪" },
  nl: { greeting: "Hoi",             name: "ik ben Aryan",     flag: "🇳🇱" },
  sv: { greeting: "Hej",             name: "jag heter Aryan",  flag: "🇸🇪" },
  no: { greeting: "Hei",             name: "jeg heter Aryan",  flag: "🇳🇴" },
  nb: { greeting: "Hei",             name: "jeg heter Aryan",  flag: "🇳🇴" },
  da: { greeting: "Hej",             name: "jeg hedder Aryan", flag: "🇩🇰" },
  fi: { greeting: "Hei",             name: "olen Aryan",       flag: "🇫🇮" },
  en: { greeting: "Hi",              name: "I'm Aryan",        flag: ""    },
};

const LANG_MAP: Record<string, string> = { EN: "en", DE: "de", JA: "ja" };

const HeaderIntro: React.FC = () => {
  const { t, language } = useLanguage();
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  const greetingRef = useRef<HTMLSpanElement>(null);
  const nameRef     = useRef<HTMLSpanElement>(null);
  const flagRef     = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const locale = LANG_MAP[language] ?? "en";
    const { greeting, name, flag } = GREETINGS[locale] ?? GREETINGS["en"];
    if (!greetingRef.current || !nameRef.current || !flagRef.current) return;

    greetingRef.current.textContent = "";
    nameRef.current.textContent = "";
    flagRef.current.style.opacity = "0";

    const tl = gsap.timeline();
    tl.to(greetingRef.current, { duration: 0.8, text: greeting, ease: "none" })
      .to(greetingRef.current, { duration: 0.2 })
      .to(nameRef.current,     { duration: 0.8, text: name,     ease: "none" })
      .to(flagRef.current,     { duration: 0.4, opacity: 1, scale: 1.2, ease: "back.out(2)" }, "-=0.1");

    flagRef.current.textContent = flag;

    return () => { tl.kill(); };
  }, [language]);

  return (
    <section
      className="hero flex flex-col justify-center gap-10 items-center h-full max-lg:h-auto max-lg:min-h-screen max-lg:pt-[calc(5.5rem+env(safe-area-inset-top,0px))] max-lg:pb-12 max-lg:gap-6"
      ref={ref}
      id="home"
    >
      <RadialGradient scale="scale-y-125" opacity="opacity-30" />

      <div className="avatar-ring-wrapper w-[14%] max-lg:w-[34%] max-sm:w-[52%]">
        <img
          src={headerIntroData.profilepicture}
          alt="Aryan Singh — DevOps & Agentic AI Engineer"
          className="drop-shadow-2xl shadow-2xl avatar-img"
        />
      </div>

      <h1 className="flex items-center gap-4 flex-wrap justify-center text-center text-[2.6rem] md:text-[3rem]">
        <span ref={greetingRef}></span>
        <span>,&nbsp;</span>
        <span ref={nameRef}></span>
        <span ref={flagRef} className="inline-block" style={{ opacity: 0 }}></span>
      </h1>

      <h2
        className="shimmer-text font-bold tracking-wider text-2xl sm:text-3xl md:text-5xl text-center transition-all duration-300 hover:scale-105"
        style={{ paddingBottom: "0.2em" }}
        data-text={t({ de: headerIntroData.subtitle.de, en: headerIntroData.subtitle.en, ja: headerIntroData.subtitle.ja })}
      >
        {t({ de: headerIntroData.subtitle.de, en: headerIntroData.subtitle.en, ja: headerIntroData.subtitle.ja })}
      </h2>
      <p className="w-1/2 text-center max-lg:w-4/5 max-lg:block max-lg:text-3xl max-sm:text-2xl">
        {t({ de: headerIntroData.description.de, en: headerIntroData.description.en, ja: headerIntroData.description.ja })}
      </p>

      {/* Social icons — mobile only, hidden on desktop (sidebar handles it) */}
      <div className="hidden max-sm:flex items-center gap-6">
        {sideBarLeftSocials.map((social: any, index: number) => (
          <Link key={index} to={social.link} target="_blank" rel="noopener noreferrer"
            className="hover:scale-110 transition-transform duration-200">
            {typeof social.icon === "function" ? (
              <social.icon className="stroke-orange w-8 h-8" />
            ) : (
              <img src={social.icon} alt={social.altimgname} className="w-8 h-8" style={{ stroke: social.iconcolor }} />
            )}
          </Link>
        ))}
      </div>

      <div className="button-container flex items-center justify-center mr-8 gap-10 mb-12 max-lg:mr-0 max-lg:gap-6 flex-wrap">
        {headerIntroData.buttons.map((button, index) => {
          if (button.name === "Resume") {
            return (
              <Button
                key={index}
                label={t({ de: button.label.de, en: button.label.en, ja: button.label.ja })}
                iconSVG={button.icon}
                buttoncolor={button.color}
                onClick={() => {
                  const url = resumePdf || "/Aryan%20Singh%20Resume.pdf";
                  window.open(url, "_blank", "noopener,noreferrer");
                }}
              />
            );
          }
          return (
            <Button
              key={index}
              label={t({ de: button.label.de, en: button.label.en, ja: button.label.ja })}
              iconSVG={button.icon}
              link={`#${button.name.toLocaleLowerCase()}`}
              buttoncolor={button.color}
              onClick={() => {
                setActiveSection(button.name);
                setTimeOfLastClick(Date.now());
              }}
            />
          );
        })}
      </div>
      <div className="scroll-down-container animate-bounce flex gap-6">
        <BsMouse className="text-[2.6rem]" />
      </div>
    </section>
  );
};

export default HeaderIntro;
