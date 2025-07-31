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

      <div className="px-32 max-lg:px-0 min-[1921px]:px-[45rem] perspective-[1000px]">
        <div className="relative h-[600px] transform-style-3d">
          {certificationsData.map((cert, index) => {
            const rotationY = (index - (certificationsData.length - 1) / 2) * 40;
            const translateZ = -200;
            
            return (
              <motion.div
                key={index}
                className="absolute top-0 left-0 right-0 mx-auto w-[350px] h-[450px] transform-style-3d cursor-pointer"
                style={{
                  transform: `rotateY(${rotationY}deg) translateZ(${translateZ}px)`,
                  transformOrigin: "center center -200px",
                  zIndex: index === Math.floor(certificationsData.length / 2) ? 10 : 5,
                }}
                whileHover={{
                  scale: 1.1,
                  zIndex: 20,
                  transition: { duration: 0.3 }
                }}
              >
                <div 
                  className={`w-full h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col ${
                    theme === "dark" 
                      ? "bg-darkblue border-lightblue" 
                      : "bg-icewhite border-lightblue"
                  } shadow-xl`}
                >
                  {/* Certificate header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-orange/10 flex items-center justify-center">
                      <img 
                        src={cert.icon} 
                        alt={cert.title} 
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{cert.title}</h3>
                      <p className="text-sm">{cert.issuer}</p>
                    </div>
                  </div>
                  
                  {/* Certificate content */}
                  <div className="flex-grow">
                    <p className="text-md mb-6 line-clamp-4">{language === "DE" ? cert.description_DE : cert.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(language === "DE" ? cert.skills_DE : cert.skills).slice(0, 3).map((skill, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs py-1 px-2 rounded-full bg-orange/10 text-orange"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
