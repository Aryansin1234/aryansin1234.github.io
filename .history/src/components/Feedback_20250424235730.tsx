import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { feedbackData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const Feedback = () => {
  const { ref } = useSectionInView("Feedback");
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <section className="relative py-24 px-4" id="feedback" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mb-4">
            <span className="text-[--orange] text-xl">&lt;</span>
            <span className="text-2xl font-bold">
              {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            </span>
            <span className="text-[--orange] text-xl">/&gt;</span>
          </div>
          <h2 className="text-4xl font-bold">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {feedbackData.testimonials.map((testimonial, index) => (
            <motion.button
              key={index}
              className={`relative overflow-hidden rounded-full p-1 ${activeTab === index ? 'ring-2 ring-[--orange]' : ''}`}
              onClick={() => setActiveTab(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-16 h-16 rounded-full object-cover"
              />
              {activeTab === index && (
                <motion.div 
                  className="absolute inset-0 bg-[--orange] opacity-20 rounded-full"
                  layoutId="activeTabIndicator"
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </div>
        
        <div className="relative h-[300px] bg-[--darkblue] rounded-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-8 flex flex-col justify-center"
            >
              <div className="text-[--orange] text-6xl opacity-20 font-serif mb-4">"</div>
              <p className="text-white text-xl mb-8 max-w-3xl">
                {feedbackData.testimonials[activeTab].testimonial}
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <p className="text-white font-bold text-lg">
                    {feedbackData.testimonials[activeTab].name}
                  </p>
                  <p className="text-gray-300">
                    {feedbackData.testimonials[activeTab].designation} of {feedbackData.testimonials[activeTab].company}
                  </p>
                </div>
                <div className="flex-grow"></div>
                <div className="flex gap-2">
                  <button 
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 transition-colors"
                    onClick={() => setActiveTab((activeTab - 1 + feedbackData.testimonials.length) % feedbackData.testimonials.length)}
                  >
                    <span className="text-white">←</span>
                  </button>
                  <button 
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 transition-colors"
                    onClick={() => setActiveTab((activeTab + 1) % feedbackData.testimonials.length)}
                  >
                    <span className="text-white">→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Feedback;
