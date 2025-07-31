import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import RadialGradient from "./RadialGradient";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Certifications: React.FC = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const nextCertificate = () => {
    setCurrentIndex((prev) => (prev + 1) % certificationsData.length);
  };

  const prevCertificate = () => {
    setCurrentIndex((prev) => (prev - 1 + certificationsData.length) % certificationsData.length);
  };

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
        <div className="flex justify-center items-center mb-16">
          <div className="relative w-full max-w-3xl h-[500px] perspective">
            {/* Navigation buttons */}
            <button 
              onClick={prevCertificate}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-orange text-white hover:bg-orange/80 transition-all duration-300"
            >
              <FiChevronLeft size={24} />
            </button>
            
            <button 
              onClick={nextCertificate}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-orange text-white hover:bg-orange/80 transition-all duration-300"
            >
              <FiChevronRight size={24} />
            </button>
            
            {/* 3D Cube */}
            <div 
              className="w-full h-full relative preserve-3d transition-transform duration-1000"
              style={{ transform: `rotateY(${currentIndex * -90}deg)` }}
            >
              {certificationsData.map((cert, index) => {
                // Calculate position for each face of the cube
                const rotateY = index * 90;
                const translateZ = 250; // Half of container width
                
                return (
                  <div
                    key={index}
                    className="absolute inset-0 w-full h-full backface-hidden"
                    style={{ transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px)` }}
                  >
                    <div 
                      className={`w-full h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col ${
                        theme === "dark" 
                          ? "bg-darkblue border-lightblue" 
                          : "bg-icewhite border-lightblue"
                      } shadow-2xl`}
                    >
                      <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-orange/10 flex items-center justify-center">
                          <img 
                            src={cert.icon} 
                            alt={cert.title} 
                            className="w-12 h-12 object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold">{cert.title}</h3>
                          <p className="text-lg">{cert.issuer}</p>
                          <p className="text-sm opacity-70">{cert.date}</p>
                        </div>
                      </div>
                      
                      <p className="text-lg mb-6 flex-grow">
                        {language === "DE" ? cert.description_DE : cert.description}
                      </p>
                      
                      <div>
                        <h4 className="text-lg font-bold mb-3 text-orange">
                          {language === "DE" ? "Fähigkeiten" : "Skills"}
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                            <span 
                              key={idx} 
                              className="text-md py-1 px-3 rounded-full bg-orange/10 text-orange"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        
                        <a 
                          href={cert.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-block py-2 px-6 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300"
                        >
                          {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Navigation dots */}
        <div className="flex justify-center gap-3 mt-8">
          {certificationsData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index 
                  ? "bg-orange scale-125" 
                  : theme === "dark" ? "bg-lightblue/50" : "bg-gray-300"
              }`}
              aria-label={`Go to certificate ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
