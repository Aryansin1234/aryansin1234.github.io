import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialItem = ({ testimonial, name, designation, company, image, index }) => {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      className={`flex ${isEven ? 'flex-row' : 'flex-row-reverse'} items-center gap-6 mb-20 relative`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      {/* Decorative elements */}
      <div className={`absolute ${isEven ? '-left-4' : '-right-4'} top-1/2 -translate-y-1/2 w-2 h-20 bg-gradient-to-b from-[--orange] to-transparent opacity-30 rounded-full hidden md:block`}></div>
      
      <div className="relative flex-shrink-0">
        <motion.div 
          className="w-24 h-24 rounded-full bg-[--orange] opacity-20 absolute -inset-2"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        ></motion.div>
        <img
          src={image}
          alt={`${name}`}
          className="w-20 h-20 rounded-full object-cover relative z-10 border-2 border-[--orange]"
        />
        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0.5 h-20 bg-gradient-to-b from-[--orange] to-transparent ${index === feedbackData.testimonials.length - 1 ? 'hidden' : ''}`}></div>
      </div>
      
      <motion.div 
        className="bg-[--darkblue] p-8 rounded-xl border-l-4 border-[--orange] flex-1 max-w-xl shadow-lg relative overflow-hidden"
        whileHover={{ y: -8, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Decorative code brackets in background */}
        <div className="absolute -right-4 -bottom-4 text-[--orange] text-9xl opacity-5 font-mono">{`{`}</div>
        <div className="absolute -left-4 -top-4 text-[--orange] text-9xl opacity-5 font-mono transform rotate-180">{`{`}</div>
        
        <p className="text-white text-lg italic mb-6 relative z-10">"{testimonial}"</p>
        <div className="flex justify-between items-center relative z-10">
          <div>
            <p className="text-white font-medium text-lg">{name}</p>
            <p className="text-gray-300 text-sm">{designation} of {company}</p>
          </div>
          <motion.div 
            className="text-[--orange] text-2xl"
            animate={{ 
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          >&lt;/&gt;</motion.div>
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
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [50, 0, 0, 50]);
  
  return (
    <section className="relative py-24" id="feedback" ref={ref}>
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-t-2 border-l-2 border-[--orange] opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-20 h-20 border-b-2 border-r-2 border-[--orange] opacity-20"></div>
      
      <div className="max-w-6xl mx-auto px-4" ref={containerRef}>
        <motion.div 
          className="text-center mb-20"
          style={{ opacity, y }}
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-[--orange]">&lt;</span>
            <span className="mx-2">
              {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            </span>
            <span className="text-[--orange]">/&gt;</span>
          </h2>
          <p className="text-xl mt-4 max-w-2xl mx-auto">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </p>
          <div className="w-24 h-1 bg-[--orange] mx-auto mt-6"></div>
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
