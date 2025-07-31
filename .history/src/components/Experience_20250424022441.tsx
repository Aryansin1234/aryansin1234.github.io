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
      className="relative experience-section max-lg:p-16 py-20"
      id="experience"
      ref={ref}
    >
      {/* Title Container with Angled Background */}
      <div className="bg-[--darkblue] -rotate-3 flex justify-center items-center scale-110 py-16 mb-24 max-lg:py-10">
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

      {/* Experience Content */}
      <div className="flex flex-col gap-10 lg:flex-row justify-center items-start max-lg:gap-16 px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        {/* Company Tabs - Styled as Cards */}
        <div
          ref={containerRef}
          className="flex lg:flex-col overflow-x-scroll no-scrollbar w-full lg:w-[30%] gap-4"
        >
          {companies.map((company, id) => (
            <motion.div
              key={id}
              onClick={() => handleTabClick(id)}
              whileHover={{ y: -5 }}
              className={`cursor-pointer font-bold p-5 w-full transition-all duration-300 text-xl rounded-xl shadow-lg
              ${
                tab === id
                  ? "bg-[--orange] text-white border-[3px] border-[--orange]"
                  : "bg-[--darkblue]/5 dark:bg-[--darkblue]/20 text-[--black] dark:text-white border-[3px] border-transparent hover:border-[--orange]"
              }`}
            >
              <div className="flex items-center gap-3">
                <FaBriefcase className={tab === id ? "text-white" : "text-[--orange]"} />
                <span>{company}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Panel - Styled with Card Design */}
        <div className="w-full lg:w-[60%]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={tab}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={variants}
              custom={direction}
              transition={{ duration: 0.5 }}
              className="bg-[--darkblue]/5 dark:bg-[--darkblue]/20 p-8 rounded-2xl shadow-lg border-[3px] border-[--lightblue] hover:border-[--orange] transition-all duration-500"
            >
              <h3 className="text-3xl font-bold text-[--black] dark:text-white">
                {companiesInfo[tab].title}{" "}
                <span className="text-[--orange]">@ {companiesInfo[tab].company}</span>
              </h3>
              
              <div className="flex flex-wrap gap-6 mt-4 mb-6">
                <div className="flex items-center gap-2 text-[--black] dark:text-gray-300">
                  <FaCalendarAlt className="text-[--orange]" />
                  <span className="text-lg">{companiesInfo[tab].duration}</span>
                </div>
                <div className="flex items-center gap-2 text-[--black] dark:text-gray-300">
                  <FaMapMarkerAlt className="text-[--orange]" />
                  <span className="text-lg">{companiesInfo[tab].location}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-[--darkblue]/10 dark:bg-[--darkblue]/30 rounded-xl">
                <ul className="space-y-4">
                  {companiesInfo[tab].roles.map((role, index) => (
                    <motion.li 
                      key={index} 
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <RiArrowDropRightFill size={28} className="text-[--orange] flex-shrink-0 mt-1" />
                      <p className="text-xl text-[--black] dark:text-white">{role}</p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
