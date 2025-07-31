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
        <div className="flex flex-col gap-16">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              {/* Background card (shadow effect) */}
              <div 
                className={`absolute -inset-2 rounded-2xl ${
                  theme === "dark" 
                    ? "bg-orange/10" 
                    : "bg-orange/5"
                } blur-md`}
                style={{
                  transform: `translateY(${index % 2 === 0 ? '8px' : '12px'})`,
                }}
              ></div>
              
              {/* Main card */}
              <div 
                className={`relative rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col md:flex-row gap-8 ${
                  theme === "dark" 
                    ? "bg-darkblue border-lightblue hover:border-orange" 
                    : "bg-icewhite border-lightblue hover:border-orange"
                } duration-500 transition-all shadow-lg`}
              >
                {/* Left side - Icon and title */}
                <div className="md:w-1/3 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-orange/10 flex items-center justify-center mb-4">
                    <img 
                      src={cert.icon} 
                      alt={cert.title} 
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{cert.title}</h3>
                  <p className="text-lg mb-1">{cert.issuer}</p>
                  <p className="text-sm opacity-70 mb-4">{cert.date}</p>
                  
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="py-2 px-6 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300 md:w-full"
                  >
                    {language === "DE" ? "Anzeigen" : "View"}
                  </a>
                </div>
                
                {/* Right side - Description and skills */}
                <div className="md:w-2/3">
                  <p className="text-lg mb-6">{language === "DE" ? cert.description_DE : cert.description}</p>
                  
                  <h4 className="text-lg font-semibold mb-3">
                    {language === "DE" ? "Fähigkeiten:" : "Skills:"}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-md py-1 px-3 rounded-full bg-orange/10 text-orange"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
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
