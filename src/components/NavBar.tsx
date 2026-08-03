import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../assets/lib/data";
import ScrollToAnchor from "./Listener";
import { useActiveSectionContext } from "../context/active-section-context";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import LanguageSwitch from "./LanguageSwitch";
import RegionSwitch from "./RegionSwitch";
import { motion } from "framer-motion";

const NavBar: React.FC = () => {
  const { theme } = useTheme();
  const { t, language } = useLanguage();

  const [isSticky, setIsSticky] = useState(false);
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const [isMobileMenuActive, setIsMobileMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = window.innerHeight * 0.08;
      setIsSticky(scrollY >= threshold);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        setIsMobileMenuActive(true);
      } else {
        setIsMobileMenuActive(false);
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const CustomNavLink: React.FC<CustomNavLinkProps> = ({
    link,
    children,
    linkEn,
  }) => {
    const [isHovered, setIsHovered] = useState(false);
    const isLinkActive = isHovered || linkEn === activeSection;

    const linkClasses = isLinkActive
      ? "transition-all duration-200 relative"
      : "opacity-20 transition-all duration-700";

    const leftArrow = isLinkActive && (
      <span className="text-[--orange] absolute -left-5 top-0 max-lg:hidden">
        &lt;
      </span>
    );

    const rightArrow = isLinkActive && (
      <span className="text-[--orange] absolute top-0 -right-12 max-lg:hidden">
        /&gt;
      </span>
    );

    return (
      <NavLink
        to={link}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative whitespace-nowrap ${linkClasses}`}
        aria-aria-current={link}
      >
        <span>
          {leftArrow}
          {children}
          {rightArrow}
        </span>
        {linkEn === activeSection && (
          <motion.div
            layoutId="nav-pill"
            className="absolute -bottom-2 left-0 right-0 h-[3px] rounded-full"
            style={{ background: "var(--accent)" }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </NavLink>
    );
  };

  return (
    <React.Fragment>
      <ScrollToAnchor />
      {!isMobileMenuActive && (
        <nav
          className={`max-lg:hidden sticky top-0 z-50 flex-row flex justify-center items-center font-semibold p-5 transition-all ease-in-out duration-300 ${
            language === "DE" ? "gap-16 text-[1.4rem]" : "gap-20 text-[1.6rem]"
          } ${
            isSticky
              ? `ml-auto mr-auto max-w-[96vw] px-6 py-5 rounded-full border border-white border-opacity-40 bg-opacity-70 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] ${
                  theme === "dark" ? "bg-darkblue" : "bg-white"
                }`
              : ""
          }`}
        >
          {navLinks.map((link, index) => (
            <CustomNavLink key={index} link={link.hash} linkEn={link.en}>
              {link.en === activeSection ? (
                <div>
                  <span className="text-[--orange] absolute -left-5 top-0">&lt;</span>
                  {t({ de: link.de, en: link.en, ja: link.ja })}
                </div>
              ) : (
                <div onClick={() => { setActiveSection(link.en); setTimeOfLastClick(Date.now()); }}>
                  {t({ de: link.de, en: link.en, ja: link.ja })}
                </div>
              )}
            </CustomNavLink>
          ))}
          <LanguageSwitch />
          <RegionSwitch />
        </nav>
      )}
      {isMobileMenuActive && (
        <>
          {/* Floating controls top-left — mobile only */}
          <div
            className="fixed z-50 flex items-center gap-2"
            style={{
              top: "calc(1.2rem + env(safe-area-inset-top, 0px))",
              left: "calc(1.2rem + env(safe-area-inset-left, 0px))",
            }}
          >
            <LanguageSwitch />
            <RegionSwitch />
          </div>

          <nav
            className={`max-lg:flex w-[100vw] flex-row justify-around fixed bottom-0 left-0 z-50 bg-darkblue px-2 py-4 text-center items-center transition-all ease-in-out duration-100 rounded-t-3xl bg-opacity-100 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] ${
              theme === "dark" ? "bg-darkblue" : "bg-white"
            }`}
            style={{ paddingBottom: "calc(1.5rem + env(safe-area-inset-bottom))" }}
          >
            {navLinks.map((link, mobileIndex) => (
              <CustomNavLink key={mobileIndex} link={link.hash} linkEn={link.en}>
                {link.en === activeSection ? (
                  <div className="text-[2rem] flex flex-col items-center text-[--orange]">
                    <link.icon />
                  </div>
                ) : (
                  <div
                    className="text-[1.8rem] flex flex-col items-center opacity-50"
                    onClick={() => {
                      setActiveSection(link.en);
                      setTimeOfLastClick(Date.now());
                      if (link.en === "Home") {
                        document.body.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                  >
                    <link.icon />
                  </div>
                )}
              </CustomNavLink>
            ))}
          </nav>
        </>
      )}
    </React.Fragment>
  );
};

interface CustomNavLinkProps {
  link: string;
  children: React.ReactNode;
  linkEn?: string;
}

export default NavBar;
