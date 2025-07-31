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
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[20px] top-0 bottom-0 w-[3px] bg-orange/30 md:left-1/2 md:-translate-x-1/2"></div>
          
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative mb-20 flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-[20px] top-[30px] w-5 h-5 rounded-full bg-orange z-10 md:left-1/2 md:-translate-x-1/2"></div>
              
              {/* Date badge */}
              <div className="ml-12 mb-4 md:mb-0 md:ml-0 md:w-[calc(50%-40px)] flex md:justify-center">
                <div className={`inline-block py-2 px-4 rounded-full ${
                  theme === "dark" 
                    ? "bg-darkblue" 
                    : "bg-white"
                } shadow-md border-2 border-orange`}>
                  <p className="text-md font-semibold">{cert.date}</p>
                </div>
              </div>
              
              {/* Content card */}
              <div 
                className={`ml-12 md:ml-0 md:w-[calc(50%-40px)] rounded-2xl p-6 border-solid border-[0.4rem] ${
                  theme === "dark" 
                    ? "bg-darkblue border-lightblue hover:border-orange" 
                    : "bg-icewhite border-lightblue hover:border-orange"
                } duration-500 transition-all shadow-lg`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center">
                    <img 
                      src={cert.icon} 
                      alt={cert.title} 
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{cert.title}</h3>
                    <p className="text-sm">{cert.issuer}</p>
                  </div>
                </div>
                
                <p className="text-md mb-4">{language === "DE" ? cert.description_DE : cert.description}</p>
                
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
                
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-block py-2 px-4 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300"
                >
                  {language === "DE" ? "Anzeigen" : "View"}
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
