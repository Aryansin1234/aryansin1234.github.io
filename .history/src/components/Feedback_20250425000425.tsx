import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const CubeFace = ({ testimonial, name, designation, company, image, isActive }) => {
  return (
    <div 
      className={`absolute inset-0 flex items-center justify-center p-8 bg-[--darkblue] border border-[--lightblue] rounded-xl transition-opacity duration-300 ${
        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-2xl">
        <div className="text-[--orange] text-6xl opacity-20 font-serif mb-4">"</div>
        <p className="text-white text-xl mb-8">{testimonial}</p>
        <div className="flex items-center">
          <img
            src={image}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[--orange]"
          />
          <div className="ml-4">
            <p className="text-white font-bold">{name}</p>
            <p className="text-gray-300">{designation} • {company}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const [rotationY, setRotationY] = useState(0);
  
  const handleNext = () => {
    if (isRotating) return;
    
    setIsRotating(true);
    const nextIndex = (activeIndex + 1) % feedbackData.testimonials.length;
    
    // Calculate the new rotation angle
    const newRotationY = rotationY - 90;
    setRotationY(newRotationY);
    
    // After animation completes, update the active index
    setTimeout(() => {
      setActiveIndex(nextIndex);
      setIsRotating(false);
    }, 500);
  };
  
  const handlePrev = () => {
    if (isRotating) return;
    
    setIsRotating(true);
    const prevIndex = (activeIndex - 1 + feedbackData.testimonials.length) % feedbackData.testimonials.length;
    
    // Calculate the new rotation angle
    const newRotationY = rotationY + 90;
    setRotationY(newRotationY);
    
    // After animation completes, update the active index
    setTimeout(() => {
      setActiveIndex(prevIndex);
      setIsRotating(false);
    }, 500);
  };
  
  // Auto-rotate the cube
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [activeIndex, isRotating, rotationY]);
  
  return (
    <section className="relative py-24 px-4" id="feedback" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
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
          <h2 className="text-4xl font-bold">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
        
        <div className="relative h-[400px] perspective-1000 mb-8">
          <div 
            className="relative w-full h-full transform-style-3d transition-transform duration-500 ease-out"
            style={{ transform: `rotateY(${rotationY}deg)` }}
          >
            {feedbackData.testimonials.map((testimonial, index) => (
              <CubeFace
                key={index}
                {...testimonial}
                isActive={index === activeIndex}
              />
            ))}
          </div>
          
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-4">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-[--darkblue] flex items-center justify-center hover:bg-[--orange] transition-colors"
              disabled={isRotating}
            >
              <span className="text-white">←</span>
            </button>
            <div className="flex items-center gap-2">
              {feedbackData.testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeIndex ? 'bg-[--orange] scale-150' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-[--darkblue] flex items-center justify-center hover:bg-[--orange] transition-colors"
              disabled={isRotating}
            >
              <span className="text-white">→</span>
            </button>
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .transform-style-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
};

export default Feedback;
