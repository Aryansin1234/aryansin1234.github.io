import React, { useRef, useState, useEffect } from "react";
import { aboutMeData } from "../assets/lib/data";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSectionInView } from "../assets/lib/hooks";
import { useLanguage } from "../context/language-context";
import { useTheme } from "../context/theme-context";

const AboutMe: React.FC = () => {
  const { ref } = useSectionInView("About me");
  const { language } = useLanguage();
  const { theme } = useTheme();
  const animationReference = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [typedCommand, setTypedCommand] = useState("");
  const [showContent, setShowContent] = useState(false);
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  
  const commands = [
    "ls -la",
    "cat passions.json",
    "echo 'Hello World'",
  ];

  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  
  // Get paragraphs based on language
  const paragraphs = language === "DE" ? aboutMeData.paragraphs_DE : aboutMeData.paragraphs_EN;

  // Simulate typing effect
  useEffect(() => {
    if (!showContent) {
      const command = commands[currentCommandIndex];
      let index = 0;
      
      const typingInterval = setInterval(() => {
        if (index <= command.length) {
          setTypedCommand(command.substring(0, index));
          index++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            setShowContent(true);
          }, 500);
        }
      }, 100);
      
      return () => clearInterval(typingInterval);
    }
  }, [currentCommandIndex, showContent]);

  // Blinking cursor effect
  useEffect(() => {
    if (cursorRef.current) {
      const blinkInterval = setInterval(() => {
        if (cursorRef.current) {
          cursorRef.current.style.opacity = cursorRef.current.style.opacity === "0" ? "1" : "0";
        }
      }, 500);
      
      return () => clearInterval(blinkInterval);
    }
  }, []);

  return (
    <section 
      className="about-me relative mt-16 py-24" 
      id="about-me" 
      ref={ref}
    >
      {/* Floating bubbles background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-[--lightblue]/10 to-orange/10 backdrop-blur-sm"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, Math.random() * 0.2 + 0.9, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-8">
        {/* Section Title */}
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
          className="text-center mb-20"
        >
          <p className="text-[--black] dark:text-white mb-6">
            <span className="text-orange">&lt;</span>
            {language === "DE" ? aboutMeData.title : aboutMeData.title_EN}
            <span className="text-orange">/&gt;</span>
          </p>
          <h2 className="text-[--black] dark:text-white text-center break-words max-w-3xl mx-auto">
            {language === "DE" ? aboutMeData.description : aboutMeData.description_EN}
          </h2>
        </motion.div>
        
        {/* Terminal Interface */}
        <motion.div 
          className="max-w-5xl mx-auto rounded-lg overflow-hidden shadow-2xl border border-[--lightblue] hover:border-orange transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Terminal Header */}
          <div className="bg-[--darkblue] p-4 flex items-center">
            <div className="flex gap-2 mr-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-white font-mono text-sm flex-grow text-center">
              aryan@portfolio:~/about-me
            </div>
          </div>
          
          {/* Terminal Content */}
          <div className="bg-[--blackblue] p-6 font-mono text-white overflow-auto max-h-[600px]">
            <div className="mb-4">
              <span className="text-green-400">aryan@portfolio</span>:<span className="text-blue-400">~/about-me</span>$ {typedCommand}
              {!showContent && <span ref={cursorRef} className="inline-block w-2 h-5 bg-white ml-1"></span>}
            </div>
            
            {showContent && (
              <>
                <div className="text-[--lightblue] mb-6">
                  {`{
  "passions": [`}
                </div>
                
                {paragraphs.map((paragraph, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.3 }}
                    className="mb-6 pl-6"
                  >
                    <div className="text-[--lightblue]">{`    {`}</div>
                    <div className="pl-6">
                      <div className="text-[--lightblue]">"title": <span className="text-green-400">"{paragraph.title}"</span>,</div>
                      <div className="text-[--lightblue]">"icon": <span className="text-yellow-400">"{typeof paragraph.icon === 'string' ? paragraph.icon.split('/').pop() : 'icon'}"</span>,</div>
                      <div className="text-[--lightblue] whitespace-pre-wrap">"description": <span className="text-green-400">"{paragraph.description}"</span></div>
                    </div>
                    <div className="text-[--lightblue]">{`    }${index < paragraphs.length - 1 ? ',' : ''}`}</div>
                  </motion.div>
                ))}
                
                <div className="text-[--lightblue]">
                  {`  ]
}`}
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="mt-6"
                >
                  <span className="text-green-400">aryan@portfolio</span>:<span className="text-blue-400">~/about-me</span>$ <span className="inline-block w-2 h-5 bg-white animate-pulse"></span>
                </motion.div>
              </>
            )}
          </div>
        </motion.div>
        
        {/* Passion Cards */}
        <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto mt-16">
          {paragraphs.map((paragraph, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="w-full md:w-[30%] bg-gradient-to-br from-[--darkblue] to-[--blackblue] rounded-3xl overflow-hidden shadow-xl border border-[--lightblue] hover:border-orange transition-all duration-300"
            >
              <div className="p-8">
                {/* Icon and Title */}
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[--lightblue]/20 to-orange/20 flex items-center justify-center mb-4">
                    <img src={paragraph.icon} alt={paragraph.title} className="w-14 h-14" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{paragraph.title}</h3>
                </div>
                
                {/* Description */}
                <p className="text-white/90 text-center leading-relaxed">
                  {paragraph.description}
                </p>
                
                {/* Interactive element */}
                <div className="mt-6 pt-6 border-t border-[--lightblue]/30 text-center">
                  <button className="px-4 py-2 rounded-full bg-[--lightblue]/20 text-white hover:bg-orange/20 transition-colors duration-300">
                    <span className="text-orange">&lt;</span> {language === "DE" ? "Mehr erfahren" : "Learn more"} <span className="text-orange">/&gt;</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
