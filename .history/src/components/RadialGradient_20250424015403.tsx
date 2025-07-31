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

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const radialGradientStyle: React.CSSProperties = {
    background: `radial-gradient(circle at ${mouseXpercentage}% ${mouseYpercentage}%, #ff6a3d 0%, ${
      theme === "light" ? "#9daaf2" : "#0c1220"
    } 25%)`,
    height: '100%',
  };

  return (
    <React.Fragment>
      <div
        // rotate-180 for mirrored effect
        className={`radial-gradient-styling absolute ${position} left-0 w-full -z-[1] ${opacity} ${scale} ${overflow}`}
        style={radialGradientStyle}
      ></div>
    </React.Fragment>
  );
};

export default RadialGradient;
