"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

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

      {/* Tabbed Interface */}
      <div className="max-w-4xl mx-auto px-4">
        {/* Tab Navigation */}
        <div className="flex overflow-x-auto no-scrollbar mb-6 border-b border-[--lightblue]/30 dark:border-[--darkblue]/50">
          {companies.map((company, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-3 font-medium whitespace-nowrap transition-all duration-300 relative
                ${activeTab === index 
                  ? 'text-[--orange]' 
                  : 'text-[--black] dark:text-white hover:text-[--orange]'}`}
            >
              {company}
              {activeTab === index && (
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[--orange]"
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="relative bg-white/50 dark:bg-[--darkblue]/20 rounded-lg p-6 shadow-sm min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="md:w-1/3">
                  <h3 className="text-xl font-bold text-[--black] dark:text-white">
                    {companiesInfo[activeTab].title}
                  </h3>
                  <p className="text-[--orange] font-medium">
                    @ {companiesInfo[activeTab].company}
                  </p>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm">
                      <FaCalendarAlt className="text-[--orange]" />
                      <span>{companiesInfo[activeTab].duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm">
                      <FaMapMarkerAlt className="text-[--orange]" />
                      <span>{companiesInfo[activeTab].location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="md:w-2/3">
                  <ul className="space-y-3">
                    {companiesInfo[activeTab].roles.map((role, index) => (
                      <motion.li 
                        key={index} 
                        className="flex items-start gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="bg-[--orange]/10 dark:bg-[--orange]/20 rounded-full p-1 mt-1">
                          <RiArrowDropRightFill size={18} className="text-[--orange]" />
                        </div>
                        <p className="text-[--black] dark:text-white">{role}</p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
