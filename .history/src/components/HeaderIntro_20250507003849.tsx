import React from "react";
import Button from "./Button";
import RadialGradient from "./RadialGradient";
import { headerIntroData } from "../assets/lib/data";
import { useSectionInView } from "../assets/lib/hooks";
import { useActiveSectionContext } from "../context/active-section-context";
import { useLanguage } from "../context/language-context";
import { BsMouse } from "react-icons/bs";

const HeaderIntro: React.FC = () => {
  const { language } = useLanguage();
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      className="hero flex flex-col justify-center gap-10 items-center h-full max-lg:h-full max-lg:gap-6"
      ref={ref}
      id="home"
    >
      <RadialGradient scale="scale-y-125" opacity="opacity-30" />

      <img
        src={headerIntroData.profilepicture}
        alt={headerIntroData.profilepicture}
        className="w-1/6 drop-shadow-2xl rounded-full shadow-2xl avatar-img max-lg:w-3/4"
      />
      <h1>
        {language === "DE"
          ? headerIntroData.title.de
          : headerIntroData.title.en}
        <span className="wave text-7xl">&#128075;&#127997;</span>
      </h1>
      {/* 
        ANIMATION OPTIONS:
        1. aurora-text - Flowing gradient with subtle pulse
        2. neon-text - Glowing neon effect
        3. typewriter-text - Typing and deleting effect
        4. shimmer-text - Shimmering highlight effect
        5. glitch-text - Cyberpunk-style glitch effect
        
        To change animation, simply replace the class name below
      */}
      <h2 
        className="typewriter-text font-bold tracking-wider text-4xl md:text-5xl transition-all duration-300 hover:scale-105"
        data-text={language === "DE" ? headerIntroData.subtitle.de : headerIntroData.subtitle.en}
      >
        {language === "DE"
          ? headerIntroData.subtitle.de
          : headerIntroData.subtitle.en}
      </h2>
      <p className="w-1/2 text-center max-lg:hidden">
        {language === "DE"
          ? headerIntroData.description.de
          : headerIntroData.description.en}
      </p>

      <div className="button-container flex items-center justify-center mr-8 gap-10 mb-12 max-lg:flex-col max-lg:items-center">
        {headerIntroData.buttons.map((button, index) => {
          // Special handling for Resume button
          if (button.name === "Resume") {
            return (
              <Button
                key={index}
                label={language === "DE" ? button.label.de : button.label.en}
                iconSVG={button.icon}
                // Remove the link prop to prevent React Router navigation
                buttoncolor={button.color}
                onClick={() => {
                  // Open resume in a new tab without affecting current page
                  const newWindow = window.open("src/assets/img/Aryan Singh Resume.pdf", "_blank");
                  newWindow?.focus(); // Focus on the new window
                  return false; // Prevent default behavior
                }}
              />
            );
          }
          
          // Regular buttons
          return (
            <Button
              key={index}
              label={language === "DE" ? button.label.de : button.label.en}
              iconSVG={button.icon}
              link={`#${button.name.toLocaleLowerCase()}`}
              buttoncolor={button.color}
              onClick={() => {
                setActiveSection(button.name);
                setTimeOfLastClick(Date.now());
              }}
            />
          );
        })}
      </div>
      <div className="scroll-down-container animate-bounce flex gap-6">
        <BsMouse className="text-[2.6rem]" />
      </div>
    </section>
  );
};

export default HeaderIntro;
