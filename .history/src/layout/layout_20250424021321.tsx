import React, { ReactNode } from "react";
import NavBar from "../components/NavBar";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="z-10 min-h-screen flex flex-col">
      <NavBar />
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default Layout;
