import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData } from "../assets/lib/certificationsData";
import RadialGradient from "./RadialGradient";

const MagneticCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate distance from center (normalized to -1 to 1)
    const x = (e.clientX - centerX) / (rect.width / 2) * 15; // Max 15px movement
    const y = (e.clientY - centerY) / (rect.height / 2) * 15;
    
    setPosition({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`${className} transition-transform duration-200`}
      animate={{
        x: isHovered ? position.x : 0,
        y: isHovered ? position.y : 0,
        rotateX: isHovered ? -position.y * 0.5 : 0, // Subtle rotation
        rotateY: isHovered ? position.x * 0.5 : 0,
      }}
      transition={{ type: "spring", stiffness: 150, damping: 20 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setPosition({ x: 0, y: 0 });
      }}
    >
      {children}
    </motion.div>
  );
};

const Certifications: React.FC = () => {
  const { ref } = useSectionInView("Certifications");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <section
      className="relative certifications-section max-lg:p-16"
      id="certifications"
      ref={ref}
    >
      <RadialGradient
        scale="scale-y-[2]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />
      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
        >
          <p className="font-black mb-6">
            <span className="text-orange">&lt;</span>Certifications
            <span className="text-orange">/&gt;</span>
          </p>
          <h2>
            {language === "DE"
              ? "Meine Zertifizierungen"
              : "My Certifications"}
          </h2>
        </motion.div>
      </div>

      <div className="px-32 max-lg:px-0 min-[1921px]:px-[45rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {certificationsData.map((cert, index) => (
            <MagneticCard key={index} className="h-full perspective">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <div 
                  className={`h-full rounded-2xl p-8 border-solid border-[0.4rem] flex flex-col justify-between ${
                    theme === "dark" 
                      ? "bg-darkblue border-lightblue hover:border-orange" 
                      : "bg-icewhite border-lightblue hover:border-orange"
                  } duration-500 transition-all shadow-lg hover:shadow-2xl`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-orange/10 flex items-center justify-center">
                      <img 
                        src={cert.icon} 
                        alt={cert.title} 
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{cert.title}</h3>
                      <p className="text-sm opacity-80">{cert.issuer}</p>
                    </div>
                  </div>
                  
                  <p className="text-md mb-6">{language === "DE" ? cert.description_DE : cert.description}</p>
                  
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {(language === "DE" ? cert.skills_DE : cert.skills).map((skill, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs py-1 px-2 rounded-full bg-orange/10 text-orange"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <p className="text-sm opacity-70">{cert.date}</p>
                      <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="py-2 px-4 rounded-lg bg-orange text-white hover:bg-orange/80 transition-all duration-300"
                      >
                        {language === "DE" ? "Anzeigen" : "View"}
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </MagneticCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
