import figmaicon from "../../assets/icons/figmaicon.svg";
import htmlicon from "../../assets/icons/htmlicon.svg";
import cssicon from "../../assets/icons/cssicon.svg";
import javascripticon from "../../assets/icons/javascripticon.svg";
import reacticon from "../../assets/icons/reacticon.svg";
import nodejsicon from "../../assets/icons/nodejsicon.svg";
import mongodbicon from "../../assets/icons/mongoicon.svg";
import trelloicon from "../../assets/icons/trelloicon.svg";
import axiosicon from "../../assets/icons/axiosicon.svg";
import spotifyicon from "../../assets/icons/spotifyicon.svg";
import rendericon from "../../assets/icons/rendericon.svg";
import jwticon from "../../assets/icons/jwticon.svg";
import neurodetectimage from "../../assets/img/neurodetect.webp";
import instorMockup from "../../assets/img/instor_mockup.webp";
import silentmoonMockup from "../../assets/img/silentmoon_mockup.webp";
import profilepicture from "../img/profile.jpg";
import caricon from "../../assets/icons/car-icon.svg";
import travelicon from "../../assets/icons/travel-icon.svg";
import hardwareicon from "../../assets/icons/hardware-icon.svg";
import expressiconwhite from "../../assets/icons/expressiconwhite.svg";
import pythonicon from "../../assets/icons/pythonicon.svg";
import linuxicon from "../../assets/icons/linuxicon.svg";
import giticon from "../../assets/icons/giticon.svg";
import githubicon from "../../assets/icons/githubicon.svg";
import githubiconwhite from "../../assets/icons/githubiconwhite.svg";
import grafanaicon from "../../assets/icons/grafanaicon.svg";
import vscodeicon from "../../assets/icons/vscodeicon.svg";
import awsicon from "../../assets/icons/awsicon.svg";
import dockericon from "../../assets/icons/dockericon.svg";
import k8icon from "../../assets/icons/k8icon.svg";
import argocdicon from "../../assets/icons/argocdicon.svg"
import javaicon from "../../assets/icons/javaicon.svg"
import terraformicon from "../../assets/icons/terraformicon.svg";
import ansibleicon from "../../assets/icons/ansibleicon.svg"; 
import ansibleiconwhite from "../../assets/icons/ansibleiconwhite.svg";
import Prometheusicon from "../../assets/icons/Prometheusicon.svg";
import vaulticon from "../../assets/icons/vaulticon.svg";
import vaultlighticon from "../../assets/icons/vaultlighticon.svg";
import pulumiicon from "../../assets/icons/pulumi-on-white.svg"
import bashicon from "../../assets/icons/bashicon.svg";
import golangicon from "../../assets/icons/golangicon.svg";
import awsiconwhite from "../../assets/icons/awsiconwhite.svg";
import redisicon from "../../assets/icons/redisicon.svg";
import mysqlicon from "../../assets/icons/mysqlicon.svg";
import jenkinsicon from "../../assets/icons/jenkins1icon.svg";

import { GoHome, GoPerson, GoMail, GoStack, GoProject, GoBriefcase, GoStar } from "react-icons/go";
import { FiAward } from "react-icons/fi";
import { FiGithub, FiLink, FiLinkedin, FiMail, FiFileText } from "react-icons/fi";
import Imprint from "../../components/Imprint";
import Privacy from "../../components/Privacy";
import { color } from "framer-motion";

export const headerIntroData = {
  title: {
    de: "Hi, ich bin Aryan",
    en: "Hi, I'm Aryan",
  },
  subtitle: {
    de: "DevOps Enthusiast",
    en: "DevOps Enthusiast",
  },
  description: {
    de: "Ich bin Aryan Singh, ein DevOps- und Cloud-Enthusiast mit Leidenschaft für Automatisierung, skalierbare Systeme und die Optimierung von Arbeitsabläufen. Mit einer soliden Grundlage in Python, AWS und CI/CD strebe ich danach, Innovation voranzutreiben und leistungsstarke Infrastrukturen aufzubauen. Lassen Sie uns zusammenarbeiten, um widerstandsfähige, effiziente digitale Lösungen für die Zukunft zu schaffen!",
    en: "I'm Aryan Singh, a DevOps and cloud enthusiast passionate about automation, scalable systems, and optimizing workflows. With a solid foundation in Python, AWS, and CI/CD, I aim to drive innovation and build high-performance infrastructures. Let's collaborate to create resilient, efficient digital solutions for the future!",
  },
  buttons: [
    {
      name: "Contact",
      label: {
        de: "Kontaktiere mich",
        en: "Contact me",
      },
      icon: FiMail,
      color: "main-btn",
    },
    {
      name: "Resume",
      label: {
        de: "Mein Lebenslauf",
        en: "My Resume",
      },
      icon: FiFileText,
      color: "secondary-btn",
    },
  ],
  profilepicture: profilepicture,
} as const;

