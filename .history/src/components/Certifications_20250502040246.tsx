"use client";
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiAward, FiCalendar, FiInfo } from "react-icons/fi";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import { getCertificationIcon, CertificationIcons } from "../assets/icons/certificationIcons";

const Certifications = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const toggleExpand = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section
      className="relative certifications-section max-lg:p-16 overflow-hidden"
      id="certifications"
      ref={ref}
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[--orange] blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-[--lightblue] blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[--orange] blur-3xl opacity-20"></div>
      </div>

      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgress,
            opacity: opacityProgress,
          }}
        >
          <p className="font-black mb-6 text-3xl">
            <span className="text-[--orange]">&lt;</span>Certifications
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="text-6xl font-bold">
            {language === "DE"
              ? "Meine Zertifizierungen"
              : "My Certifications"}
          </h2>
          <p className="text-2xl mt-6 text-gray-400 max-w-3xl">
            {language === "DE"
              ? "Professionelle Zertifizierungen, die meine technischen Fähigkeiten und Expertise bestätigen."
              : "Professional certifications validating my technical skills and expertise."}
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {certificationsData.map((certification, index) => {
          const IconComponent = certification.iconType ? CertificationIcons[certification.iconType] : getCertificationIcon(certification.issuer);
          const isExpanded = expandedCard === index;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -5,
                boxShadow: `0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1), 0 0 15px ${certification.color}40`
              }}
              onClick={() => toggleExpand(index)}
              className={`certification-card bg-[--darkblue] p-10 rounded-2xl border-solid border-[0.4rem] ${isExpanded ? '' : 'hover:border-[--orange]'} duration-500 transition-all shadow-lg flex flex-col h-full cursor-pointer relative overflow-hidden ${isExpanded ? 'z-10 scale-[1.02]' : ''}`}
              style={{
                borderColor: isExpanded ? certification.color : '',
              }}
            >
              {/* Gradient background overlay */}
              <div 
                className="absolute top-0 left-0 w-full h-full opacity-10 -z-10 transition-opacity duration-500"
                style={{ 
                  background: certification.bgGradient,
                  opacity: isExpanded ? 0.2 : 0.05
                }}
              ></div>
              
              {/* Top section with title and logo */}
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-3xl font-bold text-white max-w-[70%]">
                  {certification.title}
                </h3>
                <div 
                  className="certification-logo w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500"
                  style={{ 
                    background: `radial-gradient(circle at center, ${certification.color}40 0%, transparent 70%)`,
                    boxShadow: isExpanded ? `0 0 20px ${certification.color}80` : 'none'
                  }}
                >
                  <IconComponent 
                    className={`text-5xl transition-all duration-500 ${isExpanded ? 'scale-125' : ''}`} 
                    style={{ 
                      color: certification.color,
                      filter: isExpanded ? `drop-shadow(0 0 8px ${certification.color})` : 'none'
                    }} 
                  />
                </div>
              </div>
              
              {/* Issuer and date */}
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-3">
                  <FiAward className="text-[--orange] text-xl" />
                  <p className="text-2xl text-[--orange] font-semibold">
                    {certification.issuer}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <FiCalendar className="text-gray-300 text-xl" />
                  <p className="text-xl text-gray-300">
                    {certification.date}
                  </p>
                </div>
              </div>
              
              {/* Description - conditionally rendered based on expanded state */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-start gap-3 mb-6">
                      <FiInfo className="text-white mt-1.5 flex-shrink-0 text-xl" />
                      <p className="text-white text-xl leading-relaxed">
                        {language === "DE" 
                          ? certification.description.de 
                          : certification.description.en}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Skills and credential link */}
              <div className={`mt-${isExpanded ? '4' : 'auto'}`}>
                <div className="flex flex-wrap gap-3 mb-5">
                  {certification.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-4 py-2 rounded-full text-base font-medium transition-all duration-300"
                      style={{ 
                        backgroundColor: isExpanded ? `${certification.color}30` : 'rgba(var(--lightblue-rgb), 0.2)',
                        color: isExpanded ? certification.color : 'white',
                        border: isExpanded ? `1px solid ${certification.color}` : 'none'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={certification.credentialURL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 text-xl hover:text-[--lightblue] transition-colors duration-300 font-semibold group"
                  style={{ color: isExpanded ? certification.color : 'var(--orange)' }}
                >
                  {language === "DE" ? "Anmeldeinformationen anzeigen" : "View Credential"}
                  <FiExternalLink className="group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
              
              {/* Expand/collapse indicator */}
              <div 
                className="absolute bottom-4 right-4 text-white/70 text-base font-medium"
              >
                {isExpanded ? "Click to collapse" : "Click to expand"}
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Bottom decoration */}
      <div className="flex justify-center mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 text-[--orange] font-semibold"
        >
          <span className="w-24 h-[2px] bg-[--orange]"></span>
          <span className="text-xl">{language === "DE" ? "Kontinuierliches Lernen" : "Continuous Learning"}</span>
          <span className="w-24 h-[2px] bg-[--orange]"></span>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;