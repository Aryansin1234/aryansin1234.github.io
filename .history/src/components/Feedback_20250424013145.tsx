import React, { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { feedbackData } from "../assets/lib/data";
import { useTheme } from "../context/theme-context";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import RadialGradient from "./RadialGradient";

// Memoized testimonial card component
const TestimonialCard = React.memo(
  ({ testimonial, name, designation, company, image }: {
    testimonial: string;
    name: string;
    designation: string;
    company: string;
    image: string;
  }) => (
    <motion.div 
      className={`${theme === "light" ? "bg-white/80" : "bg-[--darkblue] p-8"} rounded-2xl max-w-[90%] cursor-grab border-solid border-[0.4rem] border-[--lightblue] hover:border-[--orange] duration-500 transition-all`}
      whileHover={{ y: -10 }}
    >
      <div className="mt-1">
        <p className={`${theme === "light" ? "text-gray-800" : "text-white"} tracking-wider text-xl md:text-2xl`}>
          "{testimonial}"
        </p>
        <div className="mt-7 flex justify-between items-center gap-1">
          <div className="flex-1 flex flex-col">
            <p className={`${theme === "light" ? "text-gray-800" : "text-white"} font-medium text-xl`}>
              <span className="text-[--orange]">@</span> {name}
            </p>
            <p className={`mt-1 ${theme === "light" ? "text-gray-600" : "text-gray-300"} text-lg`}>
              {designation} of {company}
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
  )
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
      slidesPerView: 1,
      loop: true,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: false,
      },
      speed: 5000,
      modules: [Autoplay],
      className: "max-w-full",
      breakpoints: {
        640: { slidesPerView: windowWidth > 1027 ? 2 : 1 },
        768: { slidesPerView: windowWidth > 1027 ? 2 : 1 },
        1024: { slidesPerView: windowWidth > 1027 ? 3 : 2 },
      },
    }),
    [windowWidth]
  );

  const renderTestimonials = useCallback(
    () =>
      feedbackData.testimonials.map((testimonial, index) => (
        <SwiperSlide key={index} className="flex gap-5 py-10">
          <TestimonialCard {...testimonial} />
        </SwiperSlide>
      )),
    []
  );

  return (
    <section className="relative feedback-section" id="feedback" ref={ref}>
      <RadialGradient
        scale="scale-y-[1.8]"
        opacity={theme === "light" ? "opacity-30" : "opacity-30"}
        position="top-[25rem]"
      />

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

      <div className="px-10 md:px-20 lg:px-32 pb-20 min-[1921px]:px-[45rem]">
        <Swiper {...swiperConfig}>
          <div className="flex min-w-max gap-7">
            {renderTestimonials()}
          </div>
        </Swiper>
      </div>
    </section>
  );
};

export default Feedback;

