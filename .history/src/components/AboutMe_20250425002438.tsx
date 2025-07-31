import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { aboutMeData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

const AboutMe = () => {
  const { ref } = useSectionInView("About");
  const { language } = useLanguage();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [200, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const timelineEvents = [
    {
      year: "2019",
      title: "Started Coding Journey",
      description: "Began learning web development fundamentals",
      icon: "🚀",
    },
    {
      year: "2020",
      title: "First Professional Role",
      description: "Joined as a junior developer at Company Name",
      icon: "💼",
    },
    {
      year: "2021",
      title: "Advanced to Senior Position",
      description: "Promoted to senior developer role",
      icon: "📈",
    },
    {
      year: "2022",
      title: "Started Freelancing",
      description: "Began taking on independent client projects",
      icon: "🌐",
    },
    {
      year: "Present",
      title: "Current Focus",
      description: "Working on cutting-edge web technologies",
      icon: "⚡",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 relative overflow-hidden min-h-screen"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[--orange] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-[--lightblue] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[--orange] opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-[--orange]">&lt;</span>
            {language === "DE" ? aboutMeData.title : aboutMeData.title_EN}
            <span className="text-[--orange]">/&gt;</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Photo and brief intro with parallax */}
          <motion.div style={{ y: y1, opacity }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[--orange] to-[--lightblue] opacity-20 blur-lg rounded-lg"></div>
              <div className="relative bg-[--darkblue] p-6 rounded-xl border border-[--lightblue] overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[--orange] opacity-10 rounded-full translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-[--lightblue] opacity-10 rounded-full -translate-x-20 translate-y-20"></div>

                <div className="relative z-10">
                  <div className="w-48 h-48 mx-auto mb-6 relative">
                    <div className="absolute inset-0 bg-[--orange] opacity-20 rounded-full animate-pulse"></div>
                    <img
                      src="/path/to/your/photo.jpg" // Replace with your actual photo path
                      alt="Aryan"
                      className="w-full h-full object-cover rounded-full border-4 border-[--orange] relative z-10"
                    />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 text-center">
                    Aryan
                  </h3>
                  <p className="text-xl text-[--orange] mb-6 text-center">
                    Full Stack Developer
                  </p>

                  <p className="text-gray-300 mb-6">
                    {language === "DE"
                      ? aboutMeData.description
                      : aboutMeData.description_EN}
                  </p>

                  <div className="flex justify-center gap-4">
                    <a
                      href="#contact"
                      className="px-6 py-2 bg-[--orange] text-white rounded-full hover:bg-opacity-80 transition-colors"
                    >
                      Contact Me
                    </a>
                    <a
                      href="/resume.pdf"
                      className="px-6 py-2 bg-transparent border border-[--orange] text-[--orange] rounded-full hover:bg-[--orange] hover:bg-opacity-10 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Resume
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - Timeline */}
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[--orange] via-[--lightblue] to-transparent transform -translate-x-1/2"></div>

            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                className="relative mb-12 last:mb-0"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ y: index % 2 === 0 ? y2 : y3 }}
              >
                <div
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"
                    }`}
                  >
                    <div className="text-[--orange] text-sm font-mono mb-1">
                      {event.year}
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-300">{event.description}</p>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[--darkblue] border-4 border-[--orange] flex items-center justify-center text-xl z-10">
                      {event.icon}
                    </div>
                  </div>

                  <div className="w-1/2"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            <span className="text-[--orange]">&lt;</span>
            My Skills
            <span className="text-[--orange]">/&gt;</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "JavaScript",
              "TypeScript",
              "React",
              "Node.js",
              "Next.js",
              "Tailwind CSS",
              "MongoDB",
              "GraphQL",
            ].map((skill, index) => (
              <motion.div
                key={skill}
                className="bg-[--darkblue] rounded-lg p-4 border border-[--lightblue] text-center"
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="text-[--orange] text-3xl mb-2">
                  {/* You can replace these with actual icons */}
                  {index % 4 === 0 && "⚛️"}
                  {index % 4 === 1 && "🔷"}
                  {index % 4 === 2 && "📱"}
                  {index % 4 === 3 && "🔧"}
                </div>
                <div className="text-white font-medium">{skill}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
