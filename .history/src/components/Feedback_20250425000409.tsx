import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const LiquidPath = ({ progress }) => {
  const curveHeight = 100;
  const width = 1000;
  const height = 600;
  
  // Calculate the curve path based on progress
  const createPath = (progress) => {
    const p = progress * width;
    const y = curveHeight * Math.sin((progress * Math.PI));
    
    return `
      M 0 0
      L ${p - 100} 0
      C ${p - 50} 0, ${p - 50} ${y}, ${p} ${y}
      C ${p + 50} ${y}, ${p + 50} 0, ${p + 100} 0
      L ${width} 0
      L ${width} ${height}
      L 0 ${height}
      Z
    `;
  };
  
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d={createPath(progress)}
        fill="var(--darkblue)"
        initial={false}
        animate={{ d: createPath(progress) }}
        transition={{ type: "spring", damping: 20, stiffness: 90 }}
      />
    </svg>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(null);
  
  const goToNext = () => {
    setDirection(1);
    setProgress(0);
    const nextIndex = (activeIndex + 1) % feedbackData.testimonials.length;
    
    // Animate the progress
    if (progressRef.current) clearTimeout(progressRef.current);
    
    const animateProgress = () => {
      let start = 0;
      const animate = (timestamp) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const newProgress = Math.min(elapsed / 600, 1);
        
        setProgress(newProgress);
        
        if (newProgress < 1) {
          requestAnimationFrame(animate);
        } else {
          setActiveIndex(nextIndex);
        }
      };
      
      requestAnimationFrame(animate);
    };
    
    animateProgress();
  };
  
  const goToPrev = () => {
    setDirection(-1);
    setProgress(0);
    const prevIndex = (activeIndex - 1 + feedbackData.testimonials.length) % feedbackData.testimonials.length;
    
    // Animate the progress
    if (progressRef.current) clearTimeout(progressRef.current);
    
    const animateProgress = () => {
      let start = 0;
      const animate = (timestamp) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const newProgress = Math.min(elapsed / 600, 1);
        
        setProgress(newProgress);
        
        if (newProgress < 1) {
          requestAnimationFrame(animate);
        } else {
          setActiveIndex(prevIndex);
        }
      };
      
      requestAnimationFrame(animate);
    };
    
    animateProgress();
  };
  
  // Auto-advance the carousel
  useEffect(() => {
    const interval = setInterval(goToNext, 5000);
    return () => clearInterval(interval);
  }, [activeIndex]);
  
  const testimonial = feedbackData.testimonials[activeIndex];
  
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
        
        <div className="relative h-[400px] rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-[--lightblue]/10"></div>
          
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -300 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="absolute inset-0 flex items-center justify-center p-8"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 max-w-4xl">
                <div className="relative">
                  <div className="absolute inset-0 bg-[--orange] opacity-20 rounded-full transform scale-110 animate-pulse"></div>
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-32 h-32 rounded-full object-cover relative z-10 border-4 border-[--orange]"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="text-[--orange] text-6xl opacity-20 font-serif mb-4">"</div>
                  <p className="text-xl md:text-2xl mb-6">{testimonial.testimonial}</p>
                  <div className="flex flex-col md:flex-row justify-between items-center">
                    <div>
                      <p className="font-bold text-xl">{testimonial.name}</p>
                      <p className="text-gray-400">{testimonial.designation} • {testimonial.company}</p>
                    </div>
                    <div className="flex gap-4 mt-4 md:mt-0">
                      <button
                        onClick={goToPrev}
                        className="w-12 h-12 rounded-full bg-[--darkblue] flex items-center justify-center hover:bg-[--orange] transition-colors"
                      >
                        <span className="text-white">←</span>
                      </button>
                      <button
                        onClick={goToNext}
                        className="w-12 h-12 rounded-full bg-[--darkblue] flex items-center justify-center hover:bg-[--orange] transition-colors"
                      >
                        <span className="text-white">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <LiquidPath progress={progress} />
        </div>
        
        <div className="flex justify-center mt-8 gap-2">
          {feedbackData.testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index === activeIndex ? 'bg-[--orange] scale-125' : 'bg-gray-400'
              }`}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
