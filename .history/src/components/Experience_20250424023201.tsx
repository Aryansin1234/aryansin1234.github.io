"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";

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

  const handleTabChange = (newTab: number) => {
    setDirection(newTab > tab ? "right" : "left");
    setTab(newTab);
  };

  const nextTab = () => {
    const newTab = (tab + 1) % companies.length;
    handleTabChange(newTab);
  };

  const prevTab = () => {
    const newTab = (tab - 1 + companies.length) % companies.length;
    handleTabChange(newTab);
  };

  const handleResize = () => {
    setIsMobile(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardVariants = {
    enter: (direction: string) => ({
      x: direction === "right" ? 300 : -300,
      opacity: 0,
      rotateY: direction === "right" ? 15 : -15,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
    exit: (direction: string) => ({
      x: direction === "right" ? -300 : 300,
      opacity: 0,
      rotateY: direction === "right" ? -15 : 15,
      scale: 0.9,
      transition: {
        duration: 0.5,
      },
    }),
  };

  return (
    <section
      className="relative experience-section py-20 overflow-hidden"
      id="experience"
      ref={ref}
    >
      {/* Floating Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[--lightblue]/10 to-transparent dark:from-[--darkblue]/20 rounded-3xl transform rotate-12 scale-150 -z-10"></div>
      
      {/* Title Container */}
      <div className="title-container flex flex-col justify-center items-center p-16 gap-6 mb-16 max-lg:p-8">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
          className="text-center"
        >
          <p className="font-black mb-6 text-2xl text-[--black] dark:text-white">
            <span className="text-[--orange]">&lt;</span>Experience
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="text-4xl font-bold text-[--black] dark:text-white mb-4">
            {language === "DE"
              ? "Meine Berufserfahrung"
              : "My Professional Experience"}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {language === "DE"
              ? "Entdecken Sie meine berufliche Reise und die Fähigkeiten, die ich auf dem Weg erworben habe."
              : "Explore my professional journey and the skills I've acquired along the way."}
          </p>
        </motion.div>
      </div>

      {/* Company Indicator */}
      <div className="flex justify-center items-center gap-4 mb-12">
        {companies.map((_, id) => (
          <button
            key={id}
            onClick={() => handleTabChange(id)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              tab === id ? 'bg-[--orange] scale-125' : 'bg-[--lightblue] hover:bg-[--orange]/70'
            }`}
            aria-label={`View ${companies[id]} experience`}
          />
        ))}
      </div>

      {/* Experience Card Carousel */}
      <div className="max-w-5xl mx-auto px-4 relative perspective-1000">
        {/* Navigation Buttons */}
        <button 
          onClick={prevTab}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[--darkblue]/10 dark:bg-[--darkblue]/30 hover:bg-[--orange] text-[--black] dark:text-white hover:text-white p-3 rounded-full transition-all duration-300 max-lg:-left-4"
          aria-label="Previous experience"
        >
          <FaChevronLeft />
        </button>
        
        <button 
          onClick={nextTab}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[--darkblue]/10 dark:bg-[--darkblue]/30 hover:bg-[--orange] text-[--black] dark:text-white hover:text-white p-3 rounded-full transition-all duration-300 max-lg:-right-4"
          aria-label="Next experience"
        >
          <FaChevronRight />
        </button>
        
        {/* Card Container */}
        <div className="relative h-[600px] max-lg:h-[700px] preserve-3d">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={tab}
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 bg-gradient-to-br from-white to-gray-100 dark:from-[--darkblue] dark:to-[#0c1220] rounded-2xl shadow-xl overflow-hidden border-[3px] border-[--lightblue] hover:border-[--orange] transition-colors duration-500"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-[--lightblue]/80 to-[--orange]/80 p-8 text-white">
                <div className="flex justify-between items-start max-lg:flex-col max-lg:gap-4">
                  <div>
                    <h3 className="text-3xl font-bold">
                      {companiesInfo[tab].title}
                    </h3>
                    <p className="text-2xl mt-2">
                      @ {companiesInfo[tab].company}
                    </p>
                  </div>
                  <div className="flex gap-4 text-white/90 max-lg:flex-col max-lg:gap-2">
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt />
                      <span>{companiesInfo[tab].duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt />
                      <span>{companiesInfo[tab].location}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-8 h-[calc(100%-12rem)] overflow-auto">
                <h4 className="text-xl font-bold mb-6 text-[--black] dark:text-white">
                  {language === "DE" ? "Verantwortlichkeiten:" : "Responsibilities:"}
                </h4>
                <ul className="space-y-6">
                  {companiesInfo[tab].roles.map((role, index) => (
                    <motion.li 
                      key={index} 
                      className="flex items-start gap-3 bg-[--darkblue]/5 dark:bg-[--darkblue]/30 p-4 rounded-xl"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <RiArrowDropRightFill size={28} className="text-[--orange] flex-shrink-0 mt-1" />
                      <p className="text-lg text-[--black] dark:text-white">{role}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              {/* Card Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white/80 to-transparent dark:from-[#0c1220]/80">
                <div className="flex justify-center gap-2">
                  {companies.map((_, id) => (
                    <div
                      key={id}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        tab === id ? 'bg-[--orange]' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    />
                  ))}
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
