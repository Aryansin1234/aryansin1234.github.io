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

const SkillSection: React.FC<SkillSectionProps> = ({ skillsData, theme }) => {
  const getSkillIconSrc = (theme: string, skill: Skill) => {
    if (
      theme === "dark" &&
      (skill.title.includes("AWS") || skill.title.includes("Ansible") || skill.title.includes("GitHub"))
    ) {
      return skill.icon[1];
    } else if (skill.title !== "AWS" && skill.title !== "Ansible" && skill.title !== "GitHub") {
      return skill.icon;
    } else {
      return skill.icon[0];
    }
  };

  const getSkillColor = (theme: string, skill: Skill) => {
    if (
      theme === "dark" &&
      (skill.title.includes("AWS") || skill.title.includes("Ansible") || skill.title.includes("GitHub"))
    ) {
      return skill.color[1];
    } else if (skill.title !== "AWS" && skill.title !== "Ansible" && skill.title !== "GitHub") {
      return skill.color;
    } else {
      return skill.color[0];
    }
  };

  return (
    <article
      className={`h-auto rounded-2xl p-6 pt-24 relative z-10 ${
        theme === "dark"
          ? "bg-[--blackblue] dark-mode-shadow"
          : "bg-[--icewhite] dark-shadow"
      }`}
    >
      <div
        className={`absolute top-6 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-xl`}
      >
        <p className="font-black text-2xl md:text-3xl lg:text-4xl">
          <span className="text-[--orange]">&lt;</span>
          {skillsData[0].skillsTitle}
          <span className="text-[--orange]">/&gt;</span>
        </p>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
        {skillsData[0].skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            viewport={{ once: true }}
            className={`skill-item cursor-pointer flex flex-col items-center justify-center gap-3 rounded-xl p-4 text-center ${
              theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"
            }`}
            data-tooltip-id="my-tooltip"
            data-tooltip-content={skill.title}
            style={{
              boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 0 2px ${getSkillColor(theme, skill)}40`,
            }}
            whileHover={{
              y: -5,
              boxShadow: `0 10px 25px ${getSkillColor(theme, skill)}80`,
              transition: { duration: 0.2 }
            }}
          >
            <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
              <img
                src={getSkillIconSrc(theme, skill)}
                alt={`${skill.title} icon`}
                className="w-10 h-10 md:w-12 md:h-12 object-contain"
              />
            </div>
            <h3 className="text-sm md:text-base font-medium">
              {skill.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </article>
  );
};

export default SkillSection;
