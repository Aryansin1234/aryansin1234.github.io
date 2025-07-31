"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";

const Experience = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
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

  const toggleTab = (index: number) => {
    setActiveTab(activeTab === index ? -1 : index);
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

      {/* Accordion Container */}
      <div className="max-w-3xl mx-auto px-4">
        <div className="space-y-4">
          {companies.map((company, index) => (
            <motion.div 
              key={index}
              className="rounded-lg overflow-hidden border border-[--lightblue]/30 dark:border-[--darkblue]/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Accordion Header */}
              <motion.div
                className={`p-4 flex justify-between items-center cursor-pointer ${
                  activeTab === index 
                    ? 'bg-gradient-to-r from-[--orange]/90 to-[--lightblue]/90 text-white' 
                    : 'bg-white dark:bg-[--darkblue]/30 text-[--black] dark:text-white hover:bg-[--lightblue]/10 dark:hover:bg-[--darkblue]/50'
                }`}
                onClick={() => toggleTab(index)}
                whileHover={{ x: activeTab !== index ? 5 : 0 }}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${activeTab === index ? 'bg-white/20' : 'bg-[--orange]/10'}`}>
                    <FaBriefcase className={activeTab === index ? 'text-white' : 'text-[--orange]'} />
                  </div>
                  <div>
                    <h3 className="font-bold">{company}</h3>
                    <p className={`text-sm ${activeTab === index ? 'text-white/80' : 'text-gray-600 dark:text-gray-300'}`}>
                      {companiesInfo[index].title}
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: activeTab === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaChevronDown className={activeTab === index ? 'text-white' : 'text-[--orange]'} />
                </motion.div>
              </motion.div>
              
              {/* Accordion Content */}
              <AnimatePresence>
                {activeTab === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden bg-white/80 dark:bg-[--darkblue]/20 border-t border-[--lightblue]/30 dark:border-[--darkblue]/50"
                  >
                    <div className="p-4">
                      <div className="flex flex-wrap gap-4 mb-4 text-sm">
                        <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                          <FaCalendarAlt className="text-[--orange]" />
                          <span>{companiesInfo[index].duration}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                          <FaMapMarkerAlt className="text-[--orange]" />
                          <span>{companiesInfo[index].location}</span>
                        </div>
                      </div>
                      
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