export const projectsData = [
  {
    title: "Neuro Detect",
    description:
      "Eine Rezepte App, die wir als Team mit React und der MealDB API gebaut haben. Ich war der Front-End Entwickler und habe Features wie Voice Search oder Print to PDF programmiert. Das Design wurde mit Figma erstellt. Die Website ist responsive und mobile-optimiert.",
    description_EN:
      "Developed a Dockerized Flask application for brain tumor detection using EfficientNetB3 and deployed it on a cloud platform with Kubernetes for scalable container management. Automated infrastructure provisioning with Terraform and set up a Jenkins CI/CD pipeline for seamless deployment.",
    technologies: [
      { name: "Html", icon: htmlicon },
      { name: "CSS", icon: cssicon },
      { name: "JavaScript", icon: javascripticon },
      { name: "Bash", icon: bashicon},
      { name: "AWS", icon: awsiconwhite },
      { name: "Terraform", icon: terraformicon },
      { name: "Jenkins", icon: jenkinsicon },
      { name: "Docker", icon: dockericon },
      { name: "Python", icon: pythonicon },
    ],
    image: neurodetectimage,
    deploymenturl: "https://neurodetect.devopsjourney.tech/",
    githuburl: "https://github.com/Aryansin1234/Brain-Tumor-Detection-Application",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#70B9BE",
    },
  },
  {
    title: "Silentmoon",
    description:
      "Eine Yoga und Meditations App, die wir als Team mit React, MongoDB, Express und Node.js gebaut haben. Meine Aufgabe als Gitmaster und Backend Entwickler bestand darin, das Backend mit Anbindung anhand einer Restful API zu programmieren und die Datenbank in MongoDB zu modellieren.",
    description_EN:
      "A yoga and meditation app that we built as a team with React, MongoDB, Express and Node.js. My task as a gitmaster and backend developer was to program the backend with connection using a restful API and to model the database in MongoDB.",
    technologies: [
      { name: "Html", icon: htmlicon },
      { name: "CSS", icon: cssicon },
      { name: "JavaScript", icon: javascripticon },
      { name: "Spotify Api", icon: spotifyicon },
      { name: "React", icon: reacticon },
      { name: "JWT & Bcrypt", icon: jwticon },
      { name: "Axios", icon: axiosicon },
      { name: "MongoDB", icon: mongodbicon },
      { name: "Express", icon: expressiconwhite },
      { name: "Node.js", icon: nodejsicon },
      { name: "Figma", icon: figmaicon },
      { name: "Render", icon: rendericon },
    ],
    image: silentmoonMockup,
    deploymenturl: "https://silentmoon-grpw.onrender.com/",
    githuburl:
      "https://github.com/AlpayC/Fullstack_Abschlussprojekt_SilentMoon",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#FFD5BD",
    },
  },
  {
    title: "Furniture Organizer",
    description:
      "Eine Möbel-Organizer App, die wir als Duo-Team mit React, MongoDB, Express und Node.js programmiert haben. Als Gitmaster habe ich die Verknüpfung des Frontends mit dem Backend und die Datenbankmodellierung übernommen. Die App ist responsive und mobile-optimiert.",
    description_EN:
      "A furniture organizer app that we programmed as a duo team with React, MongoDB, Express and Node.js. As a gitmaster, I took over the connection of the frontend to the backend and the database modeling. The app is responsive and mobile-optimized.",
    technologies: [
      { name: "Html", icon: htmlicon },
      { name: "CSS", icon: cssicon },
      { name: "JavaScript", icon: javascripticon },
      { name: "React", icon: reacticon },
      { name: "JWT & Bcrypt", icon: jwticon },
      { name: "Axios", icon: axiosicon },
      { name: "MongoDB", icon: mongodbicon },
      { name: "Express", icon: expressiconwhite },
      { name: "Node.js", icon: nodejsicon },
      { name: "Figma", icon: figmaicon },
      { name: "Render", icon: rendericon },
      { name: "Trello", icon: trelloicon },
    ],
    image: instorMockup,
    deploymenturl: "https://mern-haushaltsbuch.onrender.com/",
    githuburl: "https://github.com/AlpayC/Furniture_MERN",
    githubicon: FiGithub,
    deploymenticon: FiLink,
    colors: {
      main: "main-btn",
      second: "secondary-btn",
      icon: "white",
      projectcolor: "#E3964A",
    },
  },
] as const;

