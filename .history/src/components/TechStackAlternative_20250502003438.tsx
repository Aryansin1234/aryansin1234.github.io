import React, { useRef } from "react";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { useSectionInView } from "../assets/lib/hooks";
import {
  skillsDataCMS,
  skillsDataDesign,
  skillsDataWeb,
} from "../assets/lib/data";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import RadialGradient from "./RadialGradient";
import { motion, useScroll, useTransform } from "framer-motion";

const TechStackAlternative: React.FC = () => {
  const { ref } = useSectionInView("Skills");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  
  // Helper function to get the correct icon source
  const getSkillIconSrc = (theme: string, skill: any) => {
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

  // Helper function to get the correct color
  const getSkillColor = (theme: string, skill: any) => {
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
    <section
      className="relative py-20 px-4 md:px-8 lg:px-16"
      id="skills"
      ref={ref}
    >
      <RadialGradient
        scale="scale-y-[3]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[55rem]"
      />
      
      {/* Section Title */}
      <div className="text-center mb-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
          className="inline-block"
        >
          <p className="font-black mb-4 text-xl md:text-2xl">
            <span className="text-[--orange]">&lt;</span>Skills
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            {language === "DE"
              ? "Meine Techstack und Skills"
              : "My TechStack and Skills"}
          </h2>
        </motion.div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        {/* DevOps Skills */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold">
              <span className="text-[--orange]">&lt;</span>
              {skillsDataWeb[0].skillsTitle}
              <span className="text-[--orange]">/&gt;</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {skillsDataWeb[0].skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -5,
                  boxShadow: `0 10px 25px ${getSkillColor(theme, skill)}80`,
                }}
                className={`flex flex-col items-center justify-center p-4 rounded-xl ${
                  theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"
                }`}
                style={{
                  boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 0 1px ${getSkillColor(theme, skill)}30`,
                }}
                data-tooltip-id="skill-tooltip"
                data-tooltip-content={skill.title}
              >
                <div className="w-12 h-12 flex items-center justify-center mb-2">
                  <img
                    src={getSkillIconSrc(theme, skill)}
                    alt={`${skill.title} icon`}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span className="text-xs font-medium text-center">{skill.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Databases and DevTools in a row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Databases */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold">
                <span className="text-[--orange]">&lt;</span>
                {skillsDataDesign[0].skillsTitle}
                <span className="text-[--orange]">/&gt;</span>
              </h3>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {skillsDataDesign[0].skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: `0 10px 25px ${getSkillColor(theme, skill)}80`,
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl ${
                    theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"
                  }`}
                  style={{
                    boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 0 1px ${getSkillColor(theme, skill)}30`,
                  }}
                  data-tooltip-id="skill-tooltip"
                  data-tooltip-content={skill.title}
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-2">
                    <img
                      src={getSkillIconSrc(theme, skill)}
                      alt={`${skill.title} icon`}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <span className="text-xs font-medium text-center">{skill.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* DevTools */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold">
                <span className="text-[--orange]">&lt;</span>
                {skillsDataCMS[0].skillsTitle}
                <span className="text-[--orange]">/&gt;</span>
              </h3>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {skillsDataCMS[0].skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: `0 10px 25px ${getSkillColor(theme, skill)}80`,
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl ${
                    theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"
                  }`}
                  style={{
                    boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 0 1px ${getSkillColor(theme, skill)}30`,
                  }}
                  data-tooltip-id="skill-tooltip"
                  data-tooltip-content={skill.title}
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-2">
                    <img
                      src={getSkillIconSrc(theme, skill)}
                      alt={`${skill.title} icon`}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <span className="text-xs font-medium text-center">{skill.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <ReactTooltip
        id="skill-tooltip"
        place="top"
        style={{
          fontSize: "0.875rem",
          backgroundColor: "var(--orange)",
          borderRadius: "0.5rem",
          padding: "0.5rem 0.75rem",
          zIndex: 10,
        }}
      />
    </section>
  );
};

export default TechStackAlternative;