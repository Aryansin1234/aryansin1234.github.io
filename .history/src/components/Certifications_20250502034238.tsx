"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";

const Certifications = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <section
      className="relative certifications-section max-lg:p-16"
      id="certifications"
      ref={ref}
    >
      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgress,
            opacity: opacityProgress,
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {certificationsData.map((certification, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="certification-card bg-[--darkblue] p-8 rounded-2xl border-solid border-[0.4rem] border-[--lightblue] hover:border-[--orange] duration-500 transition-all shadow-lg flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-white">
                {certification.title}
              </h3>
              <div className="certification-logo w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                {/* Placeholder for logo */}
                <span className="text-[--orange] text-3xl font-bold">
                  {certification.issuer.charAt(0)}
                </span>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-xl text-[--orange] font-semibold">
                {certification.issuer}
              </p>
              <p className="text-gray-300">
                {certification.date}
              </p>
            </div>
            
            <p className="text-white text-lg mb-6 flex-grow">
              {language === "DE" 
                ? certification.description.de 
                : certification.description.en}
            </p>
            
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-4">
                {certification.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="bg-[--lightblue]/20 text-white px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              
              <a 
                href={certification.credentialURL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[--orange] hover:text-[--lightblue] transition-colors duration-300 font-semibold"
              >
                {language === "DE" ? "Anmeldeinformationen anzeigen" : "View Credential"}
                <FiExternalLink />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;