export const liveTickerData = {
  content: {
    de: "Weitere Projekte auf Github",
    en: "More Projects on Github",
  },
} as const;

export const skillsDataWeb = [
  {
    skillsTitle: "DevOps Stack",
    skills: [
      {
        title: "AWS",
        hash: "#AWS",
        icon: [awsicon, awsiconwhite],
        color: ["#387EB8", "#FFFFFF"],
      },
      {
        title: "Terraform",
        hash: "#Terraform",
        icon: terraformicon,
        color: "#6042EA",
      },
      {
        title: "Pulumi",
        hash: "#Pulumi",
        icon: pulumiicon,
        color: "#6025EA",
      },
      {
        title: "Vault",
        hash: "#Vault",
        icon: [vaulticon,vaultlighticon],
        color: ["#000000","#ffd814"],
      },
      {
        title: "Docker",
        hash: "#Docker",
        icon: dockericon,
        color: "#1572B6",
      },
      {
        title: "Kubernetes",
        hash: "#Kubernetes",
        icon: k8icon,
        color: "#326CE5",
      },
      {
        title: "Argo CD",
        hash: "#ArgoCD",
        icon: argocdicon,
        color: "#E52E2E",
      },
      {
        title: "Grafana",
        hash: "#Grafana",
        icon: grafanaicon,
        color: "#F9C800",
      },
      {
        title: "Jenkins",
        hash: "#Jenkins",
        icon: jenkinsicon,
        color: "#D24939",
      },
      // {title: "Prometheus",hash: "#Prometheus",icon: Prometheusicon,color: "#E64A19",},
      {
        title: "Linux",
        hash: "#Linux",
        icon: linuxicon,
        color: "#F9C800",
      },
      {
        title: "Ansible",
        hash: "#Ansible",
        icon: [ansibleicon, ansibleiconwhite],
        color: ["#000000", "#FFFFFF"],
      },
      {
        title: "Bash",
        hash: "#Bash",
        icon: bashicon,
        color: "#4FC08D",
      },
      {
        title: "Python",
        hash: "#Python",
        icon: pythonicon,
        color: "#387EB8",
      },
      {
        title: "Golang",
        hash: "#Golang",
        icon: golangicon,
        color: "#00ADD8"
      },
      {
        title: "Java",
        hash: "#Java",
        icon: javaicon,
        color: "#F44336"
      },
    ],
  },
] as const;

export const skillsDataDesign = [
  {
    skillsTitle: "Databases",
    skills: [
      { title: "Mysql",
        hash: "#Mysql",
        icon: mysqlicon,
        color: "#E48E00"
      },
      {
        title: "MongoDB",
        hash: "#MongoDB",
        icon: mongodbicon,
        color: "#4FC08D",
      },
      { title: "Redis",
        hash: "#Redis",
        icon: redisicon,
        color: "#b71c1c"
      },
    ],
  },
] as const;

export const skillsDataCMS = [
  {
    skillsTitle: "DevTools",
    skills: [
      {
        title: "Git",
        hash: "#Git",
        icon: giticon,
        color: "#F34F29",
      },
      {
        title: "GitHub",
        hash: "#GitHub",
        icon: [githubicon, githubiconwhite],
        color: ["#181717", "#FFFFFF"],
      },

      {
        title: "VSCode",
        hash: "#VSCode",
        icon: vscodeicon,
        color: "#007ACC",
      },
    ],
  },
] as const;


export const navLinks = [
  { de: "Startseite", en: "Home", hash: "#home", icon: GoHome },
  { de: "Fähigkeiten", en: "Skills", hash: "#skills", icon: GoStack },
  { de: "Projekte", en: "Projects", hash: "#projects", icon: GoProject },
  { de: "Über mich", en: "About me", hash: "#about-me", icon: GoPerson },
  { de: "Erfahrung", en: "Experience", hash: "#experience", icon: GoBriefcase },
  { de: "Zertifikate", en: "Certifications", hash: "#certifications", icon: FiAward },
  // { de: "Rückmeldung", en: "Feedback", hash: "#feedback", icon: GoStar },
  { de: "Kontakt", en: "Contact", hash: "#contact", icon: GoMail },
] as const;

export const FooterLinks = [
  { de: "Impressum", en: "Imprint", hash: "#imprint", data: <Imprint /> },
  { de: "Datenschutz", en: "Privacy", hash: "#privacy", data: <Privacy /> },
] as const;

export const sideBarRightMail = {
  link: "mailto:aryansin2468@gmail.com",
  text: "myemail@com",
} as const;

