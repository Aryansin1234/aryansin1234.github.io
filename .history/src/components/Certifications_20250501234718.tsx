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
      className="relative certifications-section max-lg:p-16"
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
        {/* Badge showcase */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.1, 
                rotate: selectedBadge === index ? 0 : 5,
                transition: { duration: 0.2 } 
              }}
              onClick={() => setSelectedBadge(index === selectedBadge ? null : index)}
              className="relative cursor-pointer"
            >
              {/* Badge shape */}
              <div className="relative w-[180px] h-[180px]">
                {/* Badge background */}
                <div 
                  className={`absolute inset-0 rounded-full ${
                    selectedBadge === index
                      ? "bg-orange"
                      : theme === "dark" 
                        ? "bg-darkblue" 
                        : "bg-icewhite"
                  } border-[6px] ${
                    selectedBadge === index
                      ? "border-orange"
                      : "border-lightblue"
                  } shadow-lg transition-all duration-300`}
                ></div>
                
                {/* Badge ribbon */}
                {selectedBadge === index && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-[30px] h-[70px] bg-orange-600 z-10">
                    <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[15px] border-l-transparent border-b-[15px] border-b-orange-800"></div>
                    <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[15px] border-r-transparent border-b-[15px] border-b-orange-800"></div>
                  </div>
                )}
                
                {/* Badge content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 z-20">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${
                    selectedBadge === index
                      ? "bg-white"
                      : "bg-orange/10"
                  } transition-all duration-300`}>
                    <img 
                      src={cert.icon} 
                      alt={cert.title} 
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <h3 className={`text-sm font-bold text-center line-clamp-2 ${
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
              className={`rounded-2xl p-8 border-solid border-[0.4rem] ${
                theme === "dark" 
                  ? "bg-darkblue border-orange" 
                  : "bg-icewhite border-orange"
              } shadow-xl`}
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-orange/10 flex items-center justify-center mb-4">
                    <img 
                      src={certificationsData[selectedBadge].icon} 
                      alt={certificationsData[selectedBadge].title} 
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{certificationsData[selectedBadge].title}</h3>
                  <p className="text-lg mb-1">{certificationsData[selectedBadge].issuer}</p>
                  <p className="text-md opacity-70 mb-6">{certificationsData[selectedBadge].date}</p>
                  
                  <a 
                    href={certificationsData[selectedBadge].link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-3 px-6 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 w-full"
                  >
                    {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                  </a>
                </div>
                
                <div className="md:w-2/3">
                  <p className="text-xl mb-8">
                    {language === "DE" 
                      ? certificationsData[selectedBadge].description_DE 
                      : certificationsData[selectedBadge].description
                    }
                  </p>
                  
                  <h4 className="text-xl font-bold mb-4 text-orange">
                    {language === "DE" ? "Fähigkeiten" : "Skills"}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {(language === "DE" 
                      ? certificationsData[selectedBadge].skills_DE 
                      : certificationsData[selectedBadge].skills
                    ).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-lg py-2 px-4 rounded-full bg-orange/10 text-orange"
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
