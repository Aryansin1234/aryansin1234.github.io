import React, { useRef, useState } from "react";
import { useSectionInView } from "../assets/lib/hooks";
import {
  skillsDataCMS,
  skillsDataDesign,
  skillsDataWeb,
} from "../assets/lib/data";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import RadialGradient from "./RadialGradient";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const TechStackModern: React.FC = () => {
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
  
  // State for active category
  const [activeCategory, setActiveCategory] = useState("DevOps");
  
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
  
  // Get active skills based on category
  const getActiveSkills = () => {
    switch(activeCategory) {
      case "DevOps":
        return skillsDataWeb[0].skills;
      case "Databases":
        return skillsDataDesign[0].skills;
      case "DevTools":
        return skillsDataCMS[0].skills;
      default:
        return skillsDataWeb[0].skills;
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
      
      <div className="max-w-5xl mx-auto">
        {/* Category Tabs */}
        <div className="flex justify-center mb-12 overflow-x-auto pb-2">
          <div className={`
            flex p-1 rounded-full
            ${theme === "dark" ? "bg-[--darkblue]" : "bg-gray-100"}
          `}>
            {[
              { id: "DevOps", name: skillsDataWeb[0].skillsTitle },
              { id: "Databases", name: skillsDataDesign[0].skillsTitle },
              { id: "DevTools", name: skillsDataCMS[0].skillsTitle }
            ].map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  relative px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
                  ${activeCategory === category.id 
                    ? "text-white" 
                    : theme === "dark" ? "text-gray-300" : "text-gray-600"}
                `}
              >
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-full bg-[--orange]"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                  />
                )}
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Skills Grid */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6"
            >
              {getActiveSkills().map((skill, index) => (
                <motion.div
                  key={`${activeCategory}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ 
                    y: -5, 
                    boxShadow: `0 10px 25px ${getSkillColor(theme, skill)}80`,
                    transition: { duration: 0.2 }
                  }}
                  className={`
                    flex flex-col items-center justify-center p-4 rounded-xl
                    ${theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"}
                  `}
                  style={{
                    boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)`,
                    border: `1px solid ${getSkillColor(theme, skill)}30`
                  }}
                >
                  <div className="w-16 h-16 flex items-center justify-center mb-3 p-3 rounded-full" 
                       style={{ backgroundColor: `${getSkillColor(theme, skill)}20` }}>
                    <img
                      src={getSkillIconSrc(theme, skill)}
                      alt={`${skill.title} icon`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-sm font-medium text-center">{skill.title}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TechStackModern;