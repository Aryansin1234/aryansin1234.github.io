import React, { useRef } from "react";
import me from "../assets/img/me.webp";
import { aboutMeData } from "../assets/lib/data";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion, useScroll, useTransform } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useSectionInView } from "../assets/lib/hooks";
import { useLanguage } from "../context/language-context";

const AboutMe: React.FC = () => {
  const progressCircle = useRef<SVGSVGElement | null>(null);
  const progressContent = useRef<HTMLSpanElement | null>(null);
  const { ref } = useSectionInView("About me");
  const { language } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const onAutoplayTimeLeft = (_s: any, time: number, progress: number) => {
    if (progressCircle.current && progressContent.current) {
      progressCircle.current.style.setProperty(
        "--progress",
        String(1 - progress)
      );
      progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    }
  };
  const paragraphs =
    language === "DE" ? aboutMeData.paragraphs_DE : aboutMeData.paragraphs_EN;

  return (
    <React.Fragment>
<section className="about-me relative mt-16 py-24 overflow-hidden" id="about-me" ref={ref}>
  {/* Background decoration */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-orange opacity-10 blur-3xl"></div>
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[--lightblue] opacity-10 blur-3xl"></div>
  </div>

  <div className="container mx-auto px-8">
    {/* Section Title */}
    <motion.div
      ref={animationReference}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="text-center mb-20"
    >
      <p className="text-[--black] dark:text-white mb-6">
        <span className="text-orange">&lt;</span>
        {language === "DE" ? aboutMeData.title : aboutMeData.title_EN}
        <span className="text-orange">/&gt;</span>
      </p>
      <h2 className="text-[--black] dark:text-white text-center break-words max-w-3xl mx-auto">
        {language === "DE" ? aboutMeData.description : aboutMeData.description_EN}
      </h2>
    </motion.div>
    
    {/* Hexagon Grid */}
    <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
      {paragraphs.map((paragraph, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
          viewport={{ once: true }}
          whileHover={{ y: -10 }}
          className="w-full md:w-[30%] aspect-square relative"
        >
          {/* Hexagon shape with clip-path */}
          <div className="absolute inset-0 bg-[--darkblue] clip-hexagon border-[3px] border-[--lightblue] hover:border-orange transition-all duration-300"></div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white z-10">
            <img src={paragraph.icon} alt={paragraph.title} className="w-20 h-20 mb-4" />
            <h3 className="text-2xl font-bold mb-3">{paragraph.title}</h3>
            <p className="text-sm overflow-auto max-h-[150px] scrollbar-thin scrollbar-thumb-orange scrollbar-track-transparent">
              {paragraph.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
    
    {/* Add custom CSS for hexagon clip-path */}
    <style jsx>{`
      .clip-hexagon {
        clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
      }
    `}</style>
  </div>
</section>


    </React.Fragment>
  );
};

export default AboutMe;
