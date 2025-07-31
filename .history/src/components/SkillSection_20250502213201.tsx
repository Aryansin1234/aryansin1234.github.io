import React from "react";

interface Skill {
  title: string;
  hash: string;
  icon?: any;
  color?: any;
}

interface SkillCategory {
  readonly skillsTitle: string;
  readonly skills: readonly Skill[];
}

interface SkillSectionProps {
  skillsData: readonly SkillCategory[];
  theme: "dark" | "light";
}

const SkillSection: React.FC<SkillSectionProps> = ({ skillsData, theme }) => {
  const getSkillIconSrc = (theme: string, skill: Skill) => {
    if (
      theme === "dark" &&
      (skill.title.includes("AWS") || skill.title.includes("Ansible") || skill.title.includes("GitHub"))
    ) {
      return skill.icon[1];
    } else if (skill.title !== "AWS" && skill.title !== "Ansible" && skill.title !== "GitHub") {
      return skill.icon;
    } else {
      return skill.icon[0];
    }
  };

  const getSkillColor = (theme: string, skill: Skill) => {
    if (
      theme === "dark" &&
      (skill.title.includes("AWS") || skill.title.includes("Ansible") || skill.title.includes("GitHub"))
    ) {
      return skill.color[1];
    } else if (skill.title !== "AWS" && skill.title !== "Ansible" && skill.title !== "GitHub") {
      return skill.color;
    } else {
      return skill.color[0];
    }
  };

  return (
    <article
      className={`h-auto rounded-2xl p-16 pt-32 grid grid-cols-3 gap-10 relative z-10 max-xl:p-12 max-xl:pt-28 max-xl:gap-8 max-lg:w-full max-lg:grid-cols-3 max-lg:p-10 max-lg:pt-28 max-md:grid-cols-2 max-md:p-8 max-md:pt-28 max-md:gap-6 max-sm:grid-cols-2 max-sm:p-6 max-sm:pt-24 max-sm:gap-4 max-xs:grid-cols-1 ${
        theme === "dark"
          ? "bg-[--blackblue] dark-mode-shadow"
          : "bg-[--icewhite] dark-shadow"
      }`}
    >
      <div
        className={`absolute top-10 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-t-xl max-xl:top-8 max-sm:top-6`}
      >
        <p className="font-black text-4xl max-xl:text-3xl max-sm:text-2xl">
          <span className="text-[--orange]">&lt;</span>
          {skillsData[0].skillsTitle}
          <span className="text-[--orange]">/&gt;</span>
        </p>
      </div>
      {skillsData[0].skills.map((skill, index) => (
        <div
          key={index}
          className={`skill-item cursor-pointer flex flex-col gap-6 rounded-2xl p-8 border-solid border-[0.25rem] text-center max-lg:items-center max-xl:p-6 max-xl:gap-4 max-sm:p-4 max-sm:gap-3 ${
            theme === "dark" ? "bg-[--darkblue]" : "bg-[--icewhite]"
          }`}
          data-tooltip-id="my-tooltip"
          data-tooltip-content={skill.title}
          style={{
            borderColor: getSkillColor(theme, skill),
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.animation = "pulse 2s infinite";
            e.currentTarget.style.transform = "scale(1)";
            document.documentElement.style.setProperty(
              "--box-shadow-color",
              `${getSkillColor(theme, skill)}b3`
            );
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.animation = "";
            e.currentTarget.style.transform = "";
            document.documentElement.style.setProperty(
              "--box-shadow-color",
              "inherit"
            );
          }}
        >
          <img
            src={getSkillIconSrc(theme, skill)}
            alt={`${skill.icon}-icon`}
            className="h-[10rem] max-xl:h-[8rem] max-lg:h-[7rem] max-md:h-[6rem] max-sm:h-[5rem]"
          />
          <h3 className="max-lg:text-[1.8rem] min-[1024px]:hidden max-md:text-[1.6rem] max-sm:text-[1.4rem]">
            {skill.title}
          </h3>
        </div>
      ))}
    </article>
  );
};

export default SkillSection;
