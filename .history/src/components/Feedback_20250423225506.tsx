import React, { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { feedbackData } from "../assets/lib/data";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import RadialGradient from "./RadialGradient";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

// Memoized testimonial card component
const TestimonialCard = React.memo(
  ({ testimonial, name, designation, company, image }: {
    testimonial: string;
    name: string;
    designation: string;
    company: string;
    image: string;
  }) => {
    const { theme } = useTheme();
    
    return (
      <motion.div 
        className={`p-8 rounded-2xl max-w-[95%] mx-auto cursor-grab shadow-lg 
          ${theme === "light" 
            ? "bg-white/90 border-[3px] border-[--lightblue] hover:border-[--orange]" 
            : "bg-[--darkblue]/90 border-[3px] border-[--lightblue] hover:border-[--orange]"
          } 
          transition-all duration-300 h-full flex flex-col`}
        whileHover={{ y: -8, scale: 1.02 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative">
          <FaQuoteLeft className="text-[--orange] opacity-50 text-xl absolute -top-2 -left-1" />
          <p className={`${theme === "light" ? "text-gray-700" : "text-gray-200"} tracking-wide text-base md:text-lg px-4 py-2 italic`}>
            {testimonial}
          </p>
          <FaQuoteRight className="text-[--orange] opacity-50 text-xl absolute bottom-0 right-0" />
        </div>
        
        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4">
          <img
            src={image}
            alt={`feedback by ${name}`}
            className="w-14 h-14 rounded-full object-cover border-2 border-[--orange]"
            loading="lazy"
          />
          <div className="flex-1">
            <p className={`font-bold text-base ${theme === "light" ? "text-gray-800" : "text-white"}`}>
              {name}
            </p>
            <p className={`text-sm ${theme === "light" ? "text-gray-600" : "text-gray-300"}`}>
              {designation} · {company}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }
);

TestimonialCard.displayName = "TestimonialCard";

const Feedback: React.FC = () => {
  const { ref } = useSectionInView("Feedback");
  const { theme } = useTheme();
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const swiperConfig = useMemo(
    () => ({
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2.5,
        slideShadows: false,
      },
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      speed: 1000,
      modules: [Autoplay, EffectCoverflow],
      className: "testimonial-swiper",
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 20 },
        640: { slidesPerView: 1.5, spaceBetween: 30 },
        768: { slidesPerView: 2, spaceBetween: 40 },
        1024: { slidesPerView: 2.5, spaceBetween: 50 },
        1280: { slidesPerView: 3, spaceBetween: 60 },
      },
    }),
    []
  );

  const renderTestimonials = useCallback(
    () =>
      feedbackData.testimonials.map((testimonial, index) => (
        <SwiperSlide key={index} className="py-10 px-2 max-w-[450px]">
          <TestimonialCard {...testimonial} />
        </SwiperSlide>
      )),
    []
  );

  return (
    <section 
      className={`relative feedback-section py-16 ${theme === "light" ? "bg-gray-50" : "bg-[--black]"}`} 
      id="feedback" 
      ref={ref}
    >
      <RadialGradient
        scale="scale-y-[1.8]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />

      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16 max-lg:px-8">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
          className="text-center max-lg:text-left w-full"
        >
          <p className="font-black mb-6">
            <span className="text-[--orange]">&lt;</span>
            {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="mb-12">
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
      </div>

      <div className="px-4 md:px-10 lg:px-20 pb-10 min-[1921px]:px-[45rem]">
        <div className={`testimonial-container ${theme === "light" ? "bg-white/30" : "bg-[--darkblue]/30"} rounded-3xl p-4 md:p-8 backdrop-blur-sm`}>
          <Swiper {...swiperConfig}>
            {renderTestimonials()}
          </Swiper>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -bottom-10 left-10 w-20 h-20 rounded-full bg-[--orange]/20 blur-xl"></div>
      <div className="absolute top-40 right-10 w-32 h-32 rounded-full bg-[--lightblue]/20 blur-xl"></div>
    </section>
  );
};

export default Feedback;

export default Feedback;