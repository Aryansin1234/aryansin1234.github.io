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
  {/* Floating bubbles background */}
  <div className="absolute inset-0 -z-10">
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-gradient-to-br from-[--lightblue]/20 to-orange/20 backdrop-blur-sm"
        style={{
          width: Math.random() * 100 + 50,
          height: Math.random() * 100 + 50,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -30, 0],
          x: [0, Math.random() * 20 - 10, 0],
          scale: [1, Math.random() * 0.2 + 0.9, 1],
        }}
        transition={{
          duration: Math.random() * 5 + 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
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
    
    {/* Passion Bubbles */}
    <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
      {paragraphs.map((paragraph, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.15 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="w-full md:w-[30%] bg-gradient-to-br from-[--darkblue] to-[--blackblue] rounded-3xl overflow-hidden shadow-xl border border-[--lightblue] hover:border-orange transition-all duration-300"
        >
          <div className="p-8">
            {/* Icon and Title */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[--lightblue]/20 to-orange/20 flex items-center justify-center mb-4">
                <img src={paragraph.icon} alt={paragraph.title} className="w-14 h-14" />
              </div>
              <h3 className="text-2xl font-bold text-white">{paragraph.title}</h3>
            </div>
            
            {/* Description */}
            <p className="text-white/90 text-center leading-relaxed">
              {paragraph.description}
            </p>
            
            {/* Interactive element */}
            <div className="mt-6 pt-6 border-t border-[--lightblue]/30 text-center">
              <button className="px-4 py-2 rounded-full bg-[--lightblue]/20 text-white hover:bg-orange/20 transition-colors duration-300">
                <span className="text-orange">&lt;</span> Learn more <span className="text-orange">/&gt;</span>
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

    </React.Fragment>
  );
};

export default AboutMe;
