import React from "react";
import { useLanguage } from "../context/language-context";
import { useRegion, type Region } from "../context/region-context";

const LABELS: Record<string, string> = { EN: "EN", DE: "DE", JA: "JA" };
const NEXT:   Record<string, string> = { EN: "DE", DE: "JA", JA: "EN" };
const LANG_REGION: Record<string, Region> = { EN: "nordic", DE: "alpine", JA: "sakura" };

const LanguageSwitch: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const { setRegion } = useRegion();

  const handleClick = () => {
    toggleLanguage();
    const next = NEXT[language];
    setRegion(LANG_REGION[next]);
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center justify-center min-w-[4.4rem] h-10 rounded-full border border-[--glass-border] bg-[--glass-bg] backdrop-blur-sm hover:border-[--accent] transition-all duration-300 cursor-pointer text-[1.4rem] font-semibold text-[--text-primary] px-3 gap-1"
      aria-label={`Switch language to ${NEXT[language]}`}
    >
      <span className="text-[--accent]">{LABELS[language]}</span>
      <span className="text-[--grey] text-[1.1rem]">→</span>
      <span className="text-[--grey] opacity-60">{NEXT[language]}</span>
    </button>
  );
};

export default LanguageSwitch;
