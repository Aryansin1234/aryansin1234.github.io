import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import RadialGradient from "./RadialGradient";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";

const Certifications: React.FC = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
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

      <div className="relative px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {/* Navigation buttons */}
        <button 
          onClick={scrollLeft} 
          className={`absolute left-20 top-1/2 transform -translate-y-1/2 z-10 p-4 rounded-full ${
            theme === "dark" ? "bg-darkblue" : "bg-white"
          } shadow-lg text-orange hover:scale-110 transition-all duration-300 max-lg:left-2`}
        >
          <FiChevronLeft size={24} />
        </button>
        
        <button 
          onClick={scrollRight} 
          className={`absolute right-20 top-1/2 transform -translate-y-1/2 z-10 p-4 rounded-full ${
            theme === "dark" ? "bg-darkblue" : "bg-white"
          } shadow-lg text-orange hover:scale-110 transition-all duration-300 max-lg:right-2`}
        >
          <FiChevronRight size={24} />
        </button>
        
        {/* Scrollable container */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-8 pb-8 pt-4 no-scrollbar snap-x snap-mandatory"
        >
          {certificationsData.map((cert, index) => (
            <div 
              key={index}
              className="snap-center flex-shrink-0 w-[350px] h-[450px] relative"
            >
              <div 
                className={`w-full h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col ${
                  theme === "dark" 
                    ? "bg-darkblue border-lightblue hover:border-orange" 
                    : "bg-icewhite border-lightblue hover:border-orange"
                } duration-500 transition-all shadow-lg`}
              >
                {/* Certificate badge */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full border-4 border-orange flex items-center justify-center bg-white">
                  <img 
                    src={cert.icon} 
                    alt={cert.title} 
                    className="w-10 h-10 object-contain"
                  />
                </div>
                
                {/* Certificate content */}
                <div className="mt-10 text-center mb-6">
                  <h3 className="text-2xl font-bold">{cert.title}</h3>
                  <p className="text-lg mt-1">{cert.issuer}</p>
                  <div className={`w-16 h-1 bg-orange mx-auto my-4 rounded-full`}></div>
                </div>
                
                <div className="flex-grow">
                  <p className="text-md mb-6">{language === "DE" ? cert.description_DE : cert.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs py-1 px-2 rounded-full bg-orange/10 text-orange"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <p className="text-sm opacity-70">{cert.date}</p>
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-2 px-4 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300"
                  >
                    {language === "DE" ? "Anzeigen" : "View"}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
