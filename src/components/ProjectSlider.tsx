import bannerBg from "../assets/img/bannerbg.webp";
import React, { useRef, useState } from "react";
import Button from "./Button";
import LiveTicker from "./ParallaxText";
import { Link } from "react-router-dom";
import { FiBookOpen } from "react-icons/fi";
import { projectsData, toastMessages } from "../assets/lib/data";
import { slugify } from "../assets/lib/slug";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCards, Pagination } from "swiper/modules";
import { ToastContainer, toast } from "react-toastify";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { useSectionInView } from "../assets/lib/hooks";
import { useLanguage } from "../context/language-context";
import { motion, useScroll, useTransform } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/pagination";

const ProjectSlider: React.FC = () => {
  const { ref } = useSectionInView("Projects");
  const { language, t } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["1 1", "1.3 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  // 3D tilt state per card
  const [tilts, setTilts] = useState<Record<number, { x: number; y: number }>>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>, index: number) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = ((e.clientY - cy) / (rect.height / 2)) * 6;
    const y = -((e.clientX - cx) / (rect.width / 2)) * 6;
    setTilts((t) => ({ ...t, [index]: { x, y } }));
  };
  const resetTilt = (index: number) => setTilts((t) => ({ ...t, [index]: { x: 0, y: 0 } }));

  const notifyServerRequest = () => {
      toast.info(t({ de: toastMessages.loadingProject.de, en: toastMessages.loadingProject.en, ja: toastMessages.loadingProject.ja }));
  };

  const sharedAutoplay = { delay: 4000, disableOnInteraction: true, pauseOnMouseEnter: true };
  const sharedPagination = { clickable: true };

  return (
    <React.Fragment>
      <section
        className=" skill-banner relative overflow-x-clip h-100% w-full flex flex-col gap-2 "
        id="projects"
        ref={ref}
      >
        <ToastContainer
          className="w-max text-3xl block p-3 "
          position="bottom-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        <div
          className="quote-outer-container bg-[--darkblue] -rotate-3 flex justify-center items-center scale-110 pt-32 pb-32 max-lg:pt-16 max-lg:pb-16 max-lg:-ml-44 max-lg:-mr-44 max-lg:scale-100 "
          style={{
            backgroundImage: `url(${bannerBg})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="title-container flex flex-col gap-6 mb-24 rotate-3 justify-between items-center max-lg:w-[100vw]">
            <motion.div
              ref={animationReference}
              style={{
                scale: scaleProgess,
                opacity: opacityProgess,
                textAlign: "center",
              }}
            >
              <p className="text-[--white] mt-16 mb-6">
                <span className="text-[--orange]">&lt;</span>
                {t({ de: "Projekte", en: "Projects", ja: "プロジェクト" })}
                <span className="text-[--orange]">/&gt;</span>
              </p>
              <h2 className="text-[--white] mb-16">
                {t({ de: "Meine Projekte", en: "My Projects", ja: "私のプロジェクト" })}
              </h2>
            </motion.div>
            <Swiper
              effect={"cards"}
              grabCursor={true}
              modules={[EffectCards, Autoplay, Pagination]}
              className=" w-[60vw] max-lg:hidden min-[1921px]:px-96"
              loop={true}
              autoplay={sharedAutoplay}
              pagination={sharedPagination}
            >
              {projectsData.map((project, index: number) => (
                <SwiperSlide
                  key={index}
                  className="glass-card text-[--white] flex flex-row justify-between rounded-2xl p-20 text-left max-lg:hidden"
                  style={{ perspective: "1000px" }}
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseLeave={() => resetTilt(index)}
                >
                  <div
                    className="w-full flex flex-row justify-between"
                    style={{
                      transform: `rotateX(${tilts[index]?.x ?? 0}deg) rotateY(${tilts[index]?.y ?? 0}deg)`,
                      transition: "transform 0.15s ease-out",
                      willChange: "transform",
                    }}
                  >
                  <div className=" w-[55%] flex flex-col gap-12 justify-between ">
                    <h2>{project.title}</h2>

                    <p className="text-[--text-primary]">
                      {language === "JA" ? (project as any).description_JA ?? project.description_EN : language === "DE" ? project.description : project.description_EN}
                    </p>
                    <div className="technologies">
                      <h3>{t({ de: "Technologien", en: "Technologies", ja: "技術" })}</h3>
                      <div className="grid grid-cols-6 gap-10 p-4">
                        {project.technologies.map(
                          (technology, innerIndex: number) => (
                            <img
                              key={innerIndex}
                              src={technology.icon}
                              alt={`${project.title}-icon`}
                              className="h-[5rem] w-[60%] "
                              data-tooltip-id="my-tooltip"
                              data-tooltip-content={technology.name}
                            />
                          )
                        )}
                      </div>
                    </div>
                    <div className="buttons flex gap-10">
                      <Button
                        label="Live Demo"
                        link={project.deploymenturl}
                        iconSVG={project.deploymenticon}
                        buttoncolor={project.colors.main}
                        iconcolor={project.colors.icon}
                        onClick={notifyServerRequest}
                      />
                      <Button
                        label="Github Repository"
                        link={project.githuburl}
                        iconSVG={project.githubicon}
                        buttoncolor={project.colors.main}
                        iconcolor={project.colors.icon}
                      />
                      <Link to={`/projects/${slugify(project.title)}`}>
                        <Button
                          label={t({ de: "Fallstudie", en: "Case Study", ja: "ケーススタディ" })}
                          iconSVG={FiBookOpen}
                          buttoncolor={project.colors.second}
                          iconcolor={project.colors.icon}
                        />
                      </Link>
                    </div>
                  </div>

                  <div className="right-content relative h-[40rem] overflow-hidden rounded-xl w-[40%] transition-all duration-200 shadow-2xl">
                    <img
                      src={project.image}
                      alt={`${project.title}-project-mockup`}
                      className={`w-full h-auto transition-all duration-[6000ms] transform opacity-100 hover:translate-y-[-50%]
                      `}
                    />
                  </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <Swiper
              direction="horizontal"
              grabCursor={true}
              slidesPerView={1}
              spaceBetween={30}
              pagination={sharedPagination}
              modules={[Autoplay, Pagination]}
              loop={true}
              autoplay={sharedAutoplay}
              className="min-[1024px]:hidden w-[90vw] pb-16"
            >
              {projectsData.map((project, index: number) => (
                <SwiperSlide
                  key={index}
                  className="glass-card flex flex-col gap-10 p-8 rounded-xl"
                >
                  <h2 className="text-[--text-primary]">{project.title}</h2>
                  <div className="relative h-[35vh] overflow-hidden rounded-3xl">
                    <img
                      src={project.image}
                      alt={project.image}
                      className="w-full h-full object-cover mobile-img-scroll"
                    />
                  </div>
                  <div className="buttons flex flex-row gap-4">
                    <div className="flex-1">
                      <Button
                        label="Live Demo"
                        link={project.deploymenturl}
                        iconSVG={project.deploymenticon}
                        buttoncolor={project.colors.main}
                        iconcolor={project.colors.icon}
                        className="!text-xl !py-3 !px-5 !rounded-lg !w-full"
                        onClick={notifyServerRequest}
                      />
                    </div>
                    <div className="flex-1">
                      <Button
                        label="Github"
                        link={project.githuburl}
                        iconSVG={project.githubicon}
                        buttoncolor={project.colors.main}
                        iconcolor={project.colors.icon}
                        className="!text-xl !py-3 !px-5 !rounded-lg !w-full"
                      />
                    </div>
                  </div>
                  <Link to={`/projects/${slugify(project.title)}`} className="w-max">
                    <Button
                      label={t({ de: "Fallstudie", en: "Case Study", ja: "ケーススタディ" })}
                      iconSVG={FiBookOpen}
                      buttoncolor={project.colors.second}
                      iconcolor={project.colors.icon}
                      className="!text-xl !py-3 !px-5 !rounded-lg"
                    />
                  </Link>
                  <p className="text-[--text-primary] text-2xl">
                    {language === "DE"
                      ? project.description
                      : project.description_EN}
                  </p>
                  <div className="technologies">
                    <h3 className="text-[--text-primary]">
                      {language === "DE" ? "Technologien" : "Technologies"}
                    </h3>
                    <div className="grid grid-cols-4 gap-10 p-4">
                      {project.technologies.map(
                        (technology, innerIndex: number) => (
                          <img
                            key={innerIndex}
                            src={technology.icon}
                            alt={`${project.title}-icon`}
                            className="h-[5rem] w-[60%]"
                            data-tooltip-id="my-tooltip"
                            data-tooltip-content={technology.name}
                          />
                        )
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <LiveTicker />
      </section>
      <ReactTooltip
        place="top"
        id="my-tooltip"
        style={{
          fontSize: "1.5rem",
          backgroundColor: "var(--orange)",
        }}
      />
    </React.Fragment>
  );
};

export default ProjectSlider;
