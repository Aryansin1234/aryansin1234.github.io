import { useTheme } from "../context/theme-context";
import { BsMoon, BsSun } from "react-icons/bs";
import { useEffect, useState } from "react";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const btnBase = `shortcut-btn w-[4rem] h-[4rem] bg-opacity-80 backdrop-blur-[0.5rem] border border-white border-opacity-40 shadow-2xl rounded-full flex items-center justify-center hover:scale-[1.15] active:scale-105 transition-all dark:bg-gray-950 ${
    theme === "dark" ? "bg-[--darkblue]" : "bg-white"
  }`;

  return (
    <button
      className={`fixed z-50 ${btnBase}`}
      style={
        isMobile
          ? {
              top: "calc(1.2rem + env(safe-area-inset-top, 0px))",
              right: "calc(1.2rem + env(safe-area-inset-right, 0px))",
            }
          : { bottom: "1rem", right: "1rem" }
      }
      onClick={toggleTheme}
      aria-label="Switch Dark and Light"
    >
      {theme === "light"
        ? <BsSun size={22} color="#facc15" />
        : <BsMoon size={22} color="#9daaf2" />
      }
    </button>
  );
}
