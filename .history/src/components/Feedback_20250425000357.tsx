import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const MagneticCard = ({ children, sensitivity = 20 }) => {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    
    const x = (clientX - (left + width / 2)) / sensitivity;
    const y = (clientY - (top + height / 2)) / sensitivity;
    
    setPosition({ x, y });
  };
  
  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };
  
  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative"
    >
      {children}
    </motion.div>
  );
};

const TestimonialCard = ({ testimonial, name, designation, company, image, index }) => {
  return (
    <MagneticCard>
      <motion.div
        className="bg-gradient-to-br from-[--darkblue] to-[rgba(30,41,59,0.9)] p-6 rounded-xl shadow-lg border border-[--lightblue] hover:border-[--orange] transition-colors duration-300"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className="flex items-center mb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-[--orange] opacity-20 rounded-full transform scale-110 animate-pulse"></div>
            <img
              src={image}
              alt={name}
              className="w-14 h-14 rounded-full object-cover relative z-10"
            />
          </div>
          <div className="ml-4">
            <p className="text-white font-medium">{name}</p>
            <p className="text-gray-400 text-sm">{designation} • {company}</p>
          </div>
        </div>
        <p className="text-white mb-4">"{testimonial}"</p>
        <div className="text-[--orange] text-sm font-mono">&lt;/&gt;</div>
      </motion.div>
    </MagneticCard>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  
  return (
    <section className="relative py-24 px-4" id="feedback" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[--orange] opacity-5 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-[--lightblue] opacity-5 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-[--orange] opacity-5 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {feedbackData.testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 15s infinite alternate;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default Feedback;
