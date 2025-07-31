import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { aboutMeData } from "../assets/lib/data";
import { useLanguage } from "../context/language-context";
import { useSectionInView } from "../assets/lib/hooks";
import Typewriter from "typewriter-effect";

const AboutMe = () => {
  const { ref } = useSectionInView("About");
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState("profile");
  const [isTyping, setIsTyping] = useState(true);
  const terminalRef = useRef(null);

  const tabs = [
    { id: "profile", label: "profile.json" },
    { id: "experience", label: "experience.js" },
    { id: "education", label: "education.css" },
    { id: "skills", label: "skills.ts" },
  ];

  useEffect(() => {
    // Auto-scroll terminal to bottom when content changes
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [activeTab, isTyping]);

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="font-mono text-sm md:text-base">
            <div className="text-green-400 mb-2">// Personal information</div>
            {isTyping ? (
              <Typewriter
                onInit={(typewriter) => {
                  typewriter
                    .typeString(`{
  "name": "Aryan",
  "title": "${language === "DE" ? aboutMeData.title : aboutMeData.title_EN}",
  "location": "Your Location",
  "bio": "${language === "DE" ? aboutMeData.description : aboutMeData.description_EN}",
  "interests": ["Web Development", "UI/UX Design", "Open Source"]
}`)
                    .callFunction(() => setIsTyping(false))
                    .start();
                }}
                options={{ delay: 20 }}
              />
            ) : (
              <pre>{`{
  "name": "Aryan",
  "title": "${language === "DE" ? aboutMeData.title : aboutMeData.title_EN}",
  "location": "Your Location",
  "bio": "${language === "DE" ? aboutMeData.description : aboutMeData.description_EN}",
  "interests": ["Web Development", "UI/UX Design", "Open Source"]
}`}</pre>
            )}
          </div>
        );
      case "experience":
        return (
          <div className="font-mono text-sm md:text-base">
            <div className="text-yellow-400 mb-2">// Professional experience</div>
            <pre className="text-white">{`
const experience = [
  {
    company: "Company Name",
    position: "Position Title",
    duration: "2021 - Present",
    responsibilities: [
      "Developed responsive web applications",
      "Collaborated with cross-functional teams",
      "Implemented modern frontend technologies"
    ]
  },
  {
    company: "Previous Company",
    position: "Previous Role",
    duration: "2019 - 2021",
    responsibilities: [
      "Built user interfaces with React",
      "Optimized application performance",
      "Mentored junior developers"
    ]
  }
];

export default experience;
            `}</pre>
          </div>
        );
      case "education":
        return (
          <div className="font-mono text-sm md:text-base">
            <div className="text-blue-400 mb-2">/* Educational background */</div>
            <pre className="text-white">{`
.education {
  display: flex;
  flex-direction: column;
}

.degree {
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 0.5rem;
}

.university {
  color: var(--orange);
}

.period {
  font-style: italic;
  opacity: 0.8;
}

/* Degrees */
.education .item:nth-child(1) {
  order: 1;
  content: "Bachelor's in Computer Science";
}

.education .item:nth-child(1)::after {
  content: "University Name, 2015-2019";
}

.education .item:nth-child(2) {
  order: 2;
  content: "Master's in Web Development";
}

.education .item:nth-child(2)::after {
  content: "University Name, 2019-2021";
}
            `}</pre>
          </div>
        );
      case "skills":
        return (
          <div className="font-mono text-sm md:text-base">
            <div className="text-purple-400 mb-2">// Technical skills</div>
            <pre className="text-white">{`
interface Skills {
  languages: string[];
  frameworks: string[];
  tools: string[];
  other: string[];
}

const mySkills: Skills = {
  languages: [
    "JavaScript", 
    "TypeScript", 
    "HTML", 
    "CSS", 
    "Python"
  ],
  frameworks: [
    "React", 
    "Next.js", 
    "Node.js", 
    "Express", 
    "Tailwind CSS"
  ],
  tools: [
    "Git", 
    "VS Code", 
    "Figma", 
    "Docker", 
    "AWS"
  ],
  other: [
    "RESTful APIs", 
    "GraphQL", 
    "Responsive Design", 
    "CI/CD", 
    "Testing"
  ]
};

export default mySkills;
            `}</pre>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="about" ref={ref} className="py-20 relative overflow-hidden">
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
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-[--darkblue] p-6 rounded-xl border border-[--lightblue] h-full">
              <div className="relative mb-6 overflow-hidden rounded-lg aspect-square">
                <img
                  src="/path/to/your/photo.jpg" // Replace with your actual photo path
                  alt="Aryan"
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[--darkblue] to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white font-bold text-2xl">Aryan</div>
                  <div className="text-[--orange]">Full Stack Developer</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[--orange] flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-4 text-white">Your Location</div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[--orange] flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div className="ml-4 text-white">your.email@example.com</div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[--orange] flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <div className="ml-4 text-white">Your Degree</div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">TypeScript</span>
                <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">Node.js</span>
                <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">Next.js</span>
                <span className="px-3 py-1 bg-[--lightblue] text-white rounded-full text-sm">Tailwind</span>
              </div>
            </div>
          </motion.div>

          {/* Right column - Terminal/Code Editor */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-[--lightblue] shadow-xl">
              {/* Editor tabs */}
              <div className="flex bg-[#252526] border-b border-[#3c3c3c]">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`px-4 py-2 text-sm font-mono transition-colors ${
                      activeTab === tab.id
                        ? "bg-[#1e1e1e] text-white border-t-2 border-[--orange]"
                        : "text-gray-400 hover:text-white"
                    }`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsTyping(tab.id === "profile");
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Line numbers and code */}
              <div className="flex">
                <div className="bg-[#1e1e1e] text-gray-500 font-mono text-xs p-4 text-right select-none">
                  {Array.from({ length: 20 }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <div
                  ref={terminalRef}
                  className="p-4 overflow-auto max-h-[500px] w-full"
                >
                  {renderTabContent()}
                </div>
              </div>

              {/* Status bar */}
              <div className="bg-[#007acc] text-white text-xs px-4 py-1 flex justify-between">
                <div>Ln 1, Col 1</div>
                <div>UTF-8</div>
                <div>JavaScript</div>
                <div>Spaces: 2</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[--orange] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-[--lightblue] opacity-5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default AboutMe;
