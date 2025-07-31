import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialCard = ({ testimonial, name, designation, company, image }) => {
  return (
    <div className="flex-shrink-0 w-80 md:w-96 p-4">
      <motion.div 
        className="bg-[--darkblue] rounded-xl p-6 h-full border-l-4 border-[--orange] shadow-lg"
        whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <div className="flex items-center mb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-[--orange] rounded-full opacity-20 transform scale-125"></div>
            <img 
              src={image} 
              alt={name} 
              className="w-14 h-14 rounded-full object-cover relative z-10"
            />
          </div>
          <div className="ml-4">
            <p className="text-white font-medium">{name}</p>
            <p className="text-gray-400 text-sm">{designation}</p>
          </div>
        </div>
        <p className="text-white mb-4 text-sm md:text-base">"{testimonial}"</p>
        <div className="flex justify-between items-center">
          <p className="text-[--orange] text-sm">@{company}</p>
          <div className="text-[--orange] opacity-30">&lt;/&gt;</div>
        </div>
      </motion.div>
    </div>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const containerRef = useRef(null);
  const stream1Ref = useRef(null);
  const stream2Ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  
  // Create duplicated testimonials for infinite scroll effect
  const duplicatedTestimonials = [...feedbackData.testimonials, ...feedbackData.testimonials];
  
  // Animate the streams
  useEffect(() => {
    const stream1 = stream1Ref.current;
    const stream2 = stream2Ref.current;
    
    if (!stream1 || !stream2) return;
    
    const animateStream1 = () => {
      stream1.style.transform = 'translateX(0)';
      stream1.style.transition = 'none';
      setTimeout(() => {
        stream1.style.transform = 'translateX(-50%)';
        stream1.style.transition = 'transform 30s linear infinite';
      }, 50);
    };
    
    const animateStream2 = () => {
      stream2.style.transform = 'translateX(0)';
      stream2.style.transition = 'none';
      setTimeout(() => {
        stream2.style.transform = 'translateX(-50%)';
        stream2.style.transition = 'transform 40s linear infinite';
      }, 50);
    };
    
    animateStream1();
    animateStream2();
    
    const interval1 = setInterval(animateStream1, 30000);
    const interval2 = setInterval(animateStream2, 40000);
    
    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, []);
  
  return (
    <section className="relative py-24 overflow-hidden" id="feedback" ref={ref}>
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        <motion.div
          className="text-center mb-20 px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-6 py-2 border border-[--orange] rounded-full mb-4">
            <span className="text-[--orange]">&lt;</span>
            <span className="mx-2 font-mono">
              {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            </span>
            <span className="text-[--orange]">/&gt;</span>
          </div>
          <h2 className="text-4xl font-bold">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
        
        <motion.div 
          className="relative mb-16 overflow-hidden"
          style={{ y: y1 }}
        >
          <div 
            ref={stream1Ref}
            className="flex whitespace-nowrap"
            style={{ transform: 'translateX(0)', width: '200%' }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={`stream1-${index}`} {...testimonial} />
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="relative overflow-hidden"
          style={{ y: y2 }}
        >
          <div 
            ref={stream2Ref}
            className="flex whitespace-nowrap"
            style={{ transform: 'translateX(0)', width: '200%' }}
          >
            {[...duplicatedTestimonials].reverse().map((testimonial, index) => (
              <TestimonialCard key={`stream2-${index}`} {...testimonial} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Feedback;
