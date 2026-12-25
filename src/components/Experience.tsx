import React, { useLayoutEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import { experience, education, publication } from "../assets/lib/experienceData";
import { useLanguage } from "../context/language-context";
import { gsap } from "../lib/smooth";
import { SectionHead, useReveal } from "./ui/primitives";

/* highlights shown per role before "Show more" */
const VISIBLE = 4;

const Experience: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Record<number, boolean>>({});
  useReveal(ref, [language]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".xp-list").forEach((list) => {
        gsap.fromTo(
          list.querySelector(".xp-line-fill"),
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: true } },
        );
      });
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      gsap.utils.toArray<HTMLElement>(".xp-item").forEach((el) => {
        gsap.fromTo(
          el,
          // on phones every highlight stays fully readable; desktop dims the ones not reached yet
          { opacity: desktop ? 0.25 : 1 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "top 50%",
              scrub: true,
              onEnter: () => el.classList.add("is-lit"),
              onLeaveBack: () => el.classList.remove("is-lit"),
            },
          },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [language, open]);

  return (
    <section id="experience" ref={ref} className="section experience">
      <div className="wrap">
        <SectionHead
          index="04"
          label={t({ en: "Experience", de: "Erfahrung", ja: "経験" })}
          title={t({ en: "Where I've been *deployed.*", de: "Wo ich *im Einsatz* war.", ja: "これまでの*現場*" })}
        />

        <div className="xp-roles">
          {experience.map((role, ri) => (
            <div className="xp" key={ri}>
              <aside className="xp-side">
                <div className={`xp-card ${role.current ? "is-current" : ""}`} data-reveal>
                  <span className="mono xp-when">
                    {role.current && <span className="status-dot" />}
                    {t(role.duration)} <span className="xp-months">· {role.months}</span>
                  </span>
                  <h3 className="xp-company">{role.company}</h3>
                  <p className="xp-role">{t(role.title)}</p>
                  <p className="xp-team">{t(role.team)}</p>
                  <p className="xp-summary">{t(role.summary)}</p>
                  <p className="mono xp-loc">{t(role.location)}</p>
                </div>
              </aside>

              <ol className="xp-list">
                <span className="xp-line" aria-hidden="true">
                  <span className="xp-line-fill" />
                </span>
                {role.items.slice(0, open[ri] ? undefined : VISIBLE).map((item, i) => (
                  <li className="xp-item" key={item.name}>
                    <span className="xp-node" aria-hidden="true" />
                    <div className="xp-item-head">
                      <span className="mono xp-idx">{String(i + 1).padStart(2, "0")}</span>
                      <h4 className="xp-name">{item.name}</h4>
                    </div>
                    <p className="xp-text">{t(item.text)}</p>
                    <ul className="chips">
                      {item.tags.map((tag) => (
                        <li className="chip" key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
                {role.items.length > VISIBLE && (
                  <li className="xp-more-row">
                    <button
                      className={`xp-more ${open[ri] ? "is-open" : ""}`}
                      onClick={() => setOpen((o) => ({ ...o, [ri]: !o[ri] }))}
                      aria-expanded={!!open[ri]}
                    >
                      {open[ri]
                        ? t({ en: "Show less", de: "Weniger anzeigen", ja: "閉じる" })
                        : t({
                            en: `Show ${role.items.length - VISIBLE} more`,
                            de: `${role.items.length - VISIBLE} weitere anzeigen`,
                            ja: `さらに${role.items.length - VISIBLE}件を表示`,
                          })}
                      <FiChevronDown />
                    </button>
                  </li>
                )}
              </ol>
            </div>
          ))}
        </div>

        <div className="xp-extra">
          <div className="xp-edu" data-reveal>
            <span className="mono xp-extra-label">{t({ en: "Education", de: "Ausbildung", ja: "学歴" })}</span>
            <ul>
              {education.map((e) => (
                <li key={e.school}>
                  <strong>{t(e.degree)}</strong>
                  <span>{e.school}</span>
                  <span className="mono">{t(e.when)}</span>
                </li>
              ))}
            </ul>
          </div>
          <a className="xp-pub" href={publication.url} target="_blank" rel="noreferrer" data-reveal data-delay="0.08" data-cursor={t({ en: "Read", de: "Lesen", ja: "読む" })}>
            <span className="mono xp-extra-label">{t({ en: "Publication", de: "Publikation", ja: "論文" })}</span>
            <strong>{publication.title}</strong>
            <span>{publication.venue}</span>
            <span className="mono">{publication.where}</span>
            <span className="xp-pub-arrow">
              <FiArrowUpRight />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
