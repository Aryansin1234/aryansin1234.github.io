import React from "react";
import { useEffect, useState } from "react";
import { useTheme } from "../context/theme-context";

interface RadialGradientProps {
  scale: string;
  opacity: string;
  position?: string;
  overflow?: string;
  isGlobal?: boolean;
}

const RadialGradient: React.FC<RadialGradientProps> = ({
  scale,
  opacity,
  position,
  overflow,
  isGlobal = false,
}) => {
  const [mouseXpercentage, setMouseXPercentage] = useState<number>(50);
  const [mouseYpercentage, setMouseYPercentage] = useState<number>(50);
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Calculate mouse position as percentage of viewport
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      // Use clientX/Y for viewport-relative coordinates
      const newMouseXPercentage = Math.round((event.clientX / windowWidth) * 100);
      const newMouseYPercentage = Math.round((event.clientY / windowHeight) * 100);

      setMouseXPercentage(newMouseXPercentage);
      setMouseYPercentage(newMouseYPercentage);
    };

    // Handle mouse leaving the window
    const handleMouseLeave = () => {
      setMouseXPercentage(50);
      setMouseYPercentage(50);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const radialGradientStyle: React.CSSProperties = {
    background: `radial-gradient(at ${mouseXpercentage}% ${mouseYpercentage}%, #ff6a3d, ${
      theme === "light" ? "#9daaf2" : "#0c1220"
    })`,
    height: '100%',
  };

  // For global gradient that covers the entire page
  if (isGlobal) {
    return (
      <div
        className={`fixed inset-0 w-full h-full -z-10 pointer-events-none ${opacity} ${scale} ${overflow}`}
        style={radialGradientStyle}
      ></div>
    );
  }

  // For section-specific gradient
  return (
    <div
      className={`radial-gradient-styling absolute ${position || 'top-0'} left-0 w-full -z-[1] ${opacity} ${scale} ${overflow || ''}`}
      style={radialGradientStyle}
    ></div>
  );
};

export default RadialGradient;
