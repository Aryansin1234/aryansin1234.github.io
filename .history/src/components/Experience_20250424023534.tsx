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
        {/* Vertical Timeline Line */}
        <div className="absolute left-[20px] lg:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[--orange] via-[--lightblue] to-[--orange]/50"></div>

        {/* Experience Items */}
        <div className="relative z-10 space-y-8">
          {companies.map((company, id) => (
            <div 
              key={id} 
              className={`relative pl-12 lg:pl-0 ${id % 2 === 0 ? 'lg:pr-[calc(50%+2rem)]' : 'lg:pl-[calc(50%+2rem)]'}`}
            >
              {/* Timeline Node */}
              <div 
                className={`absolute left-0 lg:left-1/2 top-6 transform lg:-translate-x-1/2 w-10 h-10 rounded-full cursor-pointer border-4
                  ${tab === id 
                    ? 'bg-[--orange] border-[--lightblue]' 
                    : 'bg-white dark:bg-[--darkblue] border-[--orange] hover:bg-[--lightblue]/20'} 
                  transition-all duration-300 z-20 flex items-center justify-center`}
                onClick={() => handleTabClick(id)}
              >
                <FaBriefcase className={`text-sm ${tab === id ? 'text-white' : 'text-[--orange]'}`} />
              </div>
              
              {/* Company Card */}
              <motion.div
                className={`rounded-lg shadow-md transition-all duration-300 cursor-pointer overflow-hidden
                  ${tab === id 
                    ? 'border-l-4 border-[--orange]' 
                    : 'border-l-4 border-[--lightblue] hover:border-[--orange]'}`}
                onClick={() => handleTabClick(id)}
                whileHover={{ y: -3 }}
              >
                {/* Card Header */}
                <div className={`p-4 ${tab === id ? 'bg-[--darkblue]/10 dark:bg-[--darkblue]/50' : 'bg-white/80 dark:bg-[--darkblue]/30'}`}>
                  <h3 className="text-xl font-bold text-[--black] dark:text-white flex items-center">
                    {company}
                    <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                      {companiesInfo[id].duration}
                    </span>
                  </h3>
                  <p className="text-[--orange] font-medium">{companiesInfo[id].title}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm flex items-center gap-1 mt-1">
                    <FaMapMarkerAlt className="text-[--orange] text-xs" />
                    {companiesInfo[id].location}
                  </p>
                </div>
                
                {/* Expanded Content */}
                <AnimatePresence mode="wait">
                  {tab === id && (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={variants}
                      transition={{ duration: 0.3 }}
                      className="bg-white dark:bg-[--darkblue]/20 p-4"
                    >
                      <ul className="space-y-2 mt-2">
                        {companiesInfo[id].roles.map((role, index) => (
                          <motion.li 
                            key={index} 
                            className="flex items-start gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <RiArrowDropRightFill size={24} className="text-[--orange] flex-shrink-0 mt-1" />
                            <p className="text-sm text-[--black] dark:text-white">{role}</p>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          ))}
        </div>
        
        {/* Mobile Navigation Dots */}
        <div className="lg:hidden flex justify-center mt-8 gap-2">
          {companies.map((_, id) => (
            <button
              key={id}
              onClick={() => handleTabClick(id)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                tab === id ? 'bg-[--orange] scale-125' : 'bg-[--lightblue]'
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
