"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const Experience = () => {
  const [tab, setTab] = useState<number>(0);
  const [direction, setDirection] = useState<string>("right");
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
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

  const handleTabClick = (id: number) => {
    setDirection(id > tab ? "right" : "left");
    setTab(id);
  };

  const handleResize = () => {
    setIsMobile(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section
      className="relative experience-section py-20 overflow-hidden"
      id="experience"
      ref={ref}
    >
      {/* Title Container with Angled Background */}
      <div className="bg-[--darkblue] -rotate-3 flex justify-center items-center scale-110 py-16 mb-32 max-lg:py-10 relative z-10">
        <div className="title-container flex flex-col justify-center items-center rotate-3 gap-6">
          <motion.div
            ref={animationReference}
            style={{
              scale: scaleProgess,
              opacity: opacityProgess,
            }}
          >
            <p className="font-black mb-6 text-2xl text-white">
              <span className="text-[--orange]">&lt;</span>Experience
              <span className="text-[--orange]">/&gt;</span>
            </p>
            <h2 className="text-3xl font-bold text-white">
              {language === "DE"
                ? "Meine Berufserfahrung"
                : "My Professional Experience"}
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Timeline and Experience Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Vertical Timeline Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[--orange] opacity-50 max-lg:hidden"></div>

        {/* Experience Items */}
        <div className="relative z-10">
          {companies.map((company, id) => (
            <div key={id} className={`mb-24 max-lg:mb-16 ${id % 2 === 0 ? 'lg:ml-auto lg:mr-[50%]' : 'lg:mr-auto lg:ml-[50%]'} lg:w-[45%] relative`}>
              {/* Timeline Node */}
              <div 
                className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full cursor-pointer max-lg:hidden
                  ${tab === id ? 'bg-[--orange] scale-125' : 'bg-[--lightblue] hover:scale-110'} 
                  transition-all duration-300 z-20`}
                onClick={() => handleTabClick(id)}
              ></div>
              
              {/* Company Card */}
              <motion.div
                className={`p-6 rounded-2xl shadow-lg transition-all duration-500 cursor-pointer
                  ${tab === id 
                    ? 'bg-[--darkblue] border-[3px] border-[--orange] transform scale-105' 
                    : 'bg-[--darkblue]/5 dark:bg-[--darkblue]/20 border-[3px] border-[--lightblue] hover:border-[--orange]'}`}
                onClick={() => handleTabClick(id)}
                whileHover={{ y: -5 }}
                layout
              >
                <div className="flex items-center gap-3 mb-3">
                  <FaBriefcase className={`text-2xl ${tab === id ? 'text-[--orange]' : 'text-[--lightblue]'}`} />
                  <h3 className={`text-2xl font-bold ${tab === id ? 'text-white' : 'text-[--black] dark:text-white'}`}>
                    {company}
                  </h3>
                </div>
                
                {/* Show brief info even when not selected */}
                <p className={`text-lg ${tab === id ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}>
                  {companiesInfo[id].title}
                </p>
                
                {/* Expanded Content */}
                <AnimatePresence mode="wait">
                  {tab === id && (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={variants}
                      transition={{ duration: 0.5 }}
                      className="mt-4"
                    >
                      <div className="flex flex-wrap gap-4 mt-4 mb-6 text-gray-300">
                        <div className="flex items-center gap-2">
                          <FaCalendarAlt className="text-[--orange]" />
                          <span>{companiesInfo[id].duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FaMapMarkerAlt className="text-[--orange]" />
                          <span>{companiesInfo[id].location}</span>
                        </div>
                      </div>
                      
                      <div className="mt-6 p-4 bg-[--darkblue]/30 rounded-xl">
                        <ul className="space-y-4">
                          {companiesInfo[id].roles.map((role, index) => (
                            <motion.li 
                              key={index} 
                              className="flex items-start gap-3"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <RiArrowDropRightFill size={28} className="text-[--orange] flex-shrink-0 mt-1" />
                              <p className="text-white">{role}</p>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          ))}
        </div>
        
        {/* Mobile View - Tabs at Bottom */}
        <div className="lg:hidden flex justify-center mt-8 gap-2">
          {companies.map((_, id) => (
            <button
              key={id}
              onClick={() => handleTabClick(id)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                tab === id ? 'bg-[--orange] scale-125' : 'bg-[--lightblue]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
