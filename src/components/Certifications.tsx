"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiAward, FiInfo } from "react-icons/fi";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import { certificationsData, certificationsInfo } from "../assets/lib/certificationsData";
import { getCertificationIcon, CertificationIcons } from "../assets/icons/certificationIcons";

const Certifications = () => {
  const { ref } = useSectionInView("Certifications");
  const { t } = useLanguage();
  const animationReference = useRef<HTMLDivElement>(null);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const toggleExpand = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = (el.firstElementChild as HTMLElement)?.offsetWidth ?? el.clientWidth;
    const gap = 16; // gap-4 = 1rem = 16px
    const index = Math.round(el.scrollLeft / (cardWidth + gap));
    setActiveSlide(index);
  };

  const CardContent = ({ certification, index, isExpanded }: { certification: typeof certificationsData[0], index: number, isExpanded: boolean }) => {
    const IconComponent = certification.iconType
      ? CertificationIcons[certification.iconType as keyof typeof CertificationIcons]
      : getCertificationIcon(certification.issuer);

    return (
      <>
        {/* Gradient background overlay */}
        <div
          className="absolute top-0 left-0 w-full h-full -z-10 transition-opacity duration-500"
          style={{
            background: certification.bgGradient,
            opacity: isExpanded ? 0.2 : 0.05,
          }}
        />


        {/* Top section */}
        <div className="flex justify-between items-start mb-5">
          <h3 className="text-2xl sm:text-3xl font-bold text-white max-w-[70%] leading-snug">
            {certification.title}
          </h3>
          <div
            className="certification-logo w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-500 flex-shrink-0"
            style={{
              background: `radial-gradient(circle at center, ${certification.color}40 0%, transparent 70%)`,
              boxShadow: isExpanded ? `0 0 20px ${certification.color}80` : "none",
            }}
          >
            <IconComponent
              className={`text-4xl transition-all duration-500 ${isExpanded ? "scale-125" : ""}`}
              style={{
                color: certification.color,
                filter: isExpanded ? `drop-shadow(0 0 8px ${certification.color})` : "none",
              }}
            />
          </div>
        </div>

        {/* Issuer */}
        <div className="mb-5 space-y-2">
          <div className="flex items-center gap-2">
            <FiAward className="text-[--orange] text-lg flex-shrink-0" />
            <p className="text-lg sm:text-2xl text-[--orange] font-semibold">{certification.issuer}</p>
          </div>
        </div>

        {/* Description */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="flex items-start gap-2 mb-5">
                <FiInfo className="text-white mt-1 flex-shrink-0 text-lg" />
                <p className="text-white text-base sm:text-xl leading-relaxed">
                  {t({ de: certification.description.de, en: certification.description.en, ja: certification.description.en })}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skills + link */}
        <div className={`mt-${isExpanded ? "4" : "auto"}`}>
          <div className="flex flex-wrap gap-2 mb-4">
            {certification.skills.map((skill, skillIndex) => (
              <span
                key={skillIndex}
                className="px-3 py-1 sm:px-4 sm:py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300"
                style={{
                  backgroundColor: isExpanded ? `${certification.color}30` : "rgba(var(--lightblue-rgb), 0.2)",
                  color: isExpanded ? certification.color : "white",
                  border: isExpanded ? `1px solid ${certification.color}` : "none",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          <a
            href={certification.credentialURL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 text-base sm:text-xl hover:text-[--lightblue] transition-colors duration-300 font-semibold group"
            style={{ color: isExpanded ? certification.color : "var(--orange)" }}
          >
            {t({ de: "Anmeldeinformationen anzeigen", en: "View Credential", ja: "資格を見る" })}
            <FiExternalLink className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        {/* Expand indicator */}
        <div className="absolute bottom-3 right-4 text-white/50 text-xs font-medium">
          {isExpanded ? "Tap to collapse" : "Tap to expand"}
        </div>
      </>
    );
  };

  return (
    <section
      className="relative certifications-section max-lg:p-16 max-sm:px-0 max-sm:pt-12 max-sm:pb-0 overflow-hidden"
      id="certifications"
      ref={ref}
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[--orange] blur-3xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-[--lightblue] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[--orange] blur-3xl opacity-20" />
      </div>

      {/* Title */}
      <div className="title-container flex flex-col justify-center items-center p-32 w-1/2 gap-6 min-[1921px]:px-[55rem] max-lg:p-0 max-lg:w-full max-lg:items-start max-lg:pt-16 max-lg:pb-6 max-sm:px-6 max-sm:pt-8 max-sm:pb-4">
        <motion.div
          ref={animationReference}
          style={{ scale: scaleProgress, opacity: opacityProgress }}
        >
          <p className="font-black mb-6 text-3xl max-sm:text-2xl">
            <span className="text-[--orange]">&lt;</span>
            {t({ de: certificationsInfo.title, en: certificationsInfo.title_EN, ja: certificationsInfo.title_JA })}
            <span className="text-[--orange]">/&gt;</span>
          </p>
          <h2 className="text-6xl font-bold max-sm:text-4xl">
            {t({ de: "Meine Zertifizierungen", en: "My Certifications", ja: "私の資格" })}
          </h2>
          <p className="text-2xl mt-6 cert-desc max-sm:text-lg">
            {t({ de: certificationsInfo.description, en: certificationsInfo.description_EN, ja: certificationsInfo.description_JA })}
          </p>
        </motion.div>
      </div>

      {/* ── DESKTOP: 3-col grid ── */}
      <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-32 lg:px-48 max-lg:px-16 min-[1921px]:px-[45rem]">
        {certificationsData.map((certification, index) => {
          const isExpanded = expandedCard === index;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -5,
                boxShadow: `0 20px 25px -5px rgba(0,0,0,0.2),0 10px 10px -5px rgba(0,0,0,0.1),0 0 15px ${certification.color}40`,
              }}
              onClick={() => toggleExpand(index)}
              className={`certification-card bg-[--darkblue] p-10 rounded-2xl border-solid border-[0.4rem] ${isExpanded ? "" : "hover:border-[--orange]"} duration-500 transition-all shadow-lg flex flex-col h-full cursor-pointer relative overflow-hidden ${isExpanded ? "z-10 scale-[1.02]" : ""}`}
              style={{ borderColor: isExpanded ? certification.color : "" }}
            >
              <CardContent certification={certification} index={index} isExpanded={isExpanded} />
            </motion.div>
          );
        })}
      </div>

      {/* ── MOBILE: snap-scroll carousel ── */}
      <div className="sm:hidden">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex overflow-x-auto gap-4 px-6 pb-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
        >
          {certificationsData.map((certification, index) => {
            const isExpanded = expandedCard === index;
            return (
              <div
                key={index}
                onClick={() => toggleExpand(index)}
                className={`flex-shrink-0 w-[82vw] bg-[--darkblue] p-6 rounded-2xl border-solid border-[0.4rem] snap-center duration-500 transition-all shadow-lg flex flex-col cursor-pointer relative overflow-hidden ${isExpanded ? "scale-[1.02]" : ""}`}
                style={{ borderColor: isExpanded ? certification.color : "transparent" }}
              >
                <CardContent certification={certification} index={index} isExpanded={isExpanded} />
              </div>
            );
          })}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 pb-8">
          {certificationsData.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const el = carouselRef.current;
                if (!el) return;
                const cardWidth = (el.firstElementChild as HTMLElement)?.offsetWidth ?? el.clientWidth;
                const gap = 16;
                el.scrollTo({ left: i * (cardWidth + gap), behavior: "smooth" });
                setActiveSlide(i);
              }}
              className="rounded-full transition-all duration-300"
              style={{
                width: activeSlide === i ? "1.5rem" : "0.5rem",
                height: "0.5rem",
                backgroundColor: activeSlide === i ? "var(--orange)" : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="flex justify-center mt-20 max-sm:mt-4 max-sm:pb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 text-[--orange] font-semibold cert-continuous-label"
        >
          <span className="w-24 h-[2px] bg-[--orange] cert-continuous-line" />
          <span className="text-xl max-sm:text-base">
            {t({ de: "Kontinuierliches Lernen", en: "Continuous Learning", ja: "継続的な学習" })}
          </span>
          <span className="w-24 h-[2px] bg-[--orange] cert-continuous-line" />
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
