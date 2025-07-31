"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCode } from "react-icons/fa";

const Experience = () => {
  const [tab, setTab] = useState<number>(0);
  const [direction, setDirection] = useState<string>("right");
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const sectionRef = useRef<HTMLDivElement>(null);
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
  
  // Parallax effect for background elements
  const { scrollYProgress: sectionScrollProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const backgroundY = useTransform(sectionScrollProgress, [0, 1], ["0%", "30%"]);
  const backgroundOpacity = useTransform(sectionScrollProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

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

  // Generate a random offset for floating animation
  const getRandomOffset = () => {
    return Math.random() * 20 - 10;
  };

  // Create floating animation variants
  const floatingVariants = {
    initial: { y: 0, x: 0 },
    animate: (i: number) => ({
      y: [getRandomOffset(), getRandomOffset(), getRandomOffset()],
      x: [getRandomOffset(), getRandomOffset(), getRandomOffset()],
      transition: {
        duration: 8,
        repeat: Infinity,
        repeatType: "reverse" as const,
        delay: i * 0.2,
      },
    }),
  };

  return (
    <section
      className="relative experience-section py-20 overflow-hidden min-h-screen flex flex-col justify-center"
      id="experience"
      ref={(node) => {
        // Combine refs
        if (node) {
          ref.current = node;
          sectionRef.current = node;
        }
      }}
    >
      {/* Floating Background Elements */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{ y: backgroundY, opacity: backgroundOpacity }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-[--orange]/20 to-[--lightblue]/20 dark:from-[--orange]/10 dark:to-[--lightblue]/10"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              filter: 'blur(40px)',
            }}
            variants={floatingVariants}
            initial="initial"
            animate="animate"
            custom={i}
          />
        ))}
      </motion.div>

      {/* Title Container */}
      <div className="relative z-10 mb-20">
        <div className="title-container flex flex-col justify-center items-center gap-6">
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
            <h2 className="text-4xl font-bold text-[--black] dark:text-white">
              {language === "DE"
                ? "Meine Berufserfahrung"
                : "My Professional Experience"}
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col lg:flex-row gap-8">
        {/* Company Selection Panel */}
        <div className="lg:w-1/3 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible py-4 lg:py-0">
          {companies.map((company, id) => (
            <motion.div
              key={id}
              onClick={() => handleTabClick(id)}
              className={`cursor-pointer p-6 rounded-2xl transition-all duration-500 backdrop-blur-sm flex-shrink-0
                ${tab === id 
                  ? 'bg-gradient-to-r from-[--orange] to-[--lightblue] text-white shadow-lg shadow-[--orange]/20 dark:shadow-[--orange]/10' 
                  : 'bg-white/30 dark:bg-[--darkblue]/30 text-[--black] dark:text-white hover:bg-white/50 dark:hover:bg-[--darkblue]/50 border border-[--lightblue]/30'}`}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${tab === id ? 'bg-white/20' : 'bg-[--orange]/10'}`}>
                  <FaBriefcase className={`text-xl ${tab === id ? 'text-white' : 'text-[--orange]'}`} />
                </div>
                <div>
                  <h3 className="font-bold text-xl">{company}</h3>
                  <p className={`text-sm ${tab === id ? 'text-white/80' : 'text-gray-600 dark:text-gray-300'}`}>
                    {companiesInfo[id].title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Details Panel */}
        <div className="lg:w-2/3 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/80 dark:bg-[--darkblue]/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-[--lightblue]/30 h-full"
            >
              {/* Header */}
              <div className="mb-8 pb-6 border-b border-[--lightblue]/30">
                <h3 className="text-3xl font-bold text-[--black] dark:text-white mb-2">
                  {companiesInfo[tab].title}{" "}
                  <span className="text-[--orange]">@ {companiesInfo[tab].company}</span>
                </h3>
                
                <div className="flex flex-wrap gap-6 mt-4">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <FaCalendarAlt className="text-[--orange]" />
                    <span>{companiesInfo[tab].duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                    <FaMapMarkerAlt className="text-[--orange]" />
                    <span>{companiesInfo[tab].location}</span>
                  </div>
                </div>
              </div>
              
              {/* Responsibilities */}
              <div>
                <h4 className="flex items-center gap-2 text-xl font-bold text-[--black] dark:text-white mb-6">
                  <FaCode className="text-[--orange]" />
                  <span>{language === "DE" ? "Verantwortlichkeiten" : "Key Responsibilities"}</span>
                </h4>
                
                <div className="space-y-6">
                  {companiesInfo[tab].roles.map((role, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="bg-[--orange]/10 dark:bg-[--orange]/20 rounded-full p-2 mt-1 group-hover:bg-[--orange] transition-colors duration-300">
                        <RiArrowDropRightFill size={20} className="text-[--orange] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div className="flex-1">
                        <p className="text-lg text-[--black] dark:text-white">{role}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Mobile Navigation Dots */}
      <div className="lg:hidden flex justify-center mt-8 gap-2">
        {companies.map((_, id) => (
          <button
            key={id}
            onClick={() => handleTabClick(id)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              tab === id ? 'bg-[--orange] scale-125' : 'bg-[--lightblue]'
            }`}
            aria-label={`View ${companies[id]} experience`}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;
