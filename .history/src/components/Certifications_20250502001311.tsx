import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import RadialGradient from "./RadialGradient";

const Certifications: React.FC = () => {
  const { ref } = useSectionInView("Certifications");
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
    <section
      className="relative py-16 md:py-24"
      id="certifications"
      ref={ref}
    >
      <RadialGradient
        scale="scale-y-[2]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />
      <div className="title-container flex flex-col justify-center items-center mb-12 md:mb-16 px-4">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
          className="text-center"
        >
          <p className="font-black mb-6 text-2xl md:text-3xl">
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

      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.2 },
                boxShadow: theme === "dark" 
                  ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)"
                  : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              className="h-full"
            >
              <div 
                className={`h-full rounded-2xl p-6 md:p-7 border-solid border-[3px] flex flex-col justify-between ${
                  theme === "dark" 
                    ? "bg-darkblue/80 border-lightblue hover:border-orange" 
                    : "bg-white/80 border-lightblue hover:border-orange"
                } duration-300 transition-all shadow-lg hover:shadow-2xl backdrop-blur-sm`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-16 h-16 rounded-full bg-orange/10 flex items-center justify-center">
                      <img 
                        src={cert.icon} 
                        alt={cert.title} 
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold">{cert.title}</h3>
                      <p className="text-sm md:text-base opacity-80">{cert.issuer}</p>
                    </div>
                  </div>
                  
                  <p className="text-base md:text-lg mb-5 line-clamp-3">{language === "DE" ? cert.description_DE : cert.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-5">
                    {(language === "DE" ? cert.skills_DE : cert.skills).slice(0, 5).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs md:text-sm py-1 px-2 rounded-full bg-orange/10 text-orange"
                      >
                        {skill}
                      </span>
                    ))}
                    {(language === "DE" ? cert.skills_DE : cert.skills).length > 5 && (
                      <span className="text-xs md:text-sm py-1 px-2 rounded-full bg-orange/10 text-orange">
                        +{(language === "DE" ? cert.skills_DE : cert.skills).length - 5}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-3 border-t border-lightblue/20">
                  <p className="text-sm md:text-base opacity-70">{cert.date}</p>
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-2 px-4 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 text-sm md:text-base"
                  >
                    {language === "DE" ? "Anzeigen" : "View"}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
