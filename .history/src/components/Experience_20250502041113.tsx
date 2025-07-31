"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/experienceData";
import { experienceData } from "../assets/lib/data";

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
      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
        >
          <p className="font-black mb-6">
            <span className="text-[--orange]">&lt;</span>
            {language === "DE" ? experienceData.title : experienceData.title_EN}
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2>
            {language === "DE"
              ? experienceData.description
              : experienceData.description_EN}
          </h2>
        </motion.div>
      </div>

      <div className="flex flex-col gap-10 lg:flex-row justify-center items-start max-lg:gap-16 px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {/* Company Tabs */}
        <div
          ref={containerRef}
          className="flex lg:flex-col overflow-x-scroll no-scrollbar w-full lg:w-[30%] border-solid border-[0.4rem] border-[--lightblue] hover:border-[--orange] duration-500 transition-all bg-[--darkblue] rounded-2xl shadow-lg"
        >
          {companies.map((company, id) => (
            <div
              key={id}
              onClick={() => handleTabClick(id)}
              className={`cursor-pointer font-bold px-6 py-5 w-full transition-all duration-300 text-xl
              ${
                tab === id
                  ? "bg-[#FBEDDD] text-[--orange] border-l-[4px] border-[--orange] -ml-[2px]"
                  : "hover:bg-[#FBEDDD]/30 text-white"
              }`}
            >
              {company}
            </div>
          ))}
        </div>

        {/* Info Panel */}
        <div className="w-full lg:w-[65%] min-h-48 bg-[--darkblue] p-8 rounded-2xl border-solid border-[0.4rem] border-[--lightblue] hover:border-[--orange] duration-500 transition-all shadow-lg cursor-default">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={tab}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={variants}
              custom={direction}
              transition={{ duration: 0.5 }}
              className="h-full"
            >
              <h3 className="text-3xl font-bold text-white">
                {language === "DE" ? companiesInfo[tab].title_DE : companiesInfo[tab].title}{" "}
                <span className="text-[--orange]">@ {companiesInfo[tab].company}</span>
              </h3>
              <p className="text-xl text-white mt-3">
                {language === "DE" ? companiesInfo[tab].location_DE : companiesInfo[tab].location}
              </p>
              <p className="mt-2 text-lg text-gray-300">
                {language === "DE" ? companiesInfo[tab].duration_DE : companiesInfo[tab].duration}
              </p>

              <ul className="mt-8 space-y-6">
                {(language === "DE" ? companiesInfo[tab].roles_DE : companiesInfo[tab].roles).map((role, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <RiArrowDropRightFill size={32} className="text-[--orange] flex-shrink-0 mt-1" />
                    <p className="text-2xl text-white leading-relaxed">{role}</p>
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