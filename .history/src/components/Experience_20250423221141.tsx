"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/data";
import RadialGradient from "./RadialGradient";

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
    scrollContainer(id);
  };

  const scrollContainer = (id: number) => {
    if (containerRef.current) {
      const container = containerRef.current;
      const selectedTab = container.children[id] as HTMLElement;
      const containerWidth = container.clientWidth;
      const selectedTabOffsetLeft = selectedTab.offsetLeft;
      const selectedTabWidth = selectedTab.clientWidth;

      container.scroll({
        left: selectedTabOffsetLeft - containerWidth / 2 + selectedTabWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const handleResize = () => {
    setIsMobile(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mobileVariants = {
    hidden: (dir: string) => ({ opacity: 0, x: dir === "right" ? 100 : -100 }),
    visible: { opacity: 1, x: 0 },
    exit: (dir: string) => ({ opacity: 0, x: dir === "right" ? -100 : 100 }),
  };

  const desktopVariants = {
    hidden: (dir: string) => ({ opacity: 0, y: dir === "right" ? 100 : -100 }),
    visible: { opacity: 1, y: 0 },
    exit: (dir: string) => ({ opacity: 0, y: dir === "right" ? -100 : 100 }),
  };

  const variants = isMobile ? mobileVariants : desktopVariants;

  return (
    <section
      className="relative experience-section max-lg:p-16"
      id="experience"
      ref={ref}
    >
      {/* Add RadialGradient component */}
      <RadialGradient
        scale="scale-y-[2.5]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />

      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
        >
          <p className="font-black text-2xl mb-6">
            <span className="text-[--orange]">&lt;</span>Experience
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="text-4xl font-bold dark:text-white">
            {language === "DE"
              ? "Meine Berufserfahrung"
              : "My Professional Experience"}
          </h2>
        </motion.div>
      </div>

      <div className="flex flex-col gap-10 lg:flex-row justify-center items-start max-lg:gap-16">
        {/* Company Tabs */}
        <div
          ref={containerRef}
          className="flex lg:flex-col overflow-x-scroll no-scrollbar w-full lg:w-[30%] border-l-2 border-[--orange] bg-opacity-20 rounded-lg dark:bg-opacity-10"
        >
          {companies.map((company, id) => (
            <div
              key={id}
              onClick={() => handleTabClick(id)}
              className={`cursor-pointer font-bold px-5 py-4 w-full transition-all text-lg
              ${
                tab === id
                  ? theme === "light" 
                    ? "bg-[#FBEDDD] text-[--orange] border-l-[3px] border-[--orange]" 
                    : "bg-[#2a2a2a] text-[--orange] border-l-[3px] border-[--orange]"
                  : theme === "light"
                    ? "hover:bg-[#FBEDDD]/70 text-black" 
                    : "hover:bg-[#2a2a2a]/70 text-white"
              }`}
            >
              {company}
            </div>
          ))}
        </div>

        {/* Info Panel */}
        <div className="w-full lg:w-[60%] min-h-48">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={tab}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={variants}
              custom={direction}
              transition={{ duration: 0.5 }}
              className="dark:text-white"
            >
              <h3 className="text-2xl font-bold">
                {companiesInfo[tab].title}{" "}
                <span className="text-[--orange]">@ {companiesInfo[tab].company}</span>
              </h3>
              <p className="text-lg text-gray-500 dark:text-gray-300 mt-2">
                {companiesInfo[tab].location}
              </p>
              <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
                {companiesInfo[tab].duration}
              </p>

              <ul className="mt-4 space-y-3">
                {companiesInfo[tab].roles.map((role, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <RiArrowDropRightFill size={28} className="text-[--orange] mt-1" />
                    <p className="text-lg">{role}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;