import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialCard = ({ testimonial, name, designation, company, image, index }) => {
  // Vary heights based on content length
  const getCardHeight = () => {
    if (testimonial.length < 100) return "h-auto";
    if (testimonial.length < 200) return "h-auto";
    return "h-auto";
  };
  
  return (
    <motion.div
      className={`bg-gradient-to-br from-[--darkblue] to-[rgba(30,41,59,0.8)] p-6 rounded-lg ${getCardHeight()} break-inside-avoid mb-6 relative overflow-hidden`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        y: -5
      }}
    >
      <div className="absolute -top-6 -left-6 text-9xl opacity-10 text-[--orange] font-serif">"</div>
      <div className="relative z-10">
        <p className="text-white mb-6 relative z-10">{testimonial}</p>
        <div className="flex items-center">
          <div className="mr-4 relative">
            <div className="absolute inset-0 bg-[--orange] opacity-20 rounded-full transform scale-110"></div>
            <img 
              src={image} 
              alt={name} 
              className="w-12 h-12 rounded-full object-cover relative z-10 border border-[--orange]"
            />
          </div>
          <div>
            <p className="text-white font-medium">{name}</p>
            <p className="text-gray-300 text-sm">{designation} • {company}</p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-6 -right-6 text-9xl opacity-10 text-[--orange] font-serif rotate-180">"</div>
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
  
  const headerY = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  
  return (
    <section className="relative py-24 px-4" id="feedback" ref={ref}>
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        <motion.div 
          className="text-center mb-16"
          style={{ 
            y: headerY,
            opacity: headerOpacity
          }}
        >
          <div className="inline-block bg-[--darkblue] px-4 py-2 rounded-lg mb-4">
            <span className="text-[--orange]">&lt;</span>
            <span className="text-white font-mono">
              {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            </span>
            <span className="text-[--orange]">/&gt;</span>
          </div>
          <h2 className="text-4xl font-bold">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {feedbackData.testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
