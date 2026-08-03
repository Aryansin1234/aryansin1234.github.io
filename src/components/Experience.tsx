"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { RiArrowDropRightFill } from "react-icons/ri";
import { FiChevronDown } from "react-icons/fi";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { companies, companiesInfo } from "../assets/lib/experienceData";
import { experienceData } from "../assets/lib/data";

// Collapsible role item for mobile
function RoleItem({ role, index }: { role: string; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <li className="flex items-start gap-1">
      <RiArrowDropRightFill size={24} className="text-[--orange] flex-shrink-0 mt-1" />
      <div className="flex-1 min-w-0">
        <p
          className="text-2xl text-[--text-primary] leading-relaxed"
          style={expanded ? {} : {
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical" as const,
            overflow: "hidden",
          }}
        >
          {role}
        </p>
        <button
          onClick={() => setExpanded(v => !v)}
          className="mt-1 flex items-center gap-1 text-[--orange] text-lg font-semibold"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          <FiChevronDown
            size={16}
            style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
          />
          {expanded ? "Show less" : "Read more"}
        </button>
      </div>
    </li>
  );
}

const Experience = () => {
  const [tab, setTab] = useState<number>(0);
  const [direction, setDirection] = useState<string>("right");
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationReference = useRef<HTMLDivElement>(null);

  const { ref } = useSectionInView("Experience");
  const { language, t } = useLanguage();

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
  const roles = language === "DE"
    ? companiesInfo[tab].roles_DE
    : language === "JA"
    ? companiesInfo[tab].roles_JA
    : companiesInfo[tab].roles;

  return (
    <section
      className="relative experience-section max-lg:p-16 max-sm:px-3 max-sm:py-4"
      id="experience"
      ref={ref}
    >
      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16 max-sm:py-6 max-sm:px-4">
        <motion.div
          ref={animationReference}
          style={{ scale: scaleProgess, opacity: opacityProgess }}
        >
          <p className="font-black mb-6">
            <span className="text-[--orange]">&lt;</span>
            {t({ de: experienceData.title, en: experienceData.title_EN, ja: experienceData.title_JA })}
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2>
            {t({ de: experienceData.description, en: experienceData.description_EN, ja: experienceData.description_JA })}
          </h2>
        </motion.div>
      </div>

      <div className="flex flex-col gap-10 lg:flex-row justify-center items-start max-lg:gap-16 max-sm:gap-4 px-32 md:px-16 max-lg:px-0 min-[1921px]:px-[45rem]">
        {/* Company Tabs */}
        <div
          ref={containerRef}
          className="flex lg:flex-col overflow-x-scroll no-scrollbar w-full lg:w-[30%] glass-card rounded-2xl shadow-lg max-sm:w-[calc(100%-2rem)] max-sm:mx-auto"
        >
          {companies.map((company, id) => (
            <div
              key={id}
              onClick={() => handleTabClick(id)}
              className={`cursor-pointer font-bold px-6 py-5 max-sm:px-4 max-sm:py-3 w-full transition-all duration-300 text-xl max-sm:text-base whitespace-nowrap
              ${
                tab === id
                  ? "bg-[#FBEDDD] text-[--orange] border-l-[4px] border-[--orange] -ml-[2px]"
                  : "hover:bg-[#FBEDDD]/30 text-[--text-primary]"
              }`}
            >
              {company}
            </div>
          ))}
        </div>

        {/* Info Panel */}
        <div className="w-full lg:w-[65%] min-h-48 glass-card p-8 max-sm:p-5 rounded-2xl shadow-lg cursor-default max-sm:w-[calc(100%-2rem)] max-sm:mx-auto">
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
              <h3 className="text-3xl max-sm:text-xl font-bold text-[--text-primary]">
                {language === "JA" ? companiesInfo[tab].title : language === "DE" ? companiesInfo[tab].title_DE : companiesInfo[tab].title}{" "}
                <span className="text-[--orange]">@ {companiesInfo[tab].company}</span>
              </h3>
              <p className="text-xl max-sm:text-lg text-[--text-primary] mt-3 max-sm:mt-2">
                {language === "DE" ? companiesInfo[tab].location_DE : language === "JA" ? companiesInfo[tab].location_JA : companiesInfo[tab].location}
              </p>
              <p className="mt-2 text-lg max-sm:text-base text-[--text-secondary]">
                {language === "DE" ? companiesInfo[tab].duration_DE : language === "JA" ? companiesInfo[tab].duration_JA : companiesInfo[tab].duration}
              </p>
              <ul className="mt-8 max-sm:mt-4 space-y-6 max-sm:space-y-2 max-sm:pl-0">
                {roles.map((role, index) => (
                  isMobile
                    ? <RoleItem key={index} role={role} index={index} />
                    : (
                      <li key={index} className="flex items-start gap-3">
                        <RiArrowDropRightFill size={32} className="text-[--orange] flex-shrink-0 mt-1" />
                        <p className="text-2xl text-[--text-primary] leading-relaxed">{role}</p>
                      </li>
                    )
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