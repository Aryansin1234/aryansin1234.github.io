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
        <div className="flex flex-wrap justify-center gap-8">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="w-[300px] h-[340px] relative group"
            >
              {/* Hexagon shape */}
              <div className="absolute inset-0 hexagon-shape">
                <div className={`w-full h-full ${
                  theme === "dark" 
                    ? "bg-darkblue border-lightblue group-hover:border-orange" 
                    : "bg-icewhite border-lightblue group-hover:border-orange"
                } border-[0.4rem] transition-all duration-500 shadow-lg`}></div>
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-10">
                <div className="w-20 h-20 rounded-full bg-orange/10 flex items-center justify-center mb-4">
                  <img 
                    src={cert.icon} 
                    alt={cert.title} 
                    className="w-12 h-12 object-contain"
                  />
                </div>
                
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-sm mb-1">{cert.issuer}</p>
                <p className="text-xs opacity-70 mb-4">{cert.date}</p>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {(language === "DE" ? cert.skills_DE : cert.skills).slice(0, 3).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs py-1 px-2 rounded-full bg-orange/10 text-orange"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-2 px-4 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 inline-block"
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
