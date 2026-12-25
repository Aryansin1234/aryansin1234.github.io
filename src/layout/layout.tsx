import React, { ReactNode } from "react";
import NavBar from "../components/NavBar";
import CustomCursor from "../components/CustomCursor";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="site-shell">
      <CustomCursor />
      <div className="grain" aria-hidden="true" />
      <NavBar />
      {children}
    </div>
  );
};

export default Layout;
