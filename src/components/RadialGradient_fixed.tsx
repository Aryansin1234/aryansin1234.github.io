import React from "react";
import { useEffect, useState } from "react";
import { useTheme } from "../context/theme-context";

interface RadialGradientProps {
  scale: string;
  opacity: string;
  position?: string;
  overflow?: string;
}

const RadialGradient: React.FC<RadialGradientProps> = ({
  scale,
  opacity,
  position,
  overflow,
}) => {
  const [mouseXpercentage, setMouseXPercentage] = useState<number>(0);
  const [mouseYpercentage, setMouseYPercentage] = useState<number>(0);
  const { theme } = useTheme();

  useEffect(() => {
    // Set default position for the gradient when no mouse movement
    setMouseXPercentage(50);
    setMouseYPercentage(50);

    const handleMouseMove = (event: MouseEvent) => {
      // Check if mouse is within the document
      if (
        event.clientX >= 0 &&
        event.clientY >= 0 &&
        event.clientX <= window.innerWidth &&
        event.clientY <= window.innerHeight
      ) {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const newMouseXPercentage = Math.round((event.pageX / windowWidth) * 100);
        const newMouseYPercentage = Math.round(
          (event.pageY / windowHeight) * 100
        );

        setMouseXPercentage(newMouseXPercentage);
        setMouseYPercentage(newMouseYPercentage);
      } else {
        // If mouse is outside the document, set to center
        setMouseXPercentage(50);
        setMouseYPercentage(50);
      }
    };

    // Handle mouse leaving the window
    const handleMouseLeave = () => {
      setMouseXPercentage(50);
      setMouseYPercentage(50);
    };

    // Handle scroll to update gradient position
    const handleScroll = () => {
      // This ensures the gradient follows as you scroll
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Calculate scroll percentage
      const scrollPercentage = (scrollY / (documentHeight - windowHeight)) * 100;
      
      // Adjust Y percentage based on scroll position
      const adjustedYPercentage = Math.min(
        Math.max(mouseYpercentage + scrollPercentage * 0.2, 0),
        100
      );
      
      setMouseYPercentage(adjustedYPercentage);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mouseYpercentage]);

  const radialGradientStyle: React.CSSProperties = {
    background: `radial-gradient(at ${mouseXpercentage}% ${mouseYpercentage}%, #ff6a3d, ${
      theme === "light" ? "#9daaf2" : "#0c1220"
    })`,
    height: '100%',
    width: '100%',
    position: 'fixed',
    top: 0,
    left: 0,
    transition: 'background 0.3s ease',
  };

  return (
    <div
      className={`radial-gradient-styling ${position} w-full h-full ${opacity} ${scale} ${overflow}`}
      style={radialGradientStyle}
    ></div>
  );
};

export default RadialGradient;