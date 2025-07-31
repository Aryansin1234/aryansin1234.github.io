// certificationsData.tsx
import awsicon from "../../assets/icons/awsicon.svg";
import terraformicon from "../../assets/icons/terraformicon.svg";
import dockericon from "../../assets/icons/dockericon.svg";
import k8icon from "../../assets/icons/k8icon.svg";
import pythonicon from "../../assets/icons/pythonicon.svg";

export const certificationsData = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "June 2023",
    description: "Validated expertise in designing distributed systems on AWS, including deployment of applications, security implementation, and cost optimization.",
    description_DE: "Validierte Expertise in der Gestaltung verteilter Systeme auf AWS, einschließlich Bereitstellung von Anwendungen, Implementierung von Sicherheit und Kostenoptimierung.",
    skills: ["EC2", "S3", "VPC", "IAM", "RDS", "CloudFormation"],
    skills_DE: ["EC2", "S3", "VPC", "IAM", "RDS", "CloudFormation"],
    icon: awsicon,
    link: "https://www.credly.com/your-certification-link",
  },
  {
    title: "Terraform Associate",
    issuer: "HashiCorp",
    date: "March 2023",
    description: "Demonstrated proficiency in using Terraform for infrastructure as code across multiple cloud platforms and on-premises environments.",
    description_DE: "Nachgewiesene Kompetenz in der Verwendung von Terraform für Infrastruktur als Code über mehrere Cloud-Plattformen und On-Premises-Umgebungen hinweg.",
    skills: ["Infrastructure as Code", "HCL", "State Management", "Modules", "Provisioners"],
    skills_DE: ["Infrastruktur als Code", "HCL", "State-Management", "Module", "Provisioners"],
    icon: terraformicon,
    link: "https://www.credly.com/your-certification-link",
  },
  {
    title: "Docker Certified Associate",
    issuer: "Docker, Inc.",
    date: "November 2022",
    description: "Validated knowledge in Docker containerization, including image creation, management, orchestration, and security best practices.",
    description_DE: "Validiertes Wissen in Docker-Containerisierung, einschließlich Image-Erstellung, Management, Orchestrierung und Sicherheits-Best-Practices.",
    skills: ["Containerization", "Docker Compose", "Networking", "Storage", "Security"],
    skills_DE: ["Containerisierung", "Docker Compose", "Netzwerke", "Speicher", "Sicherheit"],
    icon: dockericon,
    link: "https://www.credly.com/your-certification-link",
  },
  {
    title: "Certified Kubernetes Administrator",
    issuer: "Cloud Native Computing Foundation",
    date: "August 2022",
    description: "Demonstrated proficiency in Kubernetes administration, including cluster setup, application deployment, and troubleshooting.",
    description_DE: "Nachgewiesene Kompetenz in der Kubernetes-Administration, einschließlich Cluster-Setup, Anwendungsbereitstellung und Fehlerbehebung.",
    skills: ["Cluster Management", "Workloads", "Services", "Storage", "Troubleshooting"],
    skills_DE: ["Cluster-Management", "Workloads", "Services", "Speicher", "Fehlerbehebung"],
    icon: k8icon,
    link: "https://www.credly.com/your-certification-link",
  },
  {
    title: "Python Professional Certification",
    issuer: "Python Institute",
    date: "May 2022",
    description: "Validated advanced Python programming skills, including OOP concepts, modules, packages, and best practices for application development.",
    description_DE: "Validierte fortgeschrittene Python-Programmierkenntnisse, einschließlich OOP-Konzepte, Module, Pakete und Best Practices für die Anwendungsentwicklung.",
    skills: ["OOP", "Modules", "Packages", "Exception Handling", "File Processing"],
    skills_DE: ["OOP", "Module", "Pakete", "Ausnahmebehandlung", "Dateiverarbeitung"],
    icon: pythonicon,
    link: "https://www.credly.com/your-certification-link",
  },
];