export const sideBarLeftSocials = [
  {
    link: "https://www.linkedin.com/in/aryansingh1312",
    icon: FiLinkedin,
    altimgname: "linkedin",
  },
  {
    link: "https://github.com/Aryansin1234",
    icon: FiGithub,
    altimgname: "github",
  },
  {
    link: "mailto:aryansin2468@gmail.com",
    icon: FiMail,
    altimgname: "mail",
  },
] as const;

export const quotesData = [
  {
    de: '"Es ist überhaupt nicht wichtig, es beim ersten Mal richtig zu machen. Es ist entscheidend, es beim letzten Mal richtig zu machen."',
    en: `"It's not at all important to get it right the first time. It's vitally important to get it right the last time."`,
    author: "Andrew Hunt",
  },
  {
    de: '"Cloud erhebt, DevOps beschleunigt. Zusammen transformieren sie."',
    en: `"Cloud elevates, DevOps accelerates. Together, they transform."`,
  },
] as const;

// Re-export from feedbackData.tsx
export { feedbackData } from "./feedbackData";

export const techStackData = {
  title: "Fähigkeiten",
  title_EN: "Skills",
  description: "Meine technischen Fähigkeiten",
  description_EN: "My technical skills"
};

export const experienceData = {
  title: "Erfahrung",
  title_EN: "Experience",
  description: "Meine Berufserfahrung",
  description_EN: "My Professional Experience"
};

export const aboutMeData = {
  title: "Über mich",
  title_EN: "About me",
  description: "Ein paar Codeschnippsel über mich",
  description_EN: "A few code snippets about me",
  paragraphs_DE: [
    {
      title: "Meine Freizeit-Leidenschaften",
      description:
        "Wenn ich nicht code, verbringe ich meine Zeit gerne mit Musik hören, Gaming, Reisen und dem Erkunden neuer Technologien. Diese vielfältigen Interessen halten meinen Geist frisch und inspiriert für neue kreative Lösungen.",
      icon: caricon,
    },
    {
      title: "Meine technologischen Ziele",
      description:
        "Mein Lebensziel ist es, in der Technologiebranche stets auf dem neuesten Stand zu bleiben – sei es in DevOps, KI, Sicherheit oder Cloud-Computing. Ich strebe danach, mich kontinuierlich mit Themen zu beschäftigen, die meine Begeisterung und Motivation fördern.",
      icon: hardwareicon,
    },
    {
      title: "Kontinuierliches Lernen als Lebensprinzip",
      description:
        "Ich glaube fest daran, dass Wachstum durch ständiges Lernen entsteht. Jeden Tag widme ich Zeit dem Erwerb neuer Fähigkeiten oder der Vertiefung bestehender Kenntnisse. Diese Lernreise ist nicht nur beruflich wertvoll, sondern bereichert auch mein persönliches Leben.",
      icon: travelicon,
    },
  ],
  paragraphs_EN: [
    {
      title: "My Leisure Passions",
      description:
        "When I'm not coding, I love listening to music, gaming, traveling, and learning about emerging technologies and curious stuff. These diverse interests keep my mind fresh and inspired for new creative solutions.",
      icon: caricon,
    },
    {
      title: "My Tech Goals",
      description:
        "My goal in life is to keep myself updated in the tech field, whether in DevOps, AI, Security, or Cloud. I want to keep engaging myself in areas that drive my willingness and motivation.",
      icon: hardwareicon,
    },
    {
      title: "Continuous Learning as a Life Principle",
      description:
        "I firmly believe that growth comes through constant learning. Each day, I dedicate time to acquiring new skills or deepening existing knowledge. This journey of learning is not only valuable professionally but enriches my personal life as well.",
      icon: travelicon,
    },
  ],
};


