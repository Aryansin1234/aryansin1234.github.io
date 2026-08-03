// @ts-nocheck
import React, { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { sideBarLeftSocials, FooterLinks } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";

import Popup from "reactjs-popup";
import { VscChromeClose } from "react-icons/vsc";
const LazyServiceStatus = lazy(() => import("../components/ServiceStatus"));

interface SocialLink {
  link: string;
  icon: string | React.FC<{ className: string }>;
  strokeColor?: string;
  altimgname: string;
  iconcolor?: string;
}

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <footer className="bg-darkblue flex justify-around items-center gap-10 p-10 max-lg:flex-col max-lg:pb-36 max-sm:flex-row max-sm:justify-between max-sm:items-center max-sm:gap-3 max-sm:p-5 max-sm:pb-28 relative z-[1] mt-auto">
      <div className="socials flex gap-10 max-sm:gap-4 max-sm:items-center">
        {sideBarLeftSocials.map((social: SocialLink, index: number) => (
          <Link
            to={social.link}
            className="block max-sm:[&_img]:w-6 max-sm:[&_svg]:w-6 max-sm:[&_svg]:h-6"
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            aria-current={social.altimgname + " button"}
          >
            {typeof social.icon === "function" ? (
              <social.icon className="stroke-orange" />
            ) : (
              <img src={social.icon} alt={social.altimgname} style={{ stroke: social.iconcolor || "" }} />
            )}
          </Link>
        ))}
      </div>
      <div className="max-sm:flex max-sm:items-center max-sm:justify-end">
        <Suspense fallback={null}>
          <LazyServiceStatus />
        </Suspense>
      </div>
    </footer>
  );
};

export default Footer;
