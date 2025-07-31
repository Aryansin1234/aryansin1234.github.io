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

  // Determine card size based on index
  const getCardSize = (index: number) => {
    if (index % 5 === 0) return "row-span-2"; // Make every 5th card taller
    if (index % 3 === 0) return "col-span-2"; // Make every 3rd card wider
    return "";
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

      <div className="px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-min gap-8">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${getCardSize(index)} group relative overflow-hidden rounded-2xl ${
                theme === "dark" 
                  ? "bg-darkblue" 
                  : "bg-icewhite"
              } shadow-lg hover:shadow-2xl transition-all duration-500`}
            >
              {/* Animated background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange/20 to-lightblue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Certificate badge */}
              <div className="absolute -right-10 -top-10 w-40 h-40 rotate-45 bg-orange/80 group-hover:bg-orange transition-all duration-500"></div>
              
              <div className="absolute right-3 top-3 w-12 h-12 flex items-center justify-center">
                <img 
                  src={cert.icon} 
                  alt={cert.title} 
                  className="w-8 h-8 object-contain"
                />
              </div>
              
              {/* Certificate content */}
              <div className="p-8 h-full flex flex-col">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-orange transition-colors duration-300">{cert.title}</h3>
                <p className="text-lg mb-1">{cert.issuer}</p>
                <p className="text-sm opacity-70 mb-4">{cert.date}</p>
                
                <p className="text-md mb-6 flex-grow">{language === "DE" ? cert.description_DE : cert.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs py-1 px-3 rounded-full bg-lightblue/10 text-lightblue group-hover:bg-lightblue/20 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="self-end py-2 px-4 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 opacity-0 group-hover:opacity-100"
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



-----------------------------------------------------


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
      className={`relative certifications-section max-lg:p-16`}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="h-full"
            >
              <div 
                className={`h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col justify-between ${
                  theme === "dark" 
                    ? "bg-darkblue border-lightblue hover:border-orange" 
                    : "bg-icewhite border-lightblue hover:border-orange"
                } duration-500 transition-all shadow-lg hover:shadow-2xl`}
              >
                <div>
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
                      <p className="text-sm opacity-80">{cert.issuer}</p>
                    </div>
                  </div>
                  
                  <p className="text-md mb-6">{language === "DE" ? cert.description_DE : cert.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;