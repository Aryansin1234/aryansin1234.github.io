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
  const [selectedBadge, setSelectedBadge] = useState<number | null>(null);
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <section
      className="relative certifications-section py-16 px-4 md:px-8 lg:px-16"
      id="certifications"
      ref={ref}
    >
      <RadialGradient
        scale="scale-y-[2]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />
      <div className="title-container flex flex-col justify-center items-center mb-12 md:mb-16 w-full">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
          className="text-center"
        >
          <p className="font-black mb-4 text-2xl md:text-3xl">
            <span className="text-orange">&lt;</span>Certifications
            <span className="text-orange">/&gt;</span>
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl">
            {language === "DE"
              ? "Meine Zertifizierungen"
              : "My Certifications"}
          </h2>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Badge showcase */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 mb-10 md:mb-12">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05, 
                rotate: selectedBadge === index ? 0 : 3,
                transition: { duration: 0.2 } 
              }}
              onClick={() => setSelectedBadge(index === selectedBadge ? null : index)}
              className="relative cursor-pointer"
            >
              {/* Badge shape */}
              <div className="relative w-[150px] h-[150px] md:w-[170px] md:h-[170px] lg:w-[180px] lg:h-[180px]">
                {/* Badge background */}
                <div 
                  className={`absolute inset-0 rounded-full ${
                    selectedBadge === index
                      ? "bg-orange"
                      : theme === "dark" 
                        ? "bg-darkblue" 
                        : "bg-icewhite"
                  } border-[4px] md:border-[5px] lg:border-[6px] ${
                    selectedBadge === index
                      ? "border-orange"
                      : "border-lightblue"
                  } shadow-lg transition-all duration-300`}
                ></div>
                
                {/* Badge ribbon */}
                {selectedBadge === index && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[25px] md:w-[30px] h-[60px] md:h-[70px] bg-orange-600 z-10">
                    <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[12px] md:border-l-[15px] border-l-transparent border-b-[12px] md:border-b-[15px] border-b-orange-800"></div>
                    <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[12px] md:border-r-[15px] border-r-transparent border-b-[12px] md:border-b-[15px] border-b-orange-800"></div>
                  </div>
                )}
                
                {/* Badge content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-3 md:p-4 z-20">
                  <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-2 ${
                    selectedBadge === index
                      ? "bg-white"
                      : "bg-orange/10"
                  } transition-all duration-300`}>
                    <img 
                      src={cert.icon} 
                      alt={cert.title} 
                      className="w-8 h-8 md:w-10 md:h-10 object-contain"
                    />
                  </div>
                  <h3 className={`text-sm md:text-base font-bold text-center line-clamp-2 ${
                    selectedBadge === index ? "text-white" : ""
                  }`}>
                    {cert.title}
                  </h3>
                  <p className={`text-xs mt-1 ${
                    selectedBadge === index ? "text-white/80" : "opacity-70"
                  }`}>
                    {cert.date}
                  </p>
                </div>
                
                {/* Shine effect */}
                <div className="absolute inset-0 rounded-full overflow-hidden">
                  <div className={`absolute top-0 left-0 w-full h-full bg-white opacity-0 ${
                    selectedBadge === index ? "badge-shine" : ""
                  }`}></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Selected badge details */}
        <AnimatePresence mode="wait">
          {selectedBadge !== null && (
            <motion.div
              key={selectedBadge}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className={`rounded-2xl p-6 md:p-8 border-solid border-[3px] md:border-[4px] ${
                theme === "dark" 
                  ? "bg-darkblue border-orange" 
                  : "bg-icewhite border-orange"
              } shadow-xl`}
            >
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="md:w-1/3 flex flex-col items-center text-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-orange/10 flex items-center justify-center mb-4">
                    <img 
                      src={certificationsData[selectedBadge].icon} 
                      alt={certificationsData[selectedBadge].title} 
                      className="w-12 h-12 md:w-16 md:h-16 object-contain"
                    />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{certificationsData[selectedBadge].title}</h3>
                  <p className="text-base md:text-lg mb-1">{certificationsData[selectedBadge].issuer}</p>
                  <p className="text-sm md:text-md opacity-70 mb-4 md:mb-6">{certificationsData[selectedBadge].date}</p>
                  
                  <a 
                    href={certificationsData[selectedBadge].link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-2 md:py-3 px-4 md:px-6 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 w-full text-base md:text-lg"
                  >
                    {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                  </a>
                </div>
                
                <div className="md:w-2/3">
                  <p className="text-lg md:text-xl mb-6 md:mb-8">
                    {language === "DE" 
                      ? certificationsData[selectedBadge].description_DE 
                      : certificationsData[selectedBadge].description
                    }
                  </p>
                  
                  <h4 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-orange">
                    {language === "DE" ? "Fähigkeiten" : "Skills"}
                  </h4>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {(language === "DE" 
                      ? certificationsData[selectedBadge].skills_DE 
                      : certificationsData[selectedBadge].skills
                    ).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-base md:text-lg py-1 md:py-2 px-3 md:px-4 rounded-full bg-orange/10 text-orange"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certifications;
