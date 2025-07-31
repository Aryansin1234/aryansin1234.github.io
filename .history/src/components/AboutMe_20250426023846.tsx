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
<section className="about-me relative mt-16 py-24 bg-[--blackblue]" id="about-me" ref={ref}>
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
      <p className="text-white mb-6">
        <span className="text-orange">&lt;</span>
        {language === "DE" ? aboutMeData.title : aboutMeData.title_EN}
        <span className="text-orange">/&gt;</span>
      </p>
      <h2 className="text-white text-center break-words max-w-3xl mx-auto">
        {language === "DE" ? aboutMeData.description : aboutMeData.description_EN}
      </h2>
    </motion.div>
    
    {/* Terminal Interface */}
    <div className="max-w-5xl mx-auto rounded-lg overflow-hidden shadow-2xl border border-[--lightblue]">
      {/* Terminal Header */}
      <div className="bg-[--darkblue] p-4 flex items-center">
        <div className="flex gap-2 mr-4">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="text-white font-mono text-sm flex-grow text-center">aryan@portfolio:~/about-me</div>
      </div>
      
      {/* Terminal Content */}
      <div className="bg-[--blackblue] p-6 font-mono text-white">
        <div className="mb-4">
          <span className="text-green-400">aryan@portfolio</span>:<span className="text-blue-400">~/about-me</span>$ <span className="text-orange">cat</span> passions.json
        </div>
        
        <div className="text-[--lightblue] mb-6">
          {`{
  "passions": [`}
        </div>
        
        {paragraphs.map((paragraph, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.3 }}
            viewport={{ once: true }}
            className="mb-6 pl-6"
          >
            <div className="text-[--lightblue]">{`    {`}</div>
            <div className="pl-6">
              <div className="text-[--lightblue]">"title": <span className="text-green-400">"{paragraph.title}"</span>,</div>
              <div className="text-[--lightblue]">"icon": <span className="text-yellow-400">"{paragraph.icon.split('/').pop()}"</span>,</div>
              <div className="text-[--lightblue] whitespace-pre-wrap">"description": <span className="text-green-400">"{paragraph.description}"</span></div>
            </div>
            <div className="text-[--lightblue]">{`    }${index < paragraphs.length - 1 ? ',' : ''}`}</div>
          </motion.div>
        ))}
        
        <div className="text-[--lightblue]">
          {`  ]
}`}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
          viewport={{ once: true }}
          className="mt-6"
        >
          <span className="text-green-400">aryan@portfolio</span>:<span className="text-blue-400">~/about-me</span>$ <span className="inline-block w-3 h-5 bg-white animate-pulse"></span>
        </motion.div>
      </div>
    </div>
  </div>
</section>

    </React.Fragment>
  );
};

export default AboutMe;
