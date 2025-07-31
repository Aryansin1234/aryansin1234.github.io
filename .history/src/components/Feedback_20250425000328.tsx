import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialBubble = ({ testimonial, name, designation, company, image, index }) => {
  const bubbleRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  // Create a floating animation effect
  useEffect(() => {
    const randomX = Math.random() * 20 - 10;
    const randomY = Math.random() * 20 - 10;
    const randomDelay = Math.random() * 2;
    const randomDuration = 3 + Math.random() * 2;
    
    if (bubbleRef.current) {
      bubbleRef.current.style.animation = `float ${randomDuration}s ease-in-out ${randomDelay}s infinite alternate`;
      bubbleRef.current.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }
    
    // Set initial random position
    setPosition({
      x: (index % 3) * 100 - 50,
      y: Math.floor(index / 3) * 60 - 30
    });
  }, [index]);
  
  return (
    <motion.div
      ref={bubbleRef}
      className="absolute"
      style={{
        left: `calc(${30 + (index % 3) * 25}% + ${position.x}px)`,
        top: `calc(${20 + Math.floor(index / 3) * 30}% + ${position.y}px)`,
        zIndex: Math.floor(Math.random() * 10)
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ scale: 1.05, zIndex: 20 }}
    >
      <div className="bg-[--darkblue]/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-[--lightblue] max-w-xs transform transition-all duration-300 hover:border-[--orange]">
        <div className="flex items-center mb-4">
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover border-2 border-[--orange]"
          />
          <div className="ml-3">
            <p className="text-white font-medium text-sm">{name}</p>
            <p className="text-gray-400 text-xs">{designation}</p>
          </div>
        </div>
        <p className="text-white text-sm italic mb-2">"{testimonial.substring(0, 120)}..."</p>
        <p className="text-[--orange] text-xs text-right">@{company}</p>
      </div>
    </motion.div>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax effect based on mouse movement
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePosition({ x, y });
  };
  
  return (
    <section 
      className="relative py-32 overflow-hidden" 
      id="feedback" 
      ref={ref}
      onMouseMove={handleMouseMove}
    >
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[--darkblue]/20 to-transparent opacity-50"
        style={{
          transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
          transition: 'transform 0.2s ease-out'
        }}
      ></div>
      
      <div className="max-w-7xl mx-auto px-4 relative" ref={containerRef}>
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-3">
            <span className="text-[--orange] text-2xl">&lt;</span>
            <span className="text-3xl font-bold">
              {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            </span>
            <span className="text-[--orange] text-2xl">/&gt;</span>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[--orange] to-transparent mx-auto"></div>
        </motion.div>
        
        <div className="relative h-[600px]">
          {feedbackData.testimonials.map((testimonial, index) => (
            <TestimonialBubble
              key={index}
              {...testimonial}
              index={index}
            />
          ))}
        </div>
        
        <style jsx global>{`
          @keyframes float {
            0% {
              transform: translateY(0px);
            }
            100% {
              transform: translateY(-20px);
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Feedback;
