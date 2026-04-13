import React from "react";
import { motion } from "framer-motion";

interface Skill {
  title: string;
  hash: string;
  icon?: any;
  color?: any;
}

interface SkillCategory {
  readonly skillsTitle: string;
  readonly skills: readonly Skill[];
}

interface SkillSectionProps {
  skillsData: readonly SkillCategory[];
  theme: "dark" | "light";
}

// Skills that require theme-specific variants
const THEMED_SKILLS = ["AWS", "Ansible", "GitHub", "Vault"];

const SkillSection: React.FC<SkillSectionProps> = ({ skillsData, theme }) => {
  const needsThemeVariant = (skillTitle: string) =>
    THEMED_SKILLS.some((s) => skillTitle.includes(s));

  const getSkillIconSrc = (skill: Skill) => {
    if (theme === "dark" && needsThemeVariant(skill.title)) {
      return skill.icon[1];
    }
    return needsThemeVariant(skill.title) ? skill.icon[0] : skill.icon;
  };

  const getSkillColor = (skill: Skill) => {
    if (theme === "dark" && needsThemeVariant(skill.title)) {
      return skill.color[1];
    }
    return needsThemeVariant(skill.title) ? skill.color[0] : skill.color;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <motion.article
      className={`h-auto rounded-2xl p-16 pt-32 grid grid-cols-3 gap-10 relative z-10 max-lg:w-full max-lg:grid-cols-2 max-lg:p-8 max-lg:pt-32 ${
        theme === "dark"
          ? "bg-[--blackblue] dark-mode-shadow"
          : "bg-[--icewhite] dark-shadow"
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <motion.div
        className="absolute top-10 left-0 right-0 px-4 py-2 rounded-t-xl max-lg:top-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <p className="font-black text-4xl text-center max-lg:text-2xl">
          <span className="text-[--orange]">&lt;</span>
          {skillsData[0].skillsTitle}
          <span className="text-[--orange]">/&gt;</span>
        </p>
      </motion.div>

      {skillsData[0].skills.map((skill) => {
        const skillColor = getSkillColor(skill);

        return (
          <motion.div
            key={skill.title}
            variants={itemVariants}
            className={`skill-item cursor-pointer flex flex-col gap-6 rounded-2xl p-8 border-solid border-[0.25rem] text-center max-lg:items-center ${
              theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"
            }`}
            data-tooltip-id="my-tooltip"
            data-tooltip-content={skill.title}
            style={{
              borderColor: skillColor,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.animation = "pulse 2s infinite";
              e.currentTarget.style.transform = "scale(1)";
              document.documentElement.style.setProperty(
                "--box-shadow-color",
                `${skillColor}b3`
              );
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.animation = "";
              e.currentTarget.style.transform = "";
              document.documentElement.style.setProperty(
                "--box-shadow-color",
                "inherit"
              );
            }}
          >
            <img
              src={getSkillIconSrc(skill)}
              alt={`${skill.title}-icon`}
              className="h-[10rem]"
            />
            <h3 className="max-lg:text-[2rem] max-sm:text-[1.5rem] min-[1024px]:hidden break-words truncate text-center w-full">
              {skill.title}
            </h3>
          </motion.div>
        );
      })}
    </motion.article>
  );
};

export default SkillSection;
