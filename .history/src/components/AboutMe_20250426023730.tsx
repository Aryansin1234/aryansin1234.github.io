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
<section className="about-me relative mt-16 py-20 bg-gradient-to-b from-[--icewhite] to-transparent dark:from-[--darkblue] dark:to-[--blackblue]" id="about-me" ref={ref}>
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
    
    {/* Timeline Cards */}
    <div className="grid grid-cols-1 gap-16 max-w-5xl mx-auto">
      {paragraphs.map((paragraph, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          viewport={{ once: true }}
          className={`relative ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'} w-full md:w-4/5`}
        >
          {/* Timeline connector */}
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-orange to-[--lightblue] rounded-full"></div>
          
          {/* Card */}
          <div className="ml-8 bg-[--darkblue] text-white rounded-2xl p-8 border-solid border-[0.4rem] border-[--lightblue] hover:border-orange duration-500 transition-all shadow-xl">
            {/* Icon and Title */}
            <div className="flex items-center gap-6 mb-8">
              <div className="bg-[--blackblue] p-4 rounded-full">
                <img src={paragraph.icon} alt={paragraph.title} className="w-16 h-16" />
              </div>
              <h3 className="text-3xl font-bold">{paragraph.title}</h3>
            </div>
            
            {/* Description */}
            <p className="text-xl leading-relaxed">{paragraph.description}</p>
            
            {/* Code snippet decoration */}
            <div className="mt-6 text-sm text-[--lightblue]">
              <code>const passion = '{paragraph.title.toLowerCase().replace(/\s+/g, '_')}';</code>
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
