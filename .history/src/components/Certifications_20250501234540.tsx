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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {certificationsData.map((cert, index) => {
            // Determine neon color based on index
            const neonColor = index % 3 === 0 
              ? 'neon-orange' 
              : index % 3 === 1 
                ? 'neon-blue' 
                : 'neon-purple';
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Neon glow effect */}
                <div className={`absolute inset-0 rounded-2xl ${neonColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Card content with parallax effect */}
                <div 
                  className={`relative rounded-2xl p-6 border-solid border-[0.2rem] h-full flex flex-col ${
                    theme === "dark" 
                      ? "bg-darkblue border-lightblue group-hover:border-transparent" 
                      : "bg-icewhite border-lightblue group-hover:border-transparent"
                  } transition-all duration-500 shadow-lg overflow-hidden`}
                >
                  {/* Parallax background */}
                  <div 
                    className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${
                      index % 3 === 0 
                        ? 'bg-orange/10' 
                        : index % 3 === 1 
                          ? 'bg-lightblue/10' 
                          : 'bg-purple-500/10'
                    }`}
                    style={{
                      backgroundImage: `radial-gradient(circle at 50% 50%, transparent 20%, ${
                        index % 3 === 0 
                          ? 'var(--orange)' 
                          : index % 3 === 1 
                            ? 'var(--lightblue)' 
                            : 'rgb(168, 85, 247)'
                      } 70%)`,
                      backgroundSize: '200% 200%',
                      backgroundPosition: 'center center',
                      transform: 'scale(1.5)',
                      filter: 'blur(40px)',
                    }}
                  ></div>
                  
                  {/* Certificate icon with glow */}
                  <div className="relative z-10 flex justify-center mb-4">
                    <div 
                      className={`w-20 h-20 rounded-full flex items-center justify-center ${
                        index % 3 === 0 
                          ? 'bg-orange/10' 
                          : index % 3 === 1 
                            ? 'bg-lightblue/10' 
                            : 'bg-purple-500/10'
                      } group-hover:shadow-glow transition-all duration-500`}
                      style={{
                        '--glow-color': index % 3 === 0 
                          ? 'var(--orange)' 
                          : index % 3 === 1 
                            ? 'var(--lightblue)' 
                            : 'rgb(168, 85, 247)'
                      } as React.CSSProperties}
                    >
                      <img 
                        src={cert.icon} 
                        alt={cert.title} 
                        className="w-12 h-12 object-contain"
                      />
                    </div>
                  </div>
                  
                  {/* Certificate content */}
                  <div className="relative z-10 text-center">
                    <h3 className={`text-xl font-bold mb-2 group-hover:text-${
                      index % 3 === 0 
                        ? 'orange' 
                        : index % 3 === 1 
                          ? 'lightblue' 
                          : 'purple-500'
                    } transition-colors duration-300`}>
                      {cert.title}
                    </h3>
                    <p className="text-sm mb-1">{cert.issuer}</p>
                    <p className="text-xs opacity-70 mb-4">{cert.date}</p>
                  </div>
                  
                  <div className="relative z-10 flex-grow">
                    <p className="text-md mb-4">
                      {language === "DE" ? cert.description_DE : cert.description}
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                        <span 
                          key={idx} 
                          className={`text-xs py-1 px-2 rounded-full ${
                            index % 3 === 0 
                              ? 'bg-orange/10 text-orange' 
                              : index % 3 === 1 
                                ? 'bg-lightblue/10 text-lightblue' 
                                : 'bg-purple-500/10 text-purple-500'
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
                    className={`relative z-10 py-2 px-4 rounded-lg text-white transition-all duration-300 ${
                      index % 3 === 0 
                        ? 'bg-orange hover:bg-orange/80' 
                        : index % 3 === 1 
                          ? 'bg-lightblue hover:bg-lightblue/80' 
                          : 'bg-purple-500 hover:bg-purple-500/80'
                    }`}
                  >
                    {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
