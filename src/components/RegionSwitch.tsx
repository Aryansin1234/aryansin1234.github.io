import React, { useState, useRef, useEffect } from "react";
import { TbWorld } from "react-icons/tb";
import { useRegion, type Region } from "../context/region-context";
import { useLanguage, type Language } from "../context/language-context";

const REGIONS: { value: Region; label: string; flag: string; lang: Language }[] = [
  { value: "default", label: "Global", flag: "🌐", lang: "EN" },
  { value: "sakura",  label: "Japan",  flag: "🇯🇵", lang: "JA" },
  { value: "nordic",  label: "Nordic", flag: "🌿",  lang: "EN" },
  { value: "alpine",  label: "Alpine", flag: "🏔️", lang: "DE" },
];

const RegionSwitch: React.FC = () => {
  const { region, setRegion } = useRegion();
  const { setLanguageDirect, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleToggle = () => {
    if (!open && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      // Open upward if button is in the bottom third of the screen
      setOpenUpward(rect.top > window.innerHeight * 0.6);
    }
    setOpen(v => !v);
  };

  const handleSelect = (r: typeof REGIONS[0]) => {
    setRegion(r.value);
    if (r.lang !== language) setLanguageDirect(r.lang);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        onClick={handleToggle}
        className="flex items-center justify-center w-10 h-10 rounded-full border border-[--glass-border] bg-[--glass-bg] backdrop-blur-sm hover:border-[--accent] transition-all duration-300 cursor-pointer text-white"
        aria-label="Switch region theme"
      >
        <TbWorld className="text-[1.8rem] text-[--accent]" style={{ minWidth: "1.8rem", minHeight: "1.8rem" }} />
      </button>

      {open && (
        <div
          className="absolute flex flex-col gap-1 rounded-2xl p-3 shadow-2xl min-w-[16rem] z-[9999] border border-[--glass-border] left-0 sm:right-0 sm:left-auto"
          style={{
            ...(openUpward
              ? { bottom: "calc(100% + 0.8rem)" }
              : { top: "calc(100% + 0.8rem)" }),
            background: "linear-gradient(135deg, rgba(12,18,32,0.97) 0%, rgba(26,34,56,0.97) 100%)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(157,170,242,0.1)",
          }}
        >
          <p className="text-[1.1rem] text-[--lightblue] uppercase tracking-widest px-3 pb-2 border-b border-[--glass-border]">
            Region & Language
          </p>
          {REGIONS.map((r) => (
            <button
              key={r.value}
              onClick={() => handleSelect(r)}
              className={`flex items-center gap-3 text-[1.4rem] px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer w-full text-left
                ${region === r.value
                  ? "bg-[--accent]/20 border border-[--accent]/40 text-white"
                  : "text-[--icewhite] hover:bg-white/8 border border-transparent"
                }`}
            >
              <span className="text-[2rem]">{r.flag}</span>
              <div className="flex flex-col">
                <span className="font-semibold leading-tight">{r.label}</span>
                <span className="text-[1.1rem] text-[--grey]">{r.lang}</span>
              </div>
              {region === r.value && (
                <span className="ml-auto text-[--accent] text-[1.6rem]">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default RegionSwitch;
