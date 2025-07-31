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
import SkillSection from "./SkillSection";
import RadialGradient from "./RadialGradient";
import { motion, useScroll, useTransform } from "framer-motion";

const TechStack: React.FC = () => {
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
  
  return (
    <React.Fragment>
      <section
        className="relative tech-stack px-4 py-16 md:px-8 lg:px-16 xl:px-24"
        id="skills"
        ref={ref}
      >
        <RadialGradient
          scale="scale-y-[3]"
          opacity={theme === "light" ? "opacity-30" : "opacity-30"}
          position="top-[55rem]"
        />
        
        {/* Section Title */}
        <div className="mb-16 text-center">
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
        
        {/* Skills Container */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Main Skills Section */}
            <div className="lg:col-span-2">
              <SkillSection skillsData={skillsDataWeb} theme={theme} />
            </div>
            
            {/* Secondary Skills Sections */}
            <div>
              <SkillSection skillsData={skillsDataDesign} theme={theme} />
            </div>
            <div>
              <SkillSection skillsData={skillsDataCMS} theme={theme} />
            </div>
          </div>
        </div>
      </section>
      
      {/* Tooltip */}
      <ReactTooltip
        place="top"
        id="my-tooltip"
        style={{
          fontSize: "1rem",
          zIndex: 10,
          backgroundColor: "var(--orange)",
          borderRadius: "0.5rem",
          padding: "0.5rem 1rem",
        }}
      />
    </React.Fragment>
  );
};

export default TechStack;
