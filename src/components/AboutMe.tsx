import React, { useRef } from "react";
import mycharacter from "../assets/img/mycharacter.png";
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
  const { language, t } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const onAutoplayTimeLeft = (_s: any, time: number, progress: number) => {
    if (progressCircle.current && progressContent.current) {
      progressCircle.current.style.setProperty("--progress", String(1 - progress));
      progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    }
  };
  const paragraphs =
    language === "JA" ? aboutMeData.paragraphs_JA
    : language === "DE" ? aboutMeData.paragraphs_DE
    : aboutMeData.paragraphs_EN;

  return (
    <React.Fragment>
      <section className="about-me relative mt-16" id="about-me" ref={ref}>
        <div className="title-container flex flex-col gap-6 justify-center items-center p-32 w-1/2 max-lg:w-full max-lg:p-16 max-lg:items-start max-sm:p-8">
          <motion.div
            ref={animationReference}
            style={{ scale: scaleProgess, opacity: opacityProgess, textAlign: "left" }}
          >
            <p className="text-[--black] mb-6">
              <span className="text-orange">&lt;</span>
              {t({ de: aboutMeData.title, en: aboutMeData.title_EN, ja: aboutMeData.title_JA })}
              <span className="text-orange">/&gt;</span>
            </p>
            <h2 className="text-[--black] text-center max-lg:text-left max-sm:text-3xl break-words">
              {t({ de: aboutMeData.description, en: aboutMeData.description_EN, ja: aboutMeData.description_JA })}
            </h2>
          </motion.div>
        </div>

        <div className="flex flex-row justify-center gap-6 items-center pl-32 pr-32 mb-16 max-lg:flex-col max-lg:p-16 min-[1921px]:px-[45rem] min-[1921px]:mb-48">
          <article className="flex justify-center items-center lg:pl-20 max-lg:p-0">
            <img
              src={mycharacter}
              alt="Character illustration"
              className="w-[68rem] max-lg:w-[40rem] max-sm:w-[20rem] object-contain"
            />
          </article>

          <Swiper
            spaceBetween={100}
            centeredSlides={true}
            autoplay={{ delay: 10000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination, Navigation]}
            onAutoplayTimeLeft={onAutoplayTimeLeft}
            className="w-1/2 pt-32 relative z-2 pr-20 pb-32 pl-20 max-lg:w-full max-lg:pt-16 max-lg:pb-16 max-lg:pl-0 max-lg:pr-0 min-[1921px]:w-1/2"
          >
            {paragraphs.map((paragraph, index) => (
              <SwiperSlide
                key={index}
                className="glass-card rounded-2xl p-20 hover:border-orange duration-500 transition-all cursor-grab
                           flex flex-col justify-center items-start gap-24 text-left
                           max-lg:p-10 max-lg:gap-8
                           max-sm:p-6 max-sm:gap-6"
              >
                {/* Icon + Title — always row */}
                <div className="flex flex-row gap-6 items-center justify-start w-full">
                  <img src={paragraph.icon} alt={paragraph.icon} className="w-24 max-sm:w-12 flex-shrink-0" />
                  <h2 className="text-left max-sm:text-2xl">{paragraph.title}</h2>
                </div>

                {/* Divider + Description */}
                <div className="flex flex-row gap-10 w-full">
                  {/* bracket decorators — vertical on all sizes */}
                  <div className="flex flex-col gap-4 items-center justify-between -mt-10 -mb-10 max-sm:mt-0 max-sm:mb-0 max-sm:min-h-[8rem]">
                    <p className="text-[--text-primary] text-3xl max-sm:text-xl">
                      <span className="text-orange">&lt;</span>h3<span className="text-orange">/&gt;</span>
                    </p>
                    <div className="flex justify-center items-center w-1 h-full">
                      <div className="w-[0.5rem] bg-[--lightblue] h-full" />
                    </div>
                    <p className="text-[--text-primary] text-3xl max-sm:text-xl">
                      <span className="text-orange">&lt;</span>h3<span className="text-orange">/&gt;</span>
                    </p>
                  </div>

                  <div className="flex-1">
                    <p className="text-[--text-primary] text-4xl max-sm:text-2xl leading-relaxed">
                      {paragraph.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            <div
              className="autoplay-progress absolute right-0 bottom-0 z-10 flex items-center justify-center font-bold text-orange text-4xl w-24 h-24 max-lg:w-16 max-lg:h-16 max-lg:text-3xl"
              slot="container-end"
            >
              <svg viewBox="0 0 48 48" ref={progressCircle}>
                <circle cx="24" cy="24" r="20" />
              </svg>
              <span ref={progressContent} />
            </div>
          </Swiper>
        </div>
      </section>
    </React.Fragment>
  );
};

export default AboutMe;
