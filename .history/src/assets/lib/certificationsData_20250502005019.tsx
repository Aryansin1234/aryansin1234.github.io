// Import certification icons
import awsIcon from "../icons/awsicon.svg";
import kubernetesIcon from "../icons/k8icon.svg";
import terraformIcon from "../icons/terraformicon.svg";

// Define the certification data structure
export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  description_DE: string;
  skills: string[];
  skills_DE: string[];
  icon: string;
  link: string;
}

// Sample certification data
export const certificationsData: Certification[] = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "Jan 2023",
    description: "Validated expertise in designing distributed systems on AWS, including deployment of applications, security, and networking.",
    description_DE: "Validierte Expertise in der Gestaltung verteilter Systeme auf AWS, einschließlich Bereitstellung von Anwendungen, Sicherheit und Netzwerken.",
    skills: ["Cloud Architecture", "AWS Services", "Security", "Networking", "Scalability"],
    skills_DE: ["Cloud-Architektur", "AWS-Dienste", "Sicherheit", "Netzwerke", "Skalierbarkeit"],
    icon: awsIcon,
    link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
  },
  {
    title: "Certified Kubernetes Administrator",
    issuer: "Cloud Native Computing Foundation",
    date: "Jul 2023",
    description: "Demonstrated proficiency in Kubernetes installation, configuration, and management for production environments.",
    description_DE: "Nachgewiesene Kompetenz in der Installation, Konfiguration und Verwaltung von Kubernetes für Produktionsumgebungen.",
    skills: ["Kubernetes", "Container Orchestration", "Cluster Management", "Troubleshooting", "Security"],
    skills_DE: ["Kubernetes", "Container-Orchestrierung", "Cluster-Management", "Fehlerbehebung", "Sicherheit"],
    icon: kubernetesIcon,
    link: "https://www.cncf.io/certification/cka/"
  },
  {
    title: "HashiCorp Certified: Terraform Associate",
    issuer: "HashiCorp",
    date: "Sep 2023",
    description: "Validated understanding of Infrastructure as Code concepts using Terraform for provisioning and managing cloud infrastructure.",
    description_DE: "Validiertes Verständnis von Infrastructure-as-Code-Konzepten mit Terraform zur Bereitstellung und Verwaltung von Cloud-Infrastruktur.",
    skills: ["Terraform", "IaC", "Provisioning", "State Management", "Modules"],
    skills_DE: ["Terraform", "IaC", "Bereitstellung", "Zustandsverwaltung", "Module"],
    icon: terraformIcon,
    link: "https://www.hashicorp.com/certification/terraform-associate"
  },
];