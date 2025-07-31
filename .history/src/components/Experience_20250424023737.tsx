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

      {/* Timeline Container */}
      <div className="max-w-5xl mx-auto px-4 relative">
        {/* Vertical Timeline Line with Gradient */}
        <div className="absolute left-[15px] lg:left-1/2 top-0 h-full w-[3px] bg-gradient-to-b from-[--orange] via-[--lightblue] to-[--orange]/30 lg:transform lg:-translate-x-[1.5px]"></div>

        {/* Experience Items */}
        <div className="relative z-10">
          {companies.map((company, index) => (
            <div 
              key={index} 
              className={`mb-8 flex flex-col lg:flex-row ${
                index % 2 === 0 
                  ? 'lg:flex-row-reverse lg:text-right' 
                  : 'lg:text-left'
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-[15px] lg:left-1/2 transform lg:-translate-x-1/2 z-20">
                <motion.div 
                  className={`w-8 h-8 rounded-full border-4 cursor-pointer transition-all duration-300 flex items-center justify-center
                    ${activeTab === index 
                      ? 'bg-[--orange] border-white dark:border-[--darkblue] scale-125' 
                      : 'bg-white dark:bg-[--darkblue] border-[--orange] hover:scale-110'}`}
                  onClick={() => setActiveTab(index)}
                  whileHover={{ scale: activeTab === index ? 1.25 : 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaBriefcase className={`text-xs ${activeTab === index ? 'text-white' : 'text-[--orange]'}`} />
                </motion.div>
              </div>
              
              {/* Content Container */}
              <div className={`pl-12 lg:pl-0 lg:w-[calc(50%-20px)] ${
                index % 2 === 0 
                  ? 'lg:pl-0 lg:pr-10' 
                  : 'lg:pl-10 lg:pr-0'
              }`}>
                {/* Company Card */}
                <motion.div
                  className={`rounded-lg shadow-md overflow-hidden transition-all duration-300
                    ${activeTab === index 
                      ? 'border-l-4 border-[--orange] transform scale-[1.02]' 
                      : 'border-l-4 border-[--lightblue] hover:border-[--orange]'}`}
                  onClick={() => setActiveTab(index)}
                  whileHover={{ y: -3 }}
                  layout
                >
                  {/* Card Header */}
                  <div className={`p-4 ${
                    activeTab === index 
                      ? 'bg-gradient-to-r from-[--orange]/10 to-[--lightblue]/10 dark:from-[--orange]/20 dark:to-[--lightblue]/20' 
                      : 'bg-white dark:bg-[--darkblue]/30'
                  }`}>
                    <h3 className={`text-lg font-bold ${
                      index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'
                    } text-[--black] dark:text-white`}>
                      {company}
                    </h3>
                    <p className="text-[--orange] font-medium">{companiesInfo[index].title}</p>
                    <div className={`flex items-center gap-2 mt-2 text-sm text-gray-600 dark:text-gray-300 ${
                      index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'
                    }`}>
                      <FaCalendarAlt className="text-[--orange] text-xs" />
                      <span>{companiesInfo[index].duration}</span>
                      <span className="mx-1">•</span>
                      <FaMapMarkerAlt className="text-[--orange] text-xs" />
                      <span>{companiesInfo[index].location}</span>
                    </div>
                  </div>
                  
                  {/* Expanded Content */}
                  <AnimatePresence>
                    {activeTab === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-white dark:bg-[--darkblue]/20 overflow-hidden"
                      >
                        <div className="p-4">
                          <ul className={`space-y-2 ${
                            index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'
                          }`}>
                            {companiesInfo[index].roles.map((role, roleIndex) => (
                              <motion.li 
                                key={roleIndex} 
                                className={`flex items-start gap-2 ${
                                  index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                                }`}
                                initial={{ opacity: 0, x: index % 2 === 0 ? 10 : -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: roleIndex * 0.1 }}
                              >
                                <RiArrowDropRightFill size={24} className={`text-[--orange] flex-shrink-0 mt-1 ${
                                  index % 2 === 0 ? 'lg:rotate-180' : ''
                                }`} />
                                <p className="text-sm text-[--black] dark:text-white">{role}</p>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
                
                {/* Date Indicator for Desktop */}
                <div className={`hidden lg:block absolute top-4 ${
                  index % 2 === 0 ? 'left-[calc(50%+30px)]' : 'right-[calc(50%+30px)]'
                }`}>
                  <motion.div 
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      activeTab === index 
                        ? 'bg-[--orange] text-white' 
                        : 'bg-[--lightblue]/20 dark:bg-[--darkblue]/40 text-[--black] dark:text-white'
                    }`}
                    animate={{ 
                      scale: activeTab === index ? 1.1 : 1,
                      y: activeTab === index ? -3 : 0
                    }}
                  >
                    {companiesInfo[index].duration.split(' ')[0]}
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile Navigation Dots */}
        <div className="lg:hidden flex justify-center mt-8 gap-2">
          {companies.map((_, id) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeTab === id ? 'bg-[--orange] scale-125' : 'bg-[--lightblue]'
              }`}
              aria-label={`View ${companies[id]} experience`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
