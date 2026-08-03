import React, { useState } from "react";
import { useLanguage } from "../context/language-context";

const COUNTRIES = [
  {
    code: "jp",
    name: "Japan",
    flag: "🇯🇵",
    note_en: "Japan's engineering culture resonates with me deeply — the concept of monozukuri (the art of making things) is exactly how I think about building pipelines and systems. Precision, craftsmanship, and continuous improvement aren't buzzwords there; they're baked into how work gets done. Plus, the intersection of tradition and cutting-edge technology in Tokyo is something I want to experience firsthand.",
    note_de: "Japans Ingenieurkultur spricht mich tief an — das Konzept des Monozukuri entspricht genau meiner Denkweise beim Aufbau von Pipelines und Systemen. Präzision, Handwerkskunst und kontinuierliche Verbesserung sind dort keine Schlagworte, sondern gelebte Praxis.",
  },
  {
    code: "de",
    name: "Germany",
    flag: "🇩🇪",
    note_en: "Germany is where world-class engineering meets a culture that respects deep work and work-life balance. SAP, Siemens, and BMW show that enterprise tech and innovation can coexist. The strong DevOps and cloud ecosystem — especially in Berlin and Munich — is exactly the environment I want to grow in.",
    note_de: "Deutschland verbindet erstklassiges Engineering mit einer Kultur, die tiefe Arbeit und Work-Life-Balance respektiert. Das starke DevOps- und Cloud-Ökosystem in Berlin und München ist genau das Umfeld, in dem ich mich weiterentwickeln möchte.",
  },
  {
    code: "nl",
    name: "Netherlands",
    flag: "🇳🇱",
    note_en: "The Netherlands has a pragmatic, open culture that suits how I work — direct communication, flat hierarchies, and a tech scene that punches above its weight. Amsterdam is home to some of Europe's most exciting startups and scale-ups, and the Dutch approach to work-life balance is genuinely healthy.",
    note_de: "Die Niederlande haben eine pragmatische, offene Kultur, die meiner Arbeitsweise entspricht — direkte Kommunikation, flache Hierarchien und eine Tech-Szene, die über ihren Verhältnissen agiert.",
  },
  {
    code: "se",
    name: "Sweden",
    flag: "🇸🇪",
    note_en: "Sweden gave the world Spotify, Klarna, and a model for sustainable tech culture. The emphasis on lagom — balance in everything — is something I genuinely admire. Stockholm's startup density per capita is remarkable, and the focus on wellbeing alongside productivity is rare.",
    note_de: "Schweden hat der Welt Spotify, Klarna und ein Modell für nachhaltige Tech-Kultur geschenkt. Die Betonung von Lagom — Balance in allem — ist etwas, das ich wirklich bewundere.",
  },
  {
    code: "no",
    name: "Norway",
    flag: "🇳🇴",
    note_en: "Norway's combination of stunning nature, high quality of life, and a growing tech sector is compelling. Oslo's tech scene is maturing fast, and Norway's investment in digital infrastructure — from its sovereign wealth fund approach to its offshore tech — shows long-term thinking I respect.",
    note_de: "Norwegens Kombination aus atemberaubender Natur, hoher Lebensqualität und einer wachsenden Tech-Branche ist überzeugend. Oslos Tech-Szene reift schnell heran.",
  },
  {
    code: "sg",
    name: "Singapore",
    flag: "🇸🇬",
    note_en: "Singapore is the gateway between East and West, and for someone building agentic AI systems, that's a powerful position. The government's proactive approach to AI regulation and infrastructure investment — plus the concentration of global tech companies' APAC hubs — makes it a uniquely exciting place to work.",
    note_de: "Singapur ist das Gateway zwischen Ost und West. Die proaktive Haltung der Regierung gegenüber KI-Regulierung und Infrastrukturinvestition macht es zu einem einzigartig spannenden Arbeitsort.",
  },
  {
    code: "pt",
    name: "Portugal",
    flag: "🇵🇹",
    note_en: "Lisbon has quietly become one of Europe's best tech hubs — Web Summit moved there for a reason. The quality of life, mild climate, and the welcoming culture for international talent make it stand out. Portugal is proof that a great place to live and a great tech ecosystem aren't mutually exclusive.",
    note_de: "Lissabon ist still und leise zu einem der besten Tech-Hubs Europas geworden. Die Lebensqualität, das milde Klima und die einladende Kultur für internationale Talente machen es besonders.",
  },
  {
    code: "ie",
    name: "Ireland",
    flag: "🇮🇪",
    note_en: "Ireland hosts the European HQs of Google, Meta, Microsoft, and Stripe — that concentration of engineering talent and ambition is infectious. Dublin's culture is warm and international, and being at the heart of Big Tech's European operations gives direct access to the problems I want to solve.",
    note_de: "Irland beherbergt die europäischen Hauptsitze von Google, Meta, Microsoft und Stripe. Dublins warme und internationale Kultur, kombiniert mit dem Zugang zu den Problemen der größten Tech-Unternehmen, ist unwiderstehlich.",
  },
];

const WhyCountries: React.FC = () => {
  const [active, setActive] = useState(0);
  const { language, t } = useLanguage();
  const country = COUNTRIES[active];

  return (
    <section className="px-32 py-24 max-lg:px-8 max-lg:py-16">
      <div className="text-center mb-16">
        <p className="text-[--orange] text-[1.8rem] mb-4">
          <span className="text-[--orange]">&lt;</span>
          {t({ de: "Warum diese Länder", en: "Why These Countries", ja: "なぜこの国々か" })}
          <span className="text-[--orange]">/&gt;</span>
        </p>
        <h2 className="text-[--white] max-lg:text-4xl">
          {t({ de: "Wo ich arbeiten möchte — und warum", en: "Where I want to work — and why", ja: "働きたい場所とその理由" })}
        </h2>
      </div>

      {/* Flag tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {COUNTRIES.map((c, i) => (
          <button
            key={c.code}
            onClick={() => setActive(i)}
            className={`text-[2.4rem] px-5 py-3 rounded-2xl border transition-all duration-300 cursor-pointer
              ${i === active
                ? "border-[--accent] bg-[--glass-bg] scale-110 shadow-lg"
                : "border-[--glass-border] opacity-50 hover:opacity-80 hover:border-[--accent]/50"
              }`}
            aria-label={c.name}
          >
            {c.flag}
          </button>
        ))}
      </div>

      {/* Note card */}
      <div className="glass-card rounded-3xl p-16 max-w-4xl mx-auto max-lg:p-8">
        <div className="flex items-center gap-6 mb-8">
          <span className="text-[4rem]">{country.flag}</span>
          <h3 className="text-[--white] text-[2.8rem]">{country.name}</h3>
        </div>
        <p className="text-[--icewhite] text-[1.8rem] leading-relaxed max-lg:text-[1.6rem]">
          {language === "JA" ? country.note_en : language === "DE" ? country.note_de : country.note_en}
        </p>
      </div>
    </section>
  );
};

export default WhyCountries;
