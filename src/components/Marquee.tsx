import React, { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/smooth";

const Star = () => (
  <svg className="mq-star" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 0v100M0 50h100M14.6 14.6l70.8 70.8M85.4 14.6L14.6 85.4" />
  </svg>
);

const Row: React.FC<{ items: string[]; outline?: boolean }> = ({ items, outline }) => (
  <div className={`mq-track ${outline ? "mq-outline" : ""}`}>
    {[0, 1].map((dup) => (
      <div className="mq-group" key={dup} aria-hidden={dup === 1}>
        {items.map((it) => (
          <span className="mq-item" key={it + dup}>
            {it}
            <Star />
          </span>
        ))}
      </div>
    ))}
  </div>
);

const Marquee: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray<HTMLElement>(".mq-track");
      const tweens = tracks.map((el, i) => {
        const tw = gsap.fromTo(
          el,
          { xPercent: i % 2 ? -50 : 0 },
          { xPercent: i % 2 ? 0 : -50, duration: 38 + i * 6, ease: "none", repeat: -1 },
        );
        tw.totalTime(tw.duration() * 50);
        return tw;
      });

      const skewTo = gsap.quickTo(".mq-track", "skewX", { duration: 0.4, ease: "power3.out" });
      let dir = 1;
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (self.direction !== dir) dir = self.direction;
          const boost = 1 + Math.min(Math.abs(v) / 250, 7);
          tweens.forEach((tw) => {
            gsap.to(tw, { timeScale: dir * boost, duration: 0.25, overwrite: true });
            gsap.to(tw, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          });
          skewTo(gsap.utils.clamp(-8, 8, v / -300));
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div className="marquee" ref={ref} aria-label="Focus areas">
      <Row items={["Forward Deployed", "Agentic AI", "Multi-Agent Systems", "LangGraph", "Customer-Embedded", "Zero to Production"]} />
      <Row outline items={["Kubernetes", "SAP BTP", "Terraform", "Istio", "Observability", "Cloud Native", "Platform Engineering"]} />
    </div>
  );
};

export default Marquee;
