import { Link } from "react-router-dom";
import { sideBarRightMail } from "../assets/lib/data";
import React from "react";

const SideBarRight: React.FC = () => {
  return (
    <div className="fixed bottom-0 right-6 flex flex-col items-end gap-4 max-lg:hidden z-40">
      <div className="flex flex-col items-center gap-0">
        <Link
          to={sideBarRightMail.link}
          className="[writing-mode:vertical-lr] text-[1.7rem] text-[--orange] hover:text-[--lightblue] transition-all duration-200 tracking-widest mb-2"
        >
          {sideBarRightMail.text}
        </Link>
        <div className="w-[0.2rem] h-[8rem] bg-[--lightblue]" />
      </div>
    </div>
  );
};

export default SideBarRight;
