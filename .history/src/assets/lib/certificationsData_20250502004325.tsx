// Import certification icons
import awsIcon from "../icons/certifications/aws.svg";
import azureIcon from "../icons/certifications/azure.svg";
import googleCloudIcon from "../icons/certifications/google-cloud.svg";
import kubernetesIcon from "../icons/certifications/kubernetes.svg";
import terraformIcon from "../icons/certifications/terraform.svg";
import ciscoIcon from "../icons/certifications/cisco.svg";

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
    title: "Azure Administrator Associate",
    issuer: "Microsoft",
    date: "Mar 2023",
    description: "Demonstrated ability to implement, monitor, and maintain Microsoft Azure solutions, including major services related to compute, storage, network, and security.",
    description_DE: "Nachgewiesene Fähigkeit zur Implementierung, Überwachung und Wartung von Microsoft Azure-Lösungen, einschließlich wichtiger Dienste im Zusammenhang mit Compute, Speicher, Netzwerk und Sicherheit.",
    skills: ["Azure Management", "Virtual Machines", "Storage", "Identity", "Governance"],
    skills_DE: ["Azure-Verwaltung", "Virtuelle Maschinen", "Speicher", "Identität", "Governance"],
    icon: azureIcon,
    link: "https://learn.microsoft.com/en-us/certifications/azure-administrator/"
  },
  {
    title: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    date: "May 2023",
    description: "Certified ability to design, develop, and manage robust, secure, scalable, highly available, and dynamic solutions to drive business objectives.",
    description_DE: "Zertifizierte Fähigkeit zum Entwerfen, Entwickeln und Verwalten robuster, sicherer, skalierbarer, hochverfügbarer und dynamischer Lösungen zur Förderung von Geschäftszielen.",
    skills: ["GCP Services", "Solution Design", "Security", "Compliance", "Reliability"],
    skills_DE: ["GCP-Dienste", "Lösungsdesign", "Sicherheit", "Compliance", "Zuverlässigkeit"],
    icon: googleCloudIcon,
    link: "https://cloud.google.com/certification/cloud-architect"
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
  {
    title: "Cisco Certified Network Professional",
    issuer: "Cisco",
    date: "Nov 2023",
    description: "Advanced knowledge and skills in enterprise networking solutions, including complex enterprise network infrastructure implementation and troubleshooting.",
    description_DE: "Fortgeschrittene Kenntnisse und Fähigkeiten in Unternehmensnetzwerklösungen, einschließlich Implementierung und Fehlerbehebung komplexer Unternehmensnetzwerkinfrastrukturen.",
    skills: ["Network Design", "Routing", "Switching", "Security", "Automation"],
    skills_DE: ["Netzwerkdesign", "Routing", "Switching", "Sicherheit", "Automatisierung"],
    icon: ciscoIcon,
    link: "https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/professional/ccnp-enterprise.html"
  }
];