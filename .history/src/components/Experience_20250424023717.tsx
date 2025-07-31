"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaPlus, FaMinus } from "react-icons/fa";

const Experience = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(0);
  const animationReference = useRef<HTMLDivElement>(null);

  const { ref } = useSectionInView("Experience");
  const { theme } = useTheme();
  const { language } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section
      className="relative experience-section py-16"
      id="experience"
      ref={ref}
    >
      {/* Title Container - Consistent with other sections */}
      <div className="title-container flex flex-col justify-center items-center p-8 w-full gap-6 mb-12">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
        >
          <p className="font-black mb-6 text-[--black] dark:text-white">
            <span className="text-[--orange]">&lt;</span>Experience
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="text-[--black] dark:text-white">
            {language === "DE"
              ? "Meine Berufserfahrung"
              : "My Professional Experience"}
          </h2>
        </motion.div>
      </div>

      {/* Card Grid */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company, index) => (
            <motion.div
              key={index}
              className={`rounded-lg overflow-hidden shadow-md transition-all duration-300
                ${expandedCard === index 
                  ? 'md:col-span-2 lg:col-span-3 bg-white dark:bg-[--darkblue]/30 border-2 border-[--orange]' 
                  : 'bg-white/80 dark:bg-[--darkblue]/20 border border-[--lightblue]/30 hover:border-[--orange]'}`}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Card Header */}
              <div 
                className={`p-4 flex justify-between items-center cursor-pointer
                  ${expandedCard === index 
                    ? 'bg-gradient-to-r from-[--orange]/80 to-[--lightblue]/80 text-white' 
                    : 'bg-white dark:bg-[--darkblue]/40'}`}
                onClick={() => toggleCard(index)}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${expandedCard === index ? 'bg-white/20' : 'bg-[--orange]/10'}`}>
                    <FaBriefcase className={expandedCard === index ? 'text-white' : 'text-[--orange]'} />
                  </div>
                  <div>
                    <h3 className={`font-bold ${expandedCard === index ? 'text-white' : 'text-[--black] dark:text-white'}`}>
                      {company}
                    </h3>
                    <p className={expandedCard === index ? 'text-white/80' : 'text-[--orange]'}>
                      {companiesInfo[index].title}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {expandedCard !== index && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <FaCalendarAlt />
                      <span>{companiesInfo[index].duration.split(' ')[0]}</span>
                    </div>
                  )}
                  {expandedCard === index ? <FaMinus /> : <FaPlus className="text-[--orange]" />}
                </div>
              </div>
              
              {/* Card Content */}
              <AnimatePresence>
                {expandedCard === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5">
                      <div className="flex flex-wrap gap-6 mb-4">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <FaCalendarAlt className="text-[--orange]" />
                          <span>{companiesInfo[index].duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                          <FaMapMarkerAlt className="text-[--orange]" />
                          <span>{companiesInfo[index].location}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <h4 className="font-medium text-[--black] dark:text-white mb-3">
                          {language === "DE" ? "Verantwortlichkeiten:" : "Responsibilities:"}
                        </h4>
                        <ul className="space-y-3">
                          {companiesInfo[index].roles.map((role, roleIndex) => (
                            <motion.li 
                              key={roleIndex} 
                              className="flex items-start gap-2"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: roleIndex * 0.1 }}
                            >
                              <RiArrowDropRightFill size={24} className="text-[--orange] flex-shrink-0 mt-1" />
                              <p className="text-[--black] dark:text-white text-sm">{role}</p>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
