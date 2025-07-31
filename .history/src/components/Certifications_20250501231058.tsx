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
            <span className="text-[--orange]">&lt;</span>Certifications
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2>
            {language === "DE"
              ? "Meine Zertifizierungen"
              : "My Certifications"}
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {certificationsData.map((cert, index) => (
          <div 
            key={index}
            className="group perspective"
          >
            <div className="relative preserve-3d duration-1000 w-full h-[300px] group-hover:rotate-y-180">
              {/* Front of card */}
              <div className={`absolute backface-hidden w-full h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col justify-between items-center text-center ${
                theme === "dark" 
                  ? "bg-[--darkblue] border-[--lightblue] hover:border-[--orange]" 
                  : "bg-[--icewhite] border-[--lightblue] hover:border-[--orange]"
              } duration-500 transition-all shadow-lg`}>
                <div className="w-24 h-24 mb-4">
                  <img 
                    src={cert.icon} 
                    alt={cert.title} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{cert.title}</h3>
                  <p className="text-lg">{cert.issuer}</p>
                  <p className="text-sm mt-2">{cert.date}</p>
                </div>
                <p className="text-[--orange] mt-4">Click to view details</p>
              </div>
              
              {/* Back of card */}
              <div className={`absolute backface-hidden w-full h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col justify-between rotate-y-180 ${
                theme === "dark" 
                  ? "bg-[--darkblue] border-[--orange]" 
                  : "bg-[--icewhite] border-[--orange]"
              } duration-500 transition-all shadow-lg`}>
                <h3 className="text-xl font-bold mb-4">{cert.title}</h3>
                <div className="flex-grow">
                  <p className="text-lg mb-4">{language === "DE" ? cert.description_DE : cert.description}</p>
                  <ul className="list-disc pl-5 space-y-2">
                    {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                      <li key={idx} className="text-md">{skill}</li>
                    ))}
                  </ul>
                </div>
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-4 py-2 px-4 bg-[--orange] text-white rounded-lg hover:bg-[--orange]/80 transition-all duration-300"
                >
                  {language === "DE" ? "Zertifikat anzeigen" : "View Certificate"}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;