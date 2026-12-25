import React, { useEffect, useRef, useState } from "react";

/*
 * A fixed window onto a tall screenshot. The image keeps its full width and natural height;
 * in "hover" mode it scrolls to the bottom while the pointer rests on the frame, in "auto"
 * mode it pans down and back on a loop (touch screens, active previews), and "still" just
 * shows the top. Images shorter than the frame fall back to a normal cover crop.
 */
type Mode = "hover" | "auto" | "still";

const SPEED = 260; // px per second of scroll travel

const ScrollShot: React.FC<{ src: string; alt?: string; mode?: Mode; className?: string; hint?: string }> = ({
  src,
  alt = "",
  mode = "hover",
  className = "",
  hint,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;
    const measure = () => {
      if (!img.naturalWidth) return;
      const h = (img.naturalHeight / img.naturalWidth) * frame.clientWidth;
      setTravel(Math.max(0, Math.round(h - frame.clientHeight)));
    };
    measure();
    img.addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    return () => {
      img.removeEventListener("load", measure);
      ro.disconnect();
    };
  }, [src]);

  const tall = travel > 8;
  const dur = Math.min(14, Math.max(2.4, travel / SPEED));

  return (
    <div
      ref={frameRef}
      className={`shot shot--${mode} ${tall ? "is-tall" : "is-short"} ${className}`}
      style={{ ["--travel" as string]: `${travel}px`, ["--dur" as string]: `${dur}s` }}
    >
      <img ref={imgRef} src={src} alt={alt} loading="lazy" draggable={false} />
      {hint && tall && <span className="shot-hint mono">{hint}</span>}
      {tall && mode !== "still" && (
        <span className="shot-bar" aria-hidden="true">
          <i />
        </span>
      )}
    </div>
  );
};

export default ScrollShot;
