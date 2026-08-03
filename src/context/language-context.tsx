import { useEffect, useState, createContext, useContext } from "react";

export type Language = "EN" | "DE" | "JA";

type LanguageContextProviderProps = { children: React.ReactNode };
type LanguageContextType = {
  language: Language;
  toggleLanguage: () => void;
  setLanguageDirect: (lang: Language) => void;
  t: (strings: { de: string; en: string; ja?: string }) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export default function LanguageContextProvider({ children }: LanguageContextProviderProps) {
  const [language, setLanguage] = useState<Language>("EN");

  const applyLanguage = (lang: Language) => {
    setLanguage(lang);
    window.localStorage.setItem("language", lang);
    document.documentElement.classList.remove("DE", "JA");
    if (lang !== "EN") document.documentElement.classList.add(lang);
    if (lang === "JA") {
      if (!document.getElementById("noto-sans-jp")) {
        const link = document.createElement("link");
        link.id = "noto-sans-jp";
        link.rel = "stylesheet";
        link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&display=swap";
        document.head.appendChild(link);
      }
      document.documentElement.style.setProperty("--font-ja", "'Noto Sans JP', sans-serif");
    } else {
      document.documentElement.style.removeProperty("--font-ja");
    }
  };

  const toggleLanguage = () => {
    const next: Language = language === "EN" ? "DE" : language === "DE" ? "JA" : "EN";
    applyLanguage(next);
  };

  const setLanguageDirect = (lang: Language) => {
    applyLanguage(lang);
  };

  const t = ({ de, en, ja }: { de: string; en: string; ja?: string }): string => {
    if (language === "DE") return de;
    if (language === "JA") return ja ?? en;
    return en;
  };

  useEffect(() => {
    const stored = window.localStorage.getItem("language") as Language | null;
    if (stored && ["EN", "DE", "JA"].includes(stored)) {
      applyLanguage(stored);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguageDirect, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === null) throw new Error("useLanguage must be used within a LanguageContextProvider");
  return context;
}
