import React, { ReactNode } from "react";
import NavBar from "../components/NavBar";
import CustomCursor from "../components/CustomCursor";
import AmbientEffect from "../components/AmbientEffect";
import { useRegion } from "../context/region-context";
import { useTheme } from "../context/theme-context";

interface LayoutProps {
  children: ReactNode;
}

const DARK_BG: Record<string, string> = {
  sakura:  "radial-gradient(ellipse at 15% 0%, #3d0a2e 0%, #1a0520 35%, #0d0315 60%, #070010 100%)",
  nordic:  "radial-gradient(ellipse 100% 60% at 50% -5%, #003d28 0%, #001a2e 30%, #010d1a 60%, #020810 100%)",
  alpine:  "linear-gradient(to bottom, #0a0818 0%, #160c2e 28%, #2a1040 50%, #4a1828 65%, #7a2c20 80%, #c05018 92%, #e07010 100%)",
  default: "radial-gradient(ellipse at 50% 0%, #0f1628 0%, #0c1220 60%, #0a1020 100%)",
};

const LIGHT_BG: Record<string, string> = {
  sakura:  "radial-gradient(ellipse at 15% 0%, #ffd6e8 0%, #fff0f7 40%, #fce8f5 70%, #fdf5ff 100%)",
  nordic:  "radial-gradient(ellipse at 75% 0%, #d0f5f2 0%, #f0fffe 50%, #e8fffd 100%)",
  alpine:  "radial-gradient(ellipse at 50% 0%, #d0e8ff 0%, #f0f6ff 55%, #e8f0ff 100%)",
  default: "radial-gradient(ellipse at 50% 0%, #dde2ff 0%, #f5f6ff 60%, #eef0ff 100%)",
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { region } = useRegion();
  const { theme } = useTheme();
  const bg = theme === "dark" ? DARK_BG[region] ?? DARK_BG.default : LIGHT_BG[region] ?? LIGHT_BG.default;

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-x-clip overflow-y-clip"
      style={{ background: bg, transition: "background 0.7s ease", paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)", paddingLeft: "env(safe-area-inset-left)", paddingRight: "env(safe-area-inset-right)" }}
    >
      <CustomCursor />
      <AmbientEffect />
      {region === "sakura" && (
        <div className="sakura-overlay" aria-hidden="true" style={{ height: 0 }} />
      )}
      {region === "nordic" && (
        <div className="nordic-overlay" aria-hidden="true" style={{ height: 0 }} />
      )}
      {region === "alpine" && (
        <div className="alpine-overlay" aria-hidden="true" style={{ height: 0 }} />
      )}
      {/* isolation: isolate creates a new stacking context so NavBar + content sit above z-0 ambient layer */}
      <div className="flex-1 flex flex-col" style={{ isolation: "isolate" }}>
        <NavBar />
        {children}
      </div>
    </div>
  );
};

export default Layout;
