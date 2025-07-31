import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialCard = ({ testimonial, name, designation, company, image, isActive }) => {
  return (
    <motion.div
      className={`absolute top-0 left-0 w-full h-full backface-hidden transition-all duration-700 ease-out ${isActive ? 'z-10 opacity-100 scale-100' : 'z-0 opacity-0 scale-95'}`}
      initial={{ rotateY: 180, opacity: 0 }}
      animate={{ 
        rotateY: isActive ? 0 : 180,
        opacity: isActive ? 1 : 0,
        scale: isActive ? 1 : 0.9
      }}
      transition={{ duration: 0.7 }}
    >
      <div className="bg-[--darkblue] rounded-2xl p-8 h-full flex flex-col shadow-xl border-2 border-[--lightblue]">
        <div className="text-[--orange] text-5xl opacity-20 font-serif mb-4">"</div>
        <p className="text-white text-xl flex-grow">{testimonial}</p>
        <div className="mt-6 flex items-center">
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
    </motion.div>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);
  
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % feedbackData.testimonials.length);
    }, 5000);
    
    return () => clearInterval(intervalRef.current);
  }, []);
  
  const handleDotClick = (index) => {
    setActiveIndex(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % feedbackData.testimonials.length);
    }, 5000);
  };
  
  return (
    <section className="relative py-24 overflow-hidden" id="feedback" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-bold">
            <span className="text-[--orange]">&lt;</span>
            {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            <span className="text-[--orange]">/&gt;</span>
          </h3>
          <h2 className="text-4xl font-bold mt-2">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
        
        <div className="relative h-[400px] perspective-1000 mb-10">
          {feedbackData.testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={index} 
              {...testimonial} 
              isActive={index === activeIndex} 
            />
          ))}
        </div>
        
        <div className="flex justify-center gap-2">
          {feedbackData.testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${index === activeIndex ? 'bg-[--orange] scale-125' : 'bg-gray-400'}`}
              onClick={() => handleDotClick(index)}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
