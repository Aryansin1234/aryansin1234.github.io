import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import RadialGradient from "./RadialGradient";

const Certifications: React.FC = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const handleTabChange = (index: number) => {
    setDirection(index > activeTab ? 1 : -1);
    setActiveTab(index);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <section
      className={`relative certifications-section max-lg:p-16 ${
        theme === "dark" ? "bg-blackblue" : "bg-white"
      }`}
      id="certifications"
      ref={ref}
    >
      <RadialGradient
        scale="scale-y-[2]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />
      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
        >
          <p className="font-black mb-6">
            <span className="text-orange">&lt;</span>Certifications
            <span className="text-orange">/&gt;</span>
          </p>
          <h2>
            {language === "DE"
              ? "Meine Zertifizierungen"
              : "My Certifications"}
          </h2>
        </motion.div>
      </div>

      <div className="px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {/* Tabs navigation */}
        <div className="flex overflow-x-auto no-scrollbar gap-4 mb-12 pb-4">
          {certificationsData.map((cert, index) => (
            <button
              key={index}
              onClick={() => handleTabChange(index)}
              className={`flex-shrink-0 flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 ${
                activeTab === index 
                  ? theme === "dark" 
                    ? "bg-orange text-white" 
                    : "bg-orange text-white"
                  : theme === "dark"
                    ? "bg-darkblue text-white hover:bg-darkblue/80"
                    : "bg-icewhite text-gray-700 hover:bg-gray-200"
              }`}
            >
              <img 
                src={cert.icon} 
                alt={cert.title} 
                className="w-6 h-6 object-contain"
              />
              <span className="whitespace-nowrap">{cert.title}</span>
            </button>
          ))}
        </div>
        
        {/* Content area */}
        <div className="relative overflow-hidden min-h-[500px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={activeTab}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "tween", duration: 0.5 }}
              className={`w-full rounded-2xl p-8 border-solid border-[0.4rem] ${
                theme === "dark" 
                  ? "bg-darkblue border-lightblue" 
                  : "bg-icewhite border-lightblue"
              } shadow-lg`}
            >
              <div className="flex flex-col md:flex-row gap-12">
                {/* Left column - Certificate info */}
                <div className="md:w-1/3 flex flex-col items-center text-center">
                  <div className="w-32 h-32 mb-6 p-4 rounded-full bg-orange/10 flex items-center justify-center">
                    <img 
                      src={certificationsData[activeTab].icon} 
                      alt={certificationsData[activeTab].title} 
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-2">{certificationsData[activeTab].title}</h3>
                  <p className="text-xl mb-1">{certificationsData[activeTab].issuer}</p>
                  <p className="text-md opacity-70 mb-6">{certificationsData[activeTab].date}</p>
                  
                  <a 
                    href={certificationsData[activeTab].link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-3 px-6 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 w-full"
                  >
                    {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                  </a>
                </div>
                
                {/* Right column - Details */}
                <div className="md:w-2/3">
                  <h4 className="text-2xl font-bold mb-4 text-orange">
                    {language === "DE" ? "Beschreibung" : "Description"}
                  </h4>
                  <p className="text-xl mb-8">
                    {language === "DE" 
                      ? certificationsData[activeTab].description_DE 
                      : certificationsData[activeTab].description
                    }
                  </p>
                  
                  <h4 className="text-2xl font-bold mb-4 text-orange">
                    {language === "DE" ? "Fähigkeiten" : "Skills"}
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {(language === "DE" 
                      ? certificationsData[activeTab].skills_DE 
                      : certificationsData[activeTab].skills
                    ).map((skill, idx) => (
                      <div 
                        key={idx} 
                        className={`p-4 rounded-lg ${
                          theme === "dark" 
                            ? "bg-blackblue" 
                            : "bg-white"
                        } flex items-center gap-3`}
                      >
                        <div className="w-3 h-3 rounded-full bg-orange"></div>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
