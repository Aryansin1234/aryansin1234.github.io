import { useEffect, useRef, useState, createContext, useContext } from "react";
import { liquidWipe } from "../lib/liquid";
import { applyPalette, tones } from "../lib/palette";

type Theme = "light" | "dark";

type ThemeContextProviderProps = {
  children: React.ReactNode;
};

type ThemeContextType = {
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

const THEME_STORAGE_KEY = "theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  applyPalette();
}

export default function ThemeContextProvider({
  children,
}: ThemeContextProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    return stored === "light" || stored === "dark" ? stored : "dark";
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const wiping = useRef(false);

  // A sheet of the next theme's paper pours across the screen; the swap happens under it.
  const toggleTheme = (origin?: { x: number; y: number }) => {
    if (wiping.current) return;
    wiping.current = true;
    const next: Theme = theme === "light" ? "dark" : "light";
    liquidWipe({
      fill: tones(next).bg,
      edge: tones(next).accent,
      origin,
      duration: 1.5,
      onCovered: () => {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
        setTheme(next);
        window.setTimeout(() => (wiping.current = false), 900);
      },
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error("useTheme must be used within a ThemeContextProvider");
  }

  return context;
}
