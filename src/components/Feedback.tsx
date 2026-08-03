import React, {useCallback, useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Mousewheel, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { feedbackData } from "../assets/lib/feedbackData";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

// Memoized testimonial card component
const TestimonialCard = React.memo(
  ({ testimonial, testimonial_DE, testimonial_JA, name, linkedinUrl, image }: {
    testimonial: string;
    testimonial_DE: string;
    testimonial_JA: string;
    name: string;
    linkedinUrl: string;
    linkedinLabel: string;
    image: string;
  }) => {
    const { language, t } = useLanguage();

    return (
      <motion.div
        className="bg-[--darkblue] p-6 md:p-8 rounded-2xl w-full h-full mx-auto cursor-grab border-solid border-[0.4rem] border-[--lightblue] hover:border-[--orange] duration-300 transition-all"
        whileHover={{ y: -10 }}
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mt-1">
          <p className="text-white tracking-wider text-xl md:text-2xl">
            "{language === "DE" ? testimonial_DE : language === "JA" ? testimonial_JA : testimonial}"
          </p>
          <div className="mt-7 flex justify-between items-center gap-1">
            <div className="flex-1 flex flex-col">
              <p className="text-white font-medium text-xl">
                <span className="text-[--orange]">@</span> {name}
              </p>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 text-[--lightblue] hover:text-[--orange] transition-colors duration-300 text-lg flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                </svg>
                {t({ en: "Connect on LinkedIn", de: "LinkedIn verbinden", ja: "LinkedInで繋がる" })}
              </a>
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
  const { t } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<any>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const swiperConfig = useMemo(
    () => ({
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: false,
      loop: true,
      loopAdditionalSlides: 5,
      grabCursor: true,
      freeMode: {
        enabled: true,
        sticky: false,
        momentumRatio: 0.6,
        momentumVelocityRatio: 0.8,
      },
      autoplay: {
        delay: 1,
        disableOnInteraction: false,
        reverseDirection: true,
        pauseOnMouseEnter: true,
        waitForTransition: false,
      },
      speed: 8000,
      resistance: true,
      resistanceRatio: 0,
      mousewheel: {
        forceToAxis: true,
        sensitivity: 1,
        releaseOnEdges: false,
      },
      keyboard: {
        enabled: true,
        onlyInViewport: true,
      },
      touchReleaseOnEdges: false,
      modules: [Autoplay, FreeMode, Mousewheel, Keyboard],
      className: "max-w-full",
      breakpoints: {
        // Mobile view
        0: { 
          slidesPerView: 1.2,
          spaceBetween: 15,
        },
        // Tablet view
        640: { 
          slidesPerView: 1.5,
          spaceBetween: 20,
        },
        // Small laptop
        768: { 
          slidesPerView: 2.2,
          spaceBetween: 25,
        },
        // Large laptop and desktop
        1024: { 
          slidesPerView: 2.5,
          spaceBetween: 30,
        },
        // Extra large screens
        1280: { 
          slidesPerView: 3.2,
          spaceBetween: 30,
        },
      },
    }),
    []
  );

  const renderTestimonials = useCallback(() => {
    const slides = feedbackData.testimonials;
    // Triplicate so Swiper has enough clones for seamless infinite loop at any slidesPerView
    return [...slides, ...slides, ...slides].map((testimonial, index) => (
      <SwiperSlide
        key={`testimonial-${index}`}
        className="py-10"
        style={{ width: 'auto', maxWidth: '450px' }}
      >
        <TestimonialCard {...testimonial} />
      </SwiperSlide>
    ));
  }, []);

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
            {t({ de: feedbackData.title, en: feedbackData.title_EN, ja: feedbackData.title_JA })}
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2>
            {t({ de: feedbackData.description, en: feedbackData.description_EN, ja: feedbackData.description_JA })}
          </h2>
        </motion.div>
      </div>

      <div className="px-4 sm:px-10 md:px-20 lg:px-32 pb-20 min-[1921px]:px-[45rem] overflow-hidden">
        <Swiper
          {...swiperConfig}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
          onMouseLeave={() => swiperRef.current?.autoplay?.start()}
        >
          {renderTestimonials()}
        </Swiper>
      </div>
    </section>
  );
};

export default Feedback;

