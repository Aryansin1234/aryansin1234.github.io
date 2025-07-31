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
  const [selectedCert, setSelectedCert] = useState<number | null>(null);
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
        <div className="relative h-[600px] mb-16">
          {/* Central hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-orange/20 border-2 border-orange flex items-center justify-center z-10">
            <div className="w-24 h-24 rounded-full bg-orange/30 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-orange flex items-center justify-center text-white text-2xl font-bold">
                {selectedCert !== null ? selectedCert + 1 : certificationsData.length}
              </div>
            </div>
          </div>
          
          {/* Orbital certificates */}
          {certificationsData.map((cert, index) => {
            // Calculate position in orbit
            const angle = (index / certificationsData.length) * 2 * Math.PI;
            const radius = 220; // Orbit radius
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="absolute left-1/2 top-1/2 w-20 h-20 -ml-10 -mt-10 z-20"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedCert(index)}
                  className={`w-full h-full rounded-full flex items-center justify-center cursor-pointer ${
                    selectedCert === index 
                      ? "ring-4 ring-orange" 
                      : ""
                  } ${
                    theme === "dark" 
                      ? "bg-darkblue border-2 border-lightblue hover:border-orange" 
                      : "bg-white border-2 border-lightblue hover:border-orange"
                  } transition-all duration-300 shadow-lg`}
                >
                  <img 
                    src={cert.icon} 
                    alt={cert.title} 
                    className="w-10 h-10 object-contain"
                  />
                </motion.div>
                
                {/* Connecting line to center */}
                <div 
                  className="absolute top-1/2 left-1/2 -z-10 origin-left"
                  style={{
                    width: Math.sqrt(x*x + y*y) + 'px',
                    height: '2px',
                    background: selectedCert === index ? 'var(--orange)' : 'var(--lightblue)',
                    transform: `rotate(${Math.atan2(y, x) * (180 / Math.PI)}deg)`,
                    opacity: selectedCert === index ? 1 : 0.3,
                    transition: 'all 0.3s ease'
                  }}
                ></div>
              </motion.div>
            );
          })}
          
          {/* Orbital paths */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full border border-dashed border-lightblue/30 -z-10"></div>
        </div>
        
        {/* Selected certificate details */}
        <AnimatePresence mode="wait">
          {selectedCert !== null && (
            <motion.div
              key={selectedCert}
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
                      src={certificationsData[selectedCert].icon} 
                      alt={certificationsData[selectedCert].title} 
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{certificationsData[selectedCert].title}</h3>
                  <p className="text-lg mb-1">{certificationsData[selectedCert].issuer}</p>
                  <p className="text-md opacity-70 mb-6">{certificationsData[selectedCert].date}</p>
                  
                  <a 
                    href={certificationsData[selectedCert].link} 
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
                      ? certificationsData[selectedCert].description_DE 
                      : certificationsData[selectedCert].description
                    }
                  </p>
                  
                  <h4 className="text-xl font-bold mb-4 text-orange">
                    {language === "DE" ? "Fähigkeiten" : "Skills"}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {(language === "DE" 
                      ? certificationsData[selectedCert].skills_DE 
                      : certificationsData[selectedCert].skills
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
