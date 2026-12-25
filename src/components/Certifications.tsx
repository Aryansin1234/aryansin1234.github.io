import React, { useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { certificationsData, certificationsInfo } from "../assets/lib/certificationsData";
import { useLanguage } from "../context/language-context";
import { SectionHead, useReveal } from "./ui/primitives";

const Certifications: React.FC = () => {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, [language]);

  return (
    <section id="certifications" ref={ref} className="section certs">
      <div className="wrap">
        <SectionHead
          index="06"
          label={t({ en: certificationsInfo.title_EN, de: certificationsInfo.title, ja: certificationsInfo.title_JA })}
          title={t({ en: "Next *milestones.*", de: "Nächste *Meilensteine.*", ja: "次の*マイルストーン*" })}
          aside={
            <p>
              {t({
                en: certificationsInfo.description_EN,
                de: certificationsInfo.description,
                ja: certificationsInfo.description_JA,
              })}
            </p>
          }
        />

        <ul className="cert-list">
          {certificationsData.map((c, i) => (
            <li key={c.title} data-reveal data-delay={i * 0.04}>
              <a className="cert-row" href={c.credentialURL} target="_blank" rel="noreferrer" style={{ ["--cc" as string]: c.color }}>
                <span className="mono cert-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="cert-main">
                  <span className="cert-title">{c.title}</span>
                  <span className="mono cert-meta">
                    <span>{c.issuer.replace("Cloud Native Computing Foundation", "CNCF")}</span>
                    <span className="cert-meta-status">
                      <span className="status-dot status-dot--pending" />
                      {t({ en: "In progress", de: "In Arbeit", ja: "取得中" })}
                    </span>
                  </span>
                  <span className="cert-desc">
                    <span>{language === "DE" ? c.description.de : c.description.en}</span>
                  </span>
                </span>
                <span className="mono cert-issuer">{c.issuer}</span>
                <span className="cert-status mono">
                  <span className="status-dot status-dot--pending" />
                  {t({ en: "In progress", de: "In Arbeit", ja: "取得中" })}
                </span>
                <FiArrowUpRight className="cert-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Certifications;
