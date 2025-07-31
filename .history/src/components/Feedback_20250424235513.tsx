import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const TestimonialCard = ({ testimonial, name, designation, company, image, index }) => {
  const colors = ["#FF5733", "#33FF57", "#3357FF", "#F033FF", "#FF33A8"];
  
  return (
    <motion.div
      className="bg-[--darkblue] p-6 rounded-2xl cursor-pointer relative overflow-hidden"
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)" 
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: colors[index % colors.length] }}></div>
      <div className="flex flex-col h-full">
        <div className="flex items-center mb-4">
          <img
            src={image}
            alt={`feedback by ${name}`}
            className="w-14 h-14 rounded-full object-cover border-2"
            style={{ borderColor: colors[index % colors.length] }}
            loading="lazy"
          />
          <div className="ml-4">
            <p className="text-white font-medium text-lg">
              {name}
            </p>
            <p className="text-gray-300 text-sm">
              {designation} @ {company}
            </p>
          </div>
        </div>
        <div className="flex-grow">
          <p className="text-white tracking-wide text-base md:text-lg italic">
            "{testimonial}"
          </p>
        </div>
        <div className="absolute bottom-4 right-4 opacity-10 text-6xl font-serif" style={{ color: colors[index % colors.length] }}>
          "
        </div>
      </div>
    </motion.div>
  );
};

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const animationRef = useRef(null);

  return (
    <section className="relative py-20 px-4 md:px-8" id="feedback" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={animationRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="text-[--orange] text-xl font-bold mb-2">
            // {language === "DE" ? feedbackData.title : feedbackData.title_EN}
          </p>
          <h2 className="text-4xl font-bold mb-4">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
          <div className="w-20 h-1 bg-[--orange] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedbackData.testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