export const contactData = {
  title: {
    de: "Kontakt",
    en: "Contact",
  },
  description: {
    de: "Schreib mir eine Nachricht und ich melde mich bei dir.",
    en: "Write me a message and I will get back to you.",
  },
  inputfields: [
    {
      name: "user_name",
      placeholder: {
        de: "Dein Name",
        en: "Your Name",
      },
      type: "text",
      validation: {
        de: "Bitte gebe deinen Namen ein",
        en: "Please fill in your name",
      },
      pattern: "{2}",
    },
    {
      name: "user_email",
      placeholder: {
        de: "Deine E-Mail Adresse",
        en: "Your E-Mail",
      },
      type: "email",
      validation: {
        de: "Bitte gebe deine Email ein",
        en: "Please fill in your email",
      },
      pattern: "[@]{4}",
    },
    {
      name: "subject",
      placeholder: {
        de: "Deine Betreff",
        en: "Your Subject",
      },
      type: "text",
      validation: {
        de: "Bitte gebe einen Betreff ein",
        en: "Please fill in your subject",
      },
      pattern: "{10}",
    },
  ],
  textarea: {
    placeholder: {
      de: "Deine Nachricht",
      en: "Your Message",
    },
    name: "message",
    rows: 10,
    validation: {
      de: "Bitte gebe deine Nachricht ein",
      en: "Please fill in your message",
    },
    pattern: "{10}",
  },
  button: {
    value: {
      de: "Absenden",
      en: "Send",
    },
  },
  icon: FiMail,
  iconcolor: "#FFFFFF",
  colors: {
    main: "main-btn",
    second: "secondary-btn",
    icon: "white",
  },
  privacyOptIn: {
    checkbox: {
      de: "Ich stimme zu, dass Alpay meine personenbezogenen Daten (Name und E-Mail-Adresse) verwenden darf, um mit mir Kontakt aufzunehmen.",
      en: "I agree that Aryan may use my personal data (name and e-mail address) to contact me.",
    },
    description: {
      de: "Durch Übermittlung dieser Anfrage bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben",
      en: "By submitting this request, you acknowledge that you have read the Private Policy",
    },
  },
} as const;

export const toastMessages = {
  loadingProject: {
    de: "🦄 Die Live Demo wird gleich geöffnet. Server werden gestartet...",
    en: "🦄 The live demo will open shortly. Starting servers...",
  },
  successEmailSent: {
    de: "🦄 Vielen Dank für deine Email. Ich werde mich schnellstmöglich bei dir melden",
    en: "🦄 Thank you for your email. I will get back to you as soon as possible",
  },
  failedEmailSent: {
    de: "🦄 Leider hat der Versand deiner Email nicht geklappt. Bitte versuche es später noch einmal",
    en: "🦄 Unfortunately the sending of your email did not work. Please try again later",
  },
  failedValidationName: {
    de: "Bitte gebe deinen Namen ein",
    en: "Please fill in your name",
  },
} as const;

export const buttonLabels = {
  language: {
    de: "DE",
    en: "EN",
  },
} as const;

export const directionStyles: Record<string, React.CSSProperties> = {
  "outer-right-to-inner-left": {
    marginRight: "4rem",
  },
  "outer-left-to-inner-right": {
    marginLeft: "4rem",
    transform: "scaleX(-1)",
  },
  "inner-right-to-middle": {
    width: "100%",
    transform: "scaleY(1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  "inner-left-to-middle": {
    width: "100%",
    transform: "scaleX(-1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  "middle-to-inner-right": {
    width: "100%",
    transform: "scale(1,-1)",
  },
  "middle-to-inner-left": {
    width: "100%",
    transform: "scale(-1,-1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  middle: {
    width: "100%",
    transform: "scaleX(-1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
};

export const heightStyles: Record<string, { heights: [string, string] }> = {
  small: {
    heights: ["25rem", "15rem"],
  },
  middle: {
    heights: ["35rem", "25rem"],
  },
  large: {
    heights: ["45rem", "35rem"],
  },
  extraLarge: {
    heights: ["55rem", "45rem"],
  },
};

export const spaceStyles: Record<string, React.CSSProperties> = {
  "outer-right-to-inner-left": {
    marginTop: "-6rem",
    width: "100%",
  },
  "outer-left-to-inner-right": {
    marginTop: "-6rem",
    width: "100%",
  },
  "inner-right-to-middle": {
    marginTop: "-20rem",
    width: "50%",
    zIndex: "-10",
  },
  "inner-left-to-middle": {
    marginTop: "-10rem",
    width: "50%",
    zIndex: "-10",
  },
  "middle-to-inner-right": {
    width: "75%",
  },
  "middle-to-inner-left": {
    marginTop: "-2.5rem",
    width: "50%",
  },
  middle: {
    marginTop: "-2.5rem",
    width: "0%",
    display: "none",
  },
};

export const widthStyles: Record<string, { widths: [string, string] }> = {
  "outer-right-to-inner-left": {
    widths: ["74.45%", "74.45%"],
  },
  "outer-left-to-inner-right": {
    widths: ["75%", "75%"],
  },
  "inner-right-to-middle": {
    widths: ["50.1%", "49%"],
  },
  "inner-left-to-middle": {
    widths: ["50.1%", "49%"],
  },
  "middle-to-inner-right": {
    widths: ["33.4%", "50.03%"],
  },
  "middle-to-inner-left": {
    widths: ["50.1%", "49%"],
  },
  middle: {
    widths: ["0%", "0%"],
  },
};
