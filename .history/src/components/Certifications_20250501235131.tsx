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

      <div className="px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`rounded-2xl overflow-hidden ${
                theme === "dark" 
                  ? "bg-darkblue" 
                  : "bg-icewhite"
              } shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              {/* Certificate header with icon */}
              <div className={`p-6 flex items-center gap-4 border-b-4 ${
                index % 3 === 0 ? "border-orange" : 
                index % 3 === 1 ? "border-lightblue" : "border-green-500"
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  index % 3 === 0 ? "bg-orange/10" : 
                  index % 3 === 1 ? "bg-lightblue/10" : "bg-green-500/10"
                }`}>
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
              
              {/* Certificate body */}
              <div className="p-6">
                <p className="text-md mb-4">{language === "DE" ? cert.description_DE : cert.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {(language === "DE" ? cert.skills_DE : cert.skills).slice(0, 3).map((skill, idx) => (
                    <span 
                      key={idx} 
                      className={`text-xs py-1 px-2 rounded-full ${
                        index % 3 === 0 ? "bg-orange/10 text-orange" : 
                        index % 3 === 1 ? "bg-lightblue/10 text-lightblue" : "bg-green-500/10 text-green-500"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                  {(language === "DE" ? cert.skills_DE : cert.skills).length > 3 && (
                    <span className="text-xs py-1 px-2 rounded-full bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                      +{(language === "DE" ? cert.skills_DE : cert.skills).length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <p className="text-sm opacity-70">{cert.date}</p>
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`py-2 px-4 rounded-lg text-white transition-all duration-300 ${
                      index % 3 === 0 ? "bg-orange hover:bg-orange/80" : 
                      index % 3 === 1 ? "bg-lightblue hover:bg-lightblue/80" : "bg-green-500 hover:bg-green-500/80"
                    }`}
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

