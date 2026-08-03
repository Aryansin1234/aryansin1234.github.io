import { useEffect, useState, createContext, useContext } from "react";

export type Region = "default" | "sakura" | "nordic" | "alpine";

type RegionContextType = {
  region: Region;
  setRegion: (r: Region) => void;
};

const RegionContext = createContext<RegionContextType | null>(null);

const REGION_KEY = "preferred-region";

const LOCALE_MAP: Record<string, Region> = {
  ja: "sakura",
  de: "alpine",
  nl: "alpine",
  at: "alpine",
  ch: "alpine",
  sv: "nordic",
  no: "nordic",
  nb: "nordic",
  da: "nordic",
  fi: "nordic",
};

function detectRegion(): Region {
  const stored = window.localStorage.getItem(REGION_KEY) as Region | null;
  if (stored) return stored;
  const locale = navigator.language?.slice(0, 2).toLowerCase();
  return LOCALE_MAP[locale] ?? "default";
}

export default function RegionContextProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegionState] = useState<Region>("default");

  useEffect(() => {
    const detected = detectRegion();
    setRegionState(detected);
    document.documentElement.dataset.region = detected;
  }, []);

  const setRegion = (r: Region) => {
    setRegionState(r);
    window.localStorage.setItem(REGION_KEY, r);
    document.documentElement.dataset.region = r;
  };

  return (
    <RegionContext.Provider value={{ region, setRegion }}>
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error("useRegion must be used within RegionContextProvider");
  return ctx;
}
