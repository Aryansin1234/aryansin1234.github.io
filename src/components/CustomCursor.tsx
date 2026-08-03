import React, { useEffect, useRef, useState } from "react";

const CustomCursor: React.FC = () => {
  const trailRef  = useRef<HTMLDivElement>(null);
  const dotRef    = useRef<HTMLDivElement>(null);
  const glowRef   = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const pos   = useRef({ x: -200, y: -200 });
  const trail = useRef({ x: -200, y: -200 });
  const rafId = useRef<number>(0);
  const isTouch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  useEffect(() => {
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      // Dot snaps instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
      // Glow snaps instantly
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
      }
    };

    const animate = () => {
      // Trail lags smoothly
      trail.current.x += (pos.current.x - trail.current.x) * 0.1;
      trail.current.y += (pos.current.y - trail.current.y) * 0.1;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trail.current.x - 16}px, ${trail.current.y - 16}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    const onOver = (e: MouseEvent) => {
      setHovered(!!(e.target as HTMLElement).closest("a, button, [role=button], input, textarea"));
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    rafId.current = requestAnimationFrame(animate);
    document.body.style.cursor = "none";

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafId.current);
      document.body.style.cursor = "";
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Glow aura — largest, most transparent, snaps */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 z-[99997] pointer-events-none rounded-full"
        style={{
          width: 40,
          height: 40,
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: hovered ? 0.35 : 0.18,
          transform: "translate(-200px,-200px)",
          transition: "opacity 0.2s ease, width 0.2s ease, height 0.2s ease",
          ...(hovered ? { width: 60, height: 60 } : {}),
        }}
      />

      {/* Trail ring — lags behind with lerp */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none rounded-full"
        style={{
          width: 32,
          height: 32,
          border: "1.5px solid var(--accent)",
          opacity: hovered ? 0.9 : 0.5,
          transform: "translate(-200px,-200px)",
          transition: "opacity 0.2s ease, width 0.15s ease, height 0.15s ease, border-color 0.3s ease",
          ...(hovered ? { width: 44, height: 44 } : {}),
        }}
      />

      {/* Dot — snaps to exact cursor position */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full"
        style={{
          width: 8,
          height: 8,
          background: "var(--accent)",
          opacity: hovered ? 0 : 1,
          transform: "translate(-200px,-200px)",
          transition: "opacity 0.15s ease",
          boxShadow: "0 0 6px var(--accent)",
        }}
      />
    </>
  );
};

export default CustomCursor;
