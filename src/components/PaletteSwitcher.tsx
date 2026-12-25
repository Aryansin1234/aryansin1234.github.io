import React, { useState } from "react";
import { getPalette, PALETTES, setPalette } from "../lib/palette";
import { useTheme } from "../context/theme-context";

/* Floating picker for comparing colour palettes. */
const PaletteSwitcher: React.FC = () => {
  const { theme } = useTheme();
  const [active, setActive] = useState(getPalette().id);
  const [open, setOpen] = useState(true);

  const pick = (id: string) => {
    const root = document.documentElement;
    root.classList.add("palette-anim");
    setPalette(id);
    setActive(id);
    window.setTimeout(() => root.classList.remove("palette-anim"), 700);
  };

  const current = PALETTES.find((p) => p.id === active) ?? PALETTES[0];

  return (
    <div className={`pal ${open ? "is-open" : ""}`} role="group" aria-label="Colour palette">
      <button className="pal-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle palette picker">
        <span
          className="pal-dot"
          style={{
            ["--sw" as string]: current[theme].accent,
            ["--sw2" as string]: current[theme].accent2 ?? current[theme].accent,
          }}
        />
      </button>
      {open && (
        <>
          <span className="pal-name mono">{current.name}</span>
          <span className="pal-swatches">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                className={`pal-swatch ${p.id === active ? "is-active" : ""}`}
                onClick={() => pick(p.id)}
                aria-label={p.name}
                aria-pressed={p.id === active}
                title={p.name}
                style={{
                  background: p[theme].bg,
                  ["--sw" as string]: p[theme].accent,
                  ["--sw2" as string]: p[theme].accent2 ?? p[theme].accent,
                }}
              >
                <span />
              </button>
            ))}
          </span>
        </>
      )}
    </div>
  );
};

export default PaletteSwitcher;
