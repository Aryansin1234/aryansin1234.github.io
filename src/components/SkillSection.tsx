import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/language-context";

interface Skill {
  title: string;
  hash: string;
  icon?: any;
  color?: any;
  textOnly?: boolean;
  tag?: string;
}

interface SkillCategory {
  readonly skillsTitle: string;
  readonly skillsTitle_JA?: string;
  readonly skills: readonly Skill[];
}

interface SkillSectionProps {
  skillsData: readonly SkillCategory[];
  theme: "dark" | "light";
  cols?: number;
  compact?: boolean;
}

const THEMED_SKILLS = ["AWS", "Ansible", "GitHub", "Vault", "LangGraph"];

function getSkillIconSrc(skill: Skill, theme: "dark" | "light"): string | null {
  if (!skill.icon) return null;
  const needsTheme = THEMED_SKILLS.some((s) => skill.title.includes(s));
  if (theme === "dark" && needsTheme) return skill.icon[1];
  return needsTheme ? skill.icon[0] : skill.icon;
}

function getSkillColor(skill: Skill, theme: "dark" | "light"): string {
  if (!skill.color) return "#9daaf2";
  const needsTheme = THEMED_SKILLS.some((s) => skill.title.includes(s));
  if (theme === "dark" && needsTheme) return skill.color[1];
  return needsTheme ? skill.color[0] : skill.color;
}

// ── Icon card with 3D tilt ──────────────────────────────────
function IconCard({
  skill,
  iconSrc,
  brandColor,
  index,
  compact = false,
}: {
  skill: Skill;
  iconSrc: string;
  brandColor: string;
  index: number;
  compact?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.transform = `perspective(600px) rotateY(${dx * 12}deg) rotateX(${-dy * 12}deg) translateZ(8px) scale(1.04)`;
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "";
    el.style.boxShadow = "";
  };

  return (
    <div
      ref={cardRef}
      className={`iris-card${compact ? " iris-card--compact" : ""}`}
      data-tooltip-id="my-tooltip"
      data-tooltip-content={skill.title}
      style={{
        "--iris-delay": `${index * 55}ms`,
        "--iris-dur": `${(index % 4) * 0.8}s`,
        "--iris-brand-color": brandColor,
        transition: "box-shadow 220ms ease",
      } as React.CSSProperties}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 12px 40px rgba(0,0,0,0.14), 0 0 0 1.5px ${brandColor}99, 0 0 24px ${brandColor}44, inset 0 1px 0 rgba(255,255,255,0.9)`;
      }}
    >
      <div
        className="iris-card-glow"
        style={{ background: `radial-gradient(circle, ${brandColor}88 0%, transparent 70%)` }}
        aria-hidden="true"
      />
      <img
        src={iconSrc}
        alt={`${skill.title} icon`}
        className={compact ? "iris-card-icon--compact" : "h-[7rem] max-sm:h-[5rem] w-auto object-contain"}
      />
      {!compact && <span className="iris-card-name sr-only">{skill.title}</span>}
    </div>
  );
}

// ── Text-only card ──────────────────────────────────────────
function TextCard({
  skill,
  brandColor,
  index,
}: {
  skill: Skill;
  brandColor: string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.transform = `perspective(600px) rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) translateZ(6px) scale(1.03)`;
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "";
    el.style.boxShadow = "";
  };

  return (
    <div
      ref={cardRef}
      className="iris-card-text"
      data-tooltip-id="my-tooltip"
      data-tooltip-content={skill.title}
      style={{
        "--iris-brand-color": brandColor,
        "--iris-delay": `${index * 55}ms`,
        transition: "box-shadow 220ms ease",
      } as React.CSSProperties}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 10px 32px rgba(0,0,0,0.12), 0 0 0 1.5px ${brandColor}99, 0 0 20px ${brandColor}33, inset 0 1px 0 rgba(255,255,255,0.85)`;
      }}
    >
      <span className="iris-card-text-label">{skill.title}</span>
      {skill.tag && <span className="iris-card-text-tag">{skill.tag}</span>}
    </div>
  );
}

// ── Section ─────────────────────────────────────────────────
const SkillSection: React.FC<SkillSectionProps> = ({ skillsData, theme, cols, compact = false }) => {
  const { language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.055, delayChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14, scale: 0.93 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { type: "spring" as const, stiffness: 120, damping: 14 },
    },
  };

  const title =
    language === "JA" && skillsData[0].skillsTitle_JA
      ? skillsData[0].skillsTitle_JA
      : skillsData[0].skillsTitle;

  return (
    <motion.article
      className={`iris-panel${compact ? " iris-panel--compact" : " w-full h-full"}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={containerVariants}
    >
      <div className="iris-panel-bg" aria-hidden="true" />
      <div className="iris-panel-glass" aria-hidden="true" />

      <div className="iris-panel-inner">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <div className="iris-title">
            <span className="iris-title-dot" aria-hidden="true" />
            {title}
          </div>
        </motion.div>

        <motion.div
          className="iris-grid grid gap-2.5 max-sm:gap-2"
          style={{
            gridTemplateColumns: cols
              ? `repeat(${cols}, 1fr)`
              : "repeat(auto-fill, minmax(90px, 1fr))",
          }}
          variants={containerVariants}
        >
          {skillsData[0].skills.map((skill, i) => {
            const brandColor = getSkillColor(skill, theme);
            const iconSrc = getSkillIconSrc(skill, theme);

            return (
              <motion.div key={skill.title} variants={itemVariants}>
                {iconSrc ? (
                  <IconCard skill={skill} iconSrc={iconSrc} brandColor={brandColor} index={i} compact={compact} />
                ) : (
                  <TextCard skill={skill} brandColor={brandColor} index={i} />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.article>
  );
};

export default SkillSection;
