import React, { useState } from "react";
import { motion } from "framer-motion";
import { aboutMeData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";

// Radar chart component
const RadarChart = ({ skills }) => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const centerX = 150;
  const centerY = 150;
  const radius = 120;
  
  // Calculate positions for each skill point
  const getCoordinates = (index, total, radius) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    return { x, y };
  };
  
  // Create the polygon points for the skill levels
  const createPolygonPoints = () => {
    return skills
      .map((skill, i) => {
        const { x, y } = getCoordinates(
          i,
          skills.length,
          (radius * skill.level) / 100
        );
        return `${x},${y}`;
      })
      .join(" ");
  };
  
  return (
    <div className="w-full max-w-md mx-auto">
      <svg viewBox="0 0 300 300" className="w-full">
        {/* Background circles */}
        {[20, 40, 60, 80, 100].map((level) => (
          <circle
            key={level}
            cx={centerX}
            cy={centerY}
            r={(radius * level) / 100}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
          />
        ))}
        
        {/* Axis lines */}
        {skills.map((_, i) => {
          const { x, y } = getCoordinates(i, skills.length, radius);
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={x}
              y2={y}
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="1"
            />
          );
        })}
        
        {/* Skill level polygon */}
        <motion.polygon
          points={createPolygonPoints()}
          fill="rgba(255, 126, 0, 0.2)"
          stroke="var(--orange)"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        
        {/* Skill points */}
        {skills.map((skill, i) => {
          const { x, y } = getCoordinates(
            i,
            skills.length,
            (radius * skill.level) / 100
          );
          const isHovered = hoveredSkill === i;
          
          return (
            <g key={i}>
              <motion.circle
                cx={x}
                cy={y}
                r={isHovered ? 8 : 6}
                fill="var(--orange)"
                stroke="#fff"
                strokeWidth="2"
                onMouseEnter={() => setHoveredSkill(i)}
                onMouseLeave={() => setHoveredSkill(null)}
                whileHover={{ scale: 1.2 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              />
              
              {/* Skill labels */}
              <text
                x={getCoordinates(i, skills.length, radius + 20).x}
                y={getCoordinates(i, skills.length, radius + 20).y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={isHovered ? "var(--orange)" : "white"}
                fontSize="12"
                fontWeight={isHovered ? "bold" : "normal"}
              >
                {skill.name}
              </text>
              
              {/* Skill level indicator (only show on hover) */}
              {isHovered && (
                <text
                  x={x}
                  y={y - 15}
                  textAnchor="middle"
                  fill="white"
                  fontSize="10"
                  fontWeight="bold"
                  className="bg-[--darkblue] px-1"
                >
                  {skill.level}%
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const AboutMe = () => {
  const { ref } = useSectionInView("About");
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("about");
  
  const skills = [
    { name: "React", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "UI/UX", level: 75 },
    { name: "Next.js", level: 85 },
    { name: "Tailwind", level: 90 },
    { name: "MongoDB", level: 70 },
    { name: "GraphQL", level: 65 },
  ];
  
  const tabs = [
    { id: "about", label: "About Me" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
  ];
  
  return (
    <section id="about" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/path/to/grid-pattern.svg')] opacity-5"></div>
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-[--orange] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[--lightblue] opacity-5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-[--orange]">&lt;</span>
            {language === "DE" ? aboutMeData.title : aboutMeData.title_EN}
            <span className="text-[--orange]">/&gt;</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left column - Photo and brief intro */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-[--darkblue] rounded-xl overflow-hidden border border-[--lightblue] h-full">
              <div className="relative h-64">
                <img
                  src="/path/to/your/photo.jpg" // Replace with your actual photo path
                  alt="Aryan"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[--darkblue] to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <h3 className="text-2xl font-bold text-white">Aryan</h3>
                  <p className="text-[--orange]">Full Stack Developer</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">React</span>
                  <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">TypeScript</span>
                  <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">Node.js</span>
                  <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">Next.js</span>
                </div>
                
                <p className="text-gray-300 mb-6">
                  {language === "DE"
                    ? aboutMeData.description.substring(0, 150) + "..."
                    : aboutMeData.description_EN.substring(0, 150) + "..."}
                </p>
                
                <div className="flex gap-4">
                  <a
                    href="#contact"
                    className="px-4 py-2 bg-[--orange] text-white rounded-lg hover:bg-opacity-80 transition-colors"
                  >
                    Contact Me
                  </a>
                  <a
                    href="/resume.pdf"
                    className="px-4 py-2 bg-transparent border border-[--orange] text-[--orange] rounded-lg hover:bg-[--orange] hover:bg-opacity-10 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Resume
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right column - Tabs with content */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-[--darkblue] rounded-xl border border-[--lightblue] overflow-hidden">
              <div className="flex border-b border-[--lightblue]">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`px-4 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "text-[--orange] border-b-2 border-[--orange]"
                        : "text-gray-400 hover:text-white"
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              
              <div className="p-6">
                {activeTab === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-4">About Me</h3>
                    <p className="text-gray-300 mb-4">
                      {language === "DE"
                        ? aboutMeData.description
                        : aboutMeData.description_EN}
                    </p>
                    <p className="text-gray-300">
                      I'm passionate about creating clean, efficient, and user-friendly web applications. With a strong foundation in both frontend and backend technologies, I enjoy tackling complex problems and turning ideas into reality.
                    </p>
                  </motion.div>
                )}
                
                {activeTab === "skills" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-6">Skills Radar</h3>
                    <RadarChart skills={skills} />
                  </motion.div>
                )}
                
                {activeTab === "experience" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-4">Work Experience</h3>
                    
                    <div className="space-y-6">
                      <div className="border-l-2 border-[--orange] pl-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-white font-bold">Senior Developer</h4>
                          <span className="text-gray-400 text-sm">2021 - Present</span>
                        </div>
                        <p className="text-[--orange]">Company Name</p>
                        <p className="text-gray-300 mt-2">
                          Led development of key features, mentored junior developers, and optimized application performance.
                        </p>
                      </div>
                      
                      <div className="border-l-2 border-[--lightblue] pl-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-white font-bold">Frontend Developer</h4>
                          <span className="text-gray-400 text-sm">2019 - 2021</span>
                        </div>
                        <p className="text-[--orange]">Previous Company</p>
                        <p className="text-gray-300 mt-2">
                          Built responsive user interfaces, implemented state management, and collaborated with design team.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                {activeTab === "education" && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-4">Education</h3>
                    
                    <div className="space-y-6">
                      <div className="border-l-2 border-[--orange] pl-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-white font-bold">Master's in Web Development</h4>
                          <span className="text-gray-400 text-sm">2019 - 2021</span>
                        </div>
                        <p className="text-[--orange]">University Name</p>
                        <p className="text-gray-300 mt-2">
                          Specialized in modern web technologies and user experience design.
                        </p>
                      </div>
                      
                      <div className="border-l-2 border-[--lightblue] pl-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-white font-bold">Bachelor's in Computer Science</h4>
                          <span className="text-gray-400 text-sm">2015 - 2019</span>
                        </div>
                        <p className="text-[--orange]">University Name</p>
                        <p className="text-gray-300 mt-2">
                          Studied algorithms, data structures, and software engineering principles.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
