import React, { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { feedbackData } from "../assets/lib/feedbackData";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

// Memoized testimonial card component
const TestimonialCard = React.memo(
  ({ testimonial, testimonial_DE, name, designation, designation_DE, company, image }: {
    testimonial: string;
    testimonial_DE: string;
    name: string;
    designation: string;
    designation_DE: string;
    company: string;
    image: string;
  }) => {
    const { language } = useLanguage();
    
    return (
      <motion.div
        className="bg-[--darkblue] p-6 md:p-8 rounded-2xl w-full mx-auto cursor-grab border-solid border-[0.4rem] border-[--lightblue] hover:border-[--orange] duration-500 transition-all"
        whileHover={{ y: -10 }}
      >
        <div className="mt-1">
          <p className="text-white tracking-wider text-xl md:text-2xl">
            "{language === "DE" ? testimonial_DE : testimonial}"
          </p>
          <div className="mt-7 flex justify-between items-center gap-1">
            <div className="flex-1 flex flex-col">
              <p className="text-white font-medium text-xl">
                <span className="text-[--orange]">@</span> {name}
              </p>
              <p className="mt-1 text-gray-300 text-lg">
                {language === "DE" ? designation_DE : designation} of {company}
              </p>
            </div>
            <img
              src={image}
              alt={`feedback by ${name}`}
              className="w-16 h-16 rounded-full object-cover border-2 border-[--orange]"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    );
  }
);

TestimonialCard.displayName = "TestimonialCard";

const Feedback: React.FC = () => {
  const { ref } = useSectionInView("Feedback");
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
      slidesPerView: 1,
      loop: true,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: true, // Changed to true to make movement from left to right
      },
      speed: 5000,
      modules: [Autoplay],
      className: "max-w-full",
      breakpoints: {
        // Mobile view (works well as you mentioned)
        0: { slidesPerView: 1 },
        // Tablet view
        640: { slidesPerView: 1 },
        // Small laptop
        768: { slidesPerView: 2 },
        // Large laptop and desktop
        1024: { slidesPerView: 2 },
        // Extra large screens
        1280: { slidesPerView: 3 },
      },
    }),
    []
  );

  const renderTestimonials = useCallback(
    () =>
      feedbackData.testimonials.map((testimonial, index) => (
        <SwiperSlide key={index} className="px-3 py-10">
          <TestimonialCard {...testimonial} />
        </SwiperSlide>
      )),
    []
  );

  return (
    <section className="relative feedback-section max-lg:p-16" id="feedback" ref={ref}>

      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:py-16">
        <motion.div
          ref={animationReference}
          style={{
            scale: scaleProgess,
            opacity: opacityProgess,
          }}
        >
          <p className="font-black mb-6">
            <span className="text-[--orange]">&lt;</span>
            {language === "DE" ? feedbackData.title : feedbackData.title_EN}
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2>
            {language === "DE" ? feedbackData.description : feedbackData.description_EN}
          </h2>
        </motion.div>
      </div>

      <div className="px-4 sm:px-10 md:px-20 lg:px-32 pb-20 min-[1921px]:px-[45rem]">
        <Swiper {...swiperConfig}>
          {renderTestimonials()}
        </Swiper>
      </div>
    </section>
  );
};

export default Feedback;

