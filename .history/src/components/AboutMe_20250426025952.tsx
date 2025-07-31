import React, { useRef, useState, useEffect } from "react";
import { aboutMeData } from "../assets/lib/data";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useSectionInView } from "../assets/lib/hooks";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";

// Define particle type for the 3D effect
interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  opacity: number;
  speed: number;
}

const AboutMe: React.FC = () => {
  const { ref } = useSectionInView("About me");
  const { language } = useLanguage();
  const { theme } = useTheme();
  const animationReference = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalCommand, setTerminalCommand] = useState("");
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [typingComplete, setTypingComplete] = useState(false);
  const [showCards, setShowCards] = useState(false);
  
  // Get paragraphs based on language
  const paragraphs = language === "DE" ? aboutMeData.paragraphs_DE : aboutMeData.paragraphs_EN;

  // Scroll animation
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  
  // Generate 3D particles
  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 100; i++) {
      newParticles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        z: Math.random() * 10 - 5,
        size: Math.random() * 5 + 1,
        color: Math.random() > 0.5 ? 'var(--lightblue)' : 'var(--orange)',
        opacity: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.2 + 0.1
      });
    }
    setParticles(newParticles);
    
    // Start the terminal sequence after a delay
    const timer = setTimeout(() => {
      setShowTerminal(true);
      typeCommand("cat about_me.json");
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Track mouse movement for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2
        });
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Animate particles
  useEffect(() => {
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed) % 100,
          x: particle.x + (mousePosition.x * particle.z * 0.05),
          opacity: particle.opacity + (Math.random() * 0.01 - 0.005)
        }))
      );
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    
    let animationFrameId = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePosition]);
  
  // Terminal typing effect
  const typeCommand = (command: string) => {
    let i = 0;
    setTerminalCommand("");
    
    const typingInterval = setInterval(() => {
      if (i < command.length) {
        setTerminalCommand(prev => prev + command.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setTypingComplete(true);
          setTimeout(() => {
            setShowCards(true);
          }, 1000);
        }, 500);
      }
    }, 100);
  };
  
  // Generate JSON output for terminal
  useEffect(() => {
    if (typingComplete) {
      const output = [
        '{',
        '  "name": "Aryan",',
        '  "role": "Developer",',
        '  "passions": ['
      ];
      
      paragraphs.forEach((paragraph, index) => {
        output.push(`    {`);
        output.push(`      "title": "${paragraph.title}",`);
        output.push(`      "description": "${paragraph.description.substring(0, 50)}..."${index === paragraphs.length - 1 ? '' : ','}`);
        output.push(`    }${index === paragraphs.length - 1 ? '' : ','}`);
      });
      
      output.push('  ]');
      output.push('}');
      
      setTerminalOutput(output);
    }
  }, [typingComplete, paragraphs]);

  // Card flip animation variants
  const cardVariants = {
    hidden: { opacity: 0, rotateY: -90 },
    visible: (i: number) => ({
      opacity: 1,
      rotateY: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.17, 0.67, 0.83, 0.67],
      }
    }),
    hover: {
      scale: 1.05,
      rotateY: 10,
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      transition: {
        duration: 0.3,
      }
    },
    tap: {
      scale: 0.95,
      rotateY: -5,
      boxShadow: "0 15px 30px -10px rgba(0, 0, 0, 0.5)",
      transition: {
        duration: 0.3,
      }
    }
  };

  return (
    <section 
      className="about-me relative mt-16 py-24 overflow-hidden" 
      id="about-me" 
      ref={ref}
    >
      {/* 3D Particle Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: particle.color,
              opacity: particle.opacity,
              zIndex: Math.round(particle.z),
              filter: `blur(${Math.max(0, (5 - Math.abs(particle.z)) / 2)}px)`,
              transform: `translateZ(${particle.z * 10}px)`,
            }}
            animate={{
              opacity: [particle.opacity, particle.opacity + 0.2, particle.opacity],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0 -z-5 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-orange/20 blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[--lightblue]/20 blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-8" ref={containerRef}>
        {/* Section Title with 3D Parallax Effect */}
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgress,
            opacity: opacityProgress,
          }}
          className="text-center mb-20 relative"
        >
          <motion.div
            style={{
              x: mousePosition.x * -20,
              y: mousePosition.y * -20,
            }}
            className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none"
          >
            <p className="text-[--black] dark:text-white text-8xl font-bold">
              <span className="text-orange">&lt;/&gt;</span>
            </p>
          </motion.div>
          
          <motion.p 
            className="text-[--black] dark:text-white mb-6 relative z-10"
            style={{
              x: mousePosition.x * 10,
              y: mousePosition.y * 10,
            }}
          >
            <span className="text-orange">&lt;</span>
            {language === "DE" ? aboutMeData.title : aboutMeData.title_EN}
            <span className="text-orange">/&gt;</span>
          </motion.p>
          
          <motion.h2 
            className="text-[--black] dark:text-white text-center break-words max-w-3xl mx-auto relative z-10"
            style={{
              x: mousePosition.x * 5,
              y: mousePosition.y * 5,
            }}
          >
            {language === "DE" ? aboutMeData.description : aboutMeData.description_EN}
          </motion.h2>
        </motion.div>
        
        {/* Interactive Terminal */}
        <motion.div 
          className="max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl border-2 border-[--lightblue] hover:border-orange transition-all duration-300 perspective-1000 mb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: showTerminal ? 1 : 0, y: showTerminal ? 0 : 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            boxShadow: "0 20px 80px -20px rgba(0, 0, 0, 0.5)",
            transform: `rotateX(${mousePosition.y * -5}deg) rotateY(${mousePosition.x * 5}deg)`,
          }}
        >
          {/* Terminal Header with Glassmorphism */}
          <div className="bg-gradient-to-r from-[--darkblue] to-[--blackblue] p-4 flex items-center backdrop-blur-md border-b border-[--lightblue]/30">
            <div className="flex gap-2 mr-4">
              <motion.div 
                className="w-3 h-3 rounded-full bg-red-500"
                whileHover={{ scale: 1.2 }}
              ></motion.div>
              <motion.div 
                className="w-3 h-3 rounded-full bg-yellow-500"
                whileHover={{ scale: 1.2 }}
              ></motion.div>
              <motion.div 
                className="w-3 h-3 rounded-full bg-green-500"
                whileHover={{ scale: 1.2 }}
              ></motion.div>
            </div>
            <div className="text-white font-mono text-sm flex-grow text-center">
              aryan@portfolio:~/about-me
            </div>
          </div>
          
          {/* Terminal Content with Syntax Highlighting */}
          <div className="bg-gradient-to-b from-[--blackblue] to-[--darkblue]/90 p-6 font-mono text-white overflow-auto max-h-[400px] backdrop-blur-lg">
            <div className="mb-4 flex items-center">
              <motion.span 
                className="text-green-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                aryan@portfolio
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >:</motion.span>
              <motion.span 
                className="text-blue-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                ~/about-me
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >$ </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {terminalCommand}
              </motion.span>
              {!typingComplete && (
                <motion.span 
                  className="inline-block w-2 h-5 bg-white ml-1"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                ></motion.span>
              )}
            </div>
            
            {typingComplete && (
              <div className="pl-4 border-l-2 border-[--lightblue]/30">
                <AnimatePresence>
                  {terminalOutput.map((line, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: index * 0.05,
                        duration: 0.3
                      }}
                      className={`
                        ${line.includes('"title"') ? 'text-yellow-300' : ''}
                        ${line.includes('"description"') ? 'text-green-300' : ''}
                        ${line.includes('{') || line.includes('}') ? 'text-purple-300' : ''}
                        ${line.includes('"name"') || line.includes('"role"') || line.includes('"passions"') ? 'text-cyan-300' : ''}
                      `}
                    >
                      {line}
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                <motion.div 
                  className="mt-4 flex items-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: terminalOutput.length * 0.05 + 0.5 }}
                >
                  <span className="text-green-400">aryan@portfolio</span>:<span className="text-blue-400">~/about-me</span>$ 
                  <motion.span 
                    className="inline-block w-2 h-5 bg-white ml-1"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  ></motion.span>
                </motion.div>
              </div>
            )}
          </div>
        </motion.div>
        
        {/* 3D Interactive Passion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto perspective-1000">
          <AnimatePresence>
            {showCards && paragraphs.map((paragraph, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                style={{ transformStyle: "preserve-3d" }}
                className="col-span-1 h-[400px] relative cursor-pointer"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Card Front */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-[--darkblue] to-[--blackblue] border-2 border-[--lightblue] hover:border-orange transition-all duration-300 shadow-xl p-8 flex flex-col"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: `translateZ(1px) perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)`,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {/* Glowing Accent */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-orange/20 blur-[50px] pointer-events-none"></div>
                  <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-[--lightblue]/20 blur-[50px] pointer-events-none"></div>
                  
                  {/* Icon with 3D Effect */}
                  <div className="flex-grow flex flex-col items-center justify-center relative">
                    <motion.div
                      className="w-32 h-32 rounded-full bg-gradient-to-br from-[--lightblue]/20 to-orange/20 flex items-center justify-center mb-6 relative"
                      style={{
                        boxShadow: "0 15px 30px -10px rgba(0, 0, 0, 0.3)",
                        transform: activeIndex === index ? "translateZ(30px)" : "translateZ(0)",
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Animated Rings */}
                      <motion.div 
                        className="absolute inset-0 rounded-full border-2 border-[--lightblue]/30"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.1, 0.3]
                        }}
                        transition={{ 
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      ></motion.div>
                      
                      <motion.div 
                        className="absolute inset-0 rounded-full border-2 border-orange/30"
                        animate={{ 
                          scale: [1.1, 1.3, 1.1],
                          opacity: [0.2, 0.1, 0.2]
                        }}
                        transition={{ 
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5
                        }}
                      ></motion.div>
                      
                      <img 
                        src={paragraph.icon} 
                        alt={paragraph.title} 
                        className="w-16 h-16 relative z-10"
                        style={{
                          filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.3))"
                        }}
                      />
                    </motion.div>
                    
                    {/* Title with 3D Effect */}
                    <motion.h3 
                      className="text-3xl font-bold text-white text-center mb-4"
                      style={{
                        textShadow: "0 10px 20px rgba(0,0,0,0.2)",
                        transform: activeIndex === index ? "translateZ(20px)" : "translateZ(0)",
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {paragraph.title}
                    </motion.h3>
                    
                    {/* Code Brackets */}
                    <div className="text-orange text-sm opacity-70 mb-4">
                      <span className="mr-2">&lt;</span>
                      {language === "DE" ? "Klicken für mehr" : "Click for more"}
                      <span className="ml-2">/&gt;</span>
                    </div>
                  </div>
                </div>
                
                {/* Card Back */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-br from-[--darkblue] to-[--blackblue] border-2 border-[--lightblue] hover:border-orange transition-all duration-300 shadow-xl p-8 flex flex-col"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: `rotateY(180deg)`,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {/* Description with Scroll */}
                  <div className="flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-4 text-center">
                      {paragraph.title}
                    </h3>
                    
                    <div className="flex-grow overflow-auto custom-scrollbar pr-2">
                      <p className="text-white/90 leading-relaxed">
                        {paragraph.description}
                      </p>
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-[--lightblue]/30 text-center">
                      <motion.button 
                        className="px-6 py-2 rounded-full bg-gradient-to-r from-[--lightblue]/30 to-orange/30 text-white hover:from-[--lightblue]/50 hover:to-orange/50 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className="text-orange">&lt;</span> 
                        {language === "DE" ? "Zurück" : "Back"} 
                        <span className="text-orange">/&gt;</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Custom CSS for scrollbar and 3D effects */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--orange);
          border-radius: 10px;
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </section>
  );
};

export default AboutMe;
