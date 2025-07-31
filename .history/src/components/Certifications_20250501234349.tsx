import React, { useRef, useState } from "react";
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
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative group"
            >
              {/* Holographic glow effect */}
              <div 
                className={`absolute -inset-0.5 rounded-2xl opacity-75 blur-xl transition-all duration-500 ${
                  hoveredIndex === index ? 'opacity-100 scale-105' : 'opacity-0'
                } ${
                  index % 3 === 0 ? 'bg-gradient-to-r from-orange to-lightblue' :
                  index % 3 === 1 ? 'bg-gradient-to-r from-lightblue to-purple-500' :
                  'bg-gradient-to-r from-purple-500 to-orange'
                }`}
              ></div>
              
              {/* Card content */}
              <div 
                className={`relative rounded-2xl p-6 border-solid border-[0.2rem] h-full flex flex-col ${
                  theme === "dark" 
                    ? "bg-darkblue/90 backdrop-blur-sm border-lightblue/50" 
                    : "bg-white/90 backdrop-blur-sm border-lightblue/50"
                } transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:scale-[1.02] group-hover:border-transparent`}
                style={{
                  background: hoveredIndex === index 
                    ? theme === "dark" 
                      ? 'linear-gradient(135deg, rgba(26, 34, 56, 0.9), rgba(12, 18, 32, 0.9))' 
                      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(235, 235, 235, 0.9))'
                    : ''
                }}
              >
                {/* Holographic badge */}
                <div 
                  className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    index % 3 === 0 ? 'holographic-orange' :
                    index % 3 === 1 ? 'holographic-blue' :
                    'holographic-purple'
                  }`}
                >
                  <img 
                    src={cert.icon} 
                    alt={cert.title} 
                    className="w-12 h-12 object-contain"
                  />
                </div>
                
                <h3 className="text-xl font-bold text-center mb-2">{cert.title}</h3>
                <p className="text-center text-sm mb-1">{cert.issuer}</p>
                <p className="text-center text-xs opacity-70 mb-4">{cert.date}</p>
                
                <div className="flex-grow">
                  <p className="text-md mb-4 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {language === "DE" ? cert.description_DE : cert.description}
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className={`text-xs py-1 px-2 rounded-full ${
                          index % 3 === 0 ? 'bg-orange/10 text-orange' :
                          index % 3 === 1 ? 'bg-lightblue/10 text-lightblue' :
                          'bg-purple-500/10 text-purple-500'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`py-2 px-4 rounded-lg text-white transition-all duration-300 text-center opacity-0 group-hover:opacity-100 ${
                    index % 3 === 0 ? 'bg-orange hover:bg-orange/80' :
                    index % 3 === 1 ? 'bg-lightblue hover:bg-lightblue/80' :
                    'bg-purple-500 hover:bg-purple-500/80'
                  }`}
                >
                  {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
