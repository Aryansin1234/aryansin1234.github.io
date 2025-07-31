import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import RadialGradient from "./RadialGradient";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const Certifications: React.FC = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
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
        <div className="flex flex-col gap-6">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`rounded-2xl border-solid border-[0.4rem] overflow-hidden ${
                theme === "dark" 
                  ? "bg-darkblue border-lightblue hover:border-orange" 
                  : "bg-icewhite border-lightblue hover:border-orange"
              } duration-500 transition-all shadow-lg`}
            >
              {/* Header - always visible */}
              <div 
                className="p-6 flex items-center justify-between cursor-pointer"
                onClick={() => toggleExpand(index)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center">
                    <img 
                      src={cert.icon} 
                      alt={cert.title} 
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{cert.title}</h3>
                    <div className="flex items-center gap-3">
                      <p className="text-sm">{cert.issuer}</p>
                      <span className="text-xs py-1 px-2 rounded-full bg-orange/10 text-orange">
                        {cert.date}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-orange">
                  {expandedIndex === index ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
                </div>
              </div>
              
              {/* Expandable content */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 border-t border-lightblue/30">
                      <p className="text-md mb-6">{language === "DE" ? cert.description_DE : cert.description}</p>
                      
                      <h4 className="text-lg font-semibold mb-3">
                        {language === "DE" ? "Fähigkeiten:" : "Skills:"}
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
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
