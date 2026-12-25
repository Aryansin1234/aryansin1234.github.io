import React, { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../../lib/smooth";

/**
 * Renders text as masked words so GSAP can reveal them.
 * Wrap words in *asterisks* to set them in the serif italic accent face.
 */
export const SplitWords: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const tokens: { word: string; em: boolean }[] = [];
  let em = false;
  text.split(/(\*)/).forEach((part) => {
    if (part === "*") {
      em = !em;
      return;
    }
    part
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => tokens.push({ word, em }));
  });
  return (
    <span className={className} aria-label={text.replace(/\*/g, "")}>
      {tokens.map((tk, i) => (
        <React.Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span className={`wi ${tk.em ? "em" : ""}`}>{tk.word}</span>
          </span>
          {i < tokens.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </span>
  );
};

export const SectionHead: React.FC<{
  index: string;
  label: string;
  title: string;
  aside?: React.ReactNode;
}> = ({ index, label, title, aside }) => (
  <div className="sec-head">
    <div className="sec-meta mono" data-reveal>
      <span className="sec-index">({index})</span>
      <span>{label}</span>
      <span className="sec-rule" />
    </div>
    <div className="sec-head-row">
      <h2 className="sec-title" data-split>
        <SplitWords text={title} />
      </h2>
      {aside && (
        <div className="sec-aside" data-reveal>
          {aside}
        </div>
      )}
    </div>
  </div>
);

function stickyParent(el: HTMLElement): HTMLElement | null {
  for (let n: HTMLElement | null = el; n && n !== document.body; n = n.parentElement) {
    if (getComputedStyle(n).position === "sticky") return n.parentElement;
  }
  return null;
}

/**
 * Scroll-linked reveals for [data-split] word masks and [data-reveal] blocks inside `ref`.
 * Direction-aware and repeatable: content rises in from below when scrolling down, drifts
 * up and out as it leaves the top, and does the mirror image when scrolling back up.
 */
export function useReveal(ref: React.RefObject<HTMLElement>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (!ref.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".wi");
        gsap.set(words, { yPercent: 115, rotate: 4 });
        const show = (from: 1 | -1) =>
          gsap.fromTo(
            words,
            { yPercent: 115 * from, rotate: 4 * from },
            { yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.04, overwrite: true },
          );
        const hide = (to: 1 | -1) =>
          gsap.to(words, { yPercent: 115 * to, rotate: 4 * to, duration: 0.6, ease: "power3.in", stagger: 0.015, overwrite: true });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          end: "bottom 8%",
          onEnter: () => show(1),
          onLeave: () => hide(-1),
          onEnterBack: () => show(-1),
          onLeaveBack: () => hide(1),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.set(el, { y: 40, opacity: 0 });
        const show = (from: 1 | -1) =>
          gsap.fromTo(
            el,
            { y: 40 * from, opacity: 0, scale: 0.985 },
            { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", delay, overwrite: true },
          );
        const hide = (to: 1 | -1) =>
          gsap.to(el, { y: 40 * to, opacity: 0, scale: 0.985, duration: 0.55, ease: "power2.in", overwrite: true });
        ScrollTrigger.create({
          trigger: el,
          // sticky blocks travel with their parent, so they should exit with it
          endTrigger: stickyParent(el) ?? el,
          start: "top 92%",
          end: "bottom 6%",
          onEnter: () => show(1),
          onLeave: () => hide(-1),
          onEnterBack: () => show(-1),
          onLeaveBack: () => hide(1),
        });
      });
    }, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
