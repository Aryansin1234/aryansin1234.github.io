import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialItem = ({ testimonial, name, designation, company, image, index }) => {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      className={`flex ${isEven ? 'flex-row' : 'flex-row-reverse'} items-center gap-4 mb-16`}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative flex-shrink-0">
        <div className="w-20 h-20 rounded-full bg-[--orange] opacity-20 absolute -inset-1"></div>
        <img
          src={image}
          alt={`${name}`}
          className="w-16 h-16 rounded-full object-cover relative z-10 border-2 border-[--orange]"
        />
        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-[--orange] to-transparent ${index === feedbackData.testimonials.length - 1 ? 'hidden' : ''}`}></div>
      </div>
      
      <motion.div 
        className="bg-[--darkblue] p-6 rounded-xl border-l-4 border-[--orange] flex-1 max-w-xl"
        whileHover={{ y: -5 }}
      >
        <p className="text-white text-lg italic mb-4">"{testimonial}"</p>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-white font-medium">{name}</p>
            <p className="text-gray-300 text-sm">{designation} of {company}</p>
          </div>
          <div className="text-[--orange] text-2xl">&lt;/&gt;</div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);
  
  return (
    <section className="relative py-24" id="feedback" ref={ref}>
      <div className="max-w-6xl mx-auto px-4" ref={containerRef}>
        <motion.div 
          className="text-center mb-20"
          style={{ opacity }}
        >
          <span className="text-[--orange] text-xl">&lt;</span>
          <span className="text-2xl font-bold">
            {language === "DE" ? feedbackData.title : feedbackData.title_EN}
          </span>
          <span className="text-[--orange] text-xl">/&gt;</span>
          <h2 className="text-4xl font-bold mt-4">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
        
        <div className="relative">
          {feedbackData.testimonials.map((testimonial, index) => (
            <TestimonialItem key={index} {...testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
