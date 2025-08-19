// Certification data for the portfolio
export const certificationsInfo = {
  title: "Zertifikate",
  title_EN: "Certifications",
  description: "Die Bereiche Erfahrung und Zertifizierungen verwenden derzeit Beispieldaten, um das UI zu demonstrieren. Die echten Inhalte folgen bald ✨ Bleib dran!",
  description_EN: "The experience and certification sections currently use sample data just to show how the UI works. Manifesting the real ones soon ✨ Stay tuned!"
};

export const certificationsData = [
  {
    title: "AWS Certified Solutions Architect - Associate",
    issuer: "Amazon Web Services",
    date: "May 2023",
    description: {
      en: "Validates the ability to design and implement distributed systems on AWS. Covers key AWS services, security best practices, and cost optimization.",
      de: "Validiert die Fähigkeit, verteilte Systeme auf AWS zu entwerfen und zu implementieren. Umfasst wichtige AWS-Dienste, Sicherheitsmaßnahmen und Kostenoptimierung."
    },
    credentialId: "AWS-ASA-12345",
    credentialURL: "https://www.credly.com/badges/aws-certified-solutions-architect-associate",
    skills: ["AWS", "Cloud Architecture", "Security", "Cost Optimization"],
    color: "#FF9900",
    bgGradient: "linear-gradient(135deg, #232F3E 0%, #FF9900 100%)",
    iconType: "AWS"
  },
  {
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation",
    date: "August 2023",
    description: {
      en: "Demonstrates the skills, knowledge, and competence to perform the responsibilities of a Kubernetes Administrator.",
      de: "Demonstriert die Fähigkeiten, Kenntnisse und Kompetenz zur Ausführung der Aufgaben eines Kubernetes-Administrators."
    },
    credentialId: "CKA-1234-5678",
    credentialURL: "https://www.credly.com/badges/certified-kubernetes-administrator",
    skills: ["Kubernetes", "Container Orchestration", "Cloud Native", "DevOps"],
    color: "#326CE5",
    bgGradient: "linear-gradient(135deg, #326CE5 0%, #54B9E5 100%)",
    iconType: "Kubernetes"
  },
  {
    title: "HashiCorp Certified: Terraform Associate",
    issuer: "HashiCorp",
    date: "October 2023",
    description: {
      en: "Validates understanding of infrastructure as code concepts, Terraform fundamentals, and the ability to build infrastructure with Terraform.",
      de: "Validiert das Verständnis von Infrastructure-as-Code-Konzepten, Terraform-Grundlagen und die Fähigkeit, Infrastruktur mit Terraform aufzubauen."
    },
    credentialId: "HCTA-2023-10-123",
    credentialURL: "https://www.credly.com/badges/hashicorp-certified-terraform-associate",
    skills: ["Terraform", "Infrastructure as Code", "DevOps", "Cloud"],
    color: "#7B42BC",
    bgGradient: "linear-gradient(135deg, #5C4EE5 0%, #844FBA 100%)",
    iconType: "Terraform"
  },
  {
    title: "Microsoft Certified: Azure DevOps Engineer Expert",
    issuer: "Microsoft",
    date: "December 2023",
    description: {
      en: "Validates expertise in designing and implementing strategies for collaboration, code, infrastructure, source control, security, compliance, continuous integration, testing, delivery, monitoring, and feedback.",
      de: "Validiert Fachwissen bei der Entwicklung und Implementierung von Strategien für Zusammenarbeit, Code, Infrastruktur, Quellcodeverwaltung, Sicherheit, Compliance, kontinuierliche Integration, Tests, Bereitstellung, Überwachung und Feedback."
    },
    credentialId: "MSFT-AZ400-1234",
    credentialURL: "https://www.credly.com/badges/microsoft-certified-azure-devops-engineer-expert",
    skills: ["Azure DevOps", "CI/CD", "Infrastructure as Code", "Monitoring"],
    color: "#0078D4",
    bgGradient: "linear-gradient(135deg, #0078D4 0%, #5EA0EF 100%)",
    iconType: "Azure"
  },
  {
    title: "Docker Certified Associate",
    issuer: "Docker, Inc.",
    date: "February 2024",
    description: {
      en: "Validates expertise with the Docker platform including installation, configuration, networking, security, storage, troubleshooting, and more.",
      de: "Validiert Fachwissen mit der Docker-Plattform, einschließlich Installation, Konfiguration, Netzwerk, Sicherheit, Speicher, Fehlerbehebung und mehr."
    },
    credentialId: "DCA-2024-02-456",
    credentialURL: "https://credentials.docker.com/sample",
    skills: ["Docker", "Containers", "DevOps", "Microservices"],
    color: "#2496ED",
    bgGradient: "linear-gradient(135deg, #0DB7ED 0%, #384D54 100%)",
    iconType: "Docker"
  },
  {
    title: "Red Hat Certified Engineer (RHCE)",
    issuer: "Red Hat",
    date: "April 2024",
    description: {
      en: "Validates the skills, knowledge, and abilities needed to automate system administration tasks using Red Hat Ansible Automation and shell scripting.",
      de: "Validiert die Fähigkeiten, Kenntnisse und Fertigkeiten, die zur Automatisierung von Systemadministrationsaufgaben mit Red Hat Ansible Automation und Shell-Scripting erforderlich sind."
    },
    credentialId: "RHCE-123-456-789",
    credentialURL: "https://rhtapps.redhat.com/verify?certId=RHCE-123-456-789",
    skills: ["Red Hat Enterprise Linux", "Ansible", "Shell Scripting"],
    color: "#EE0000",
    bgGradient: "linear-gradient(135deg, #CC0000 0%, #EE0000 100%)",
    iconType: "RedHat"
  }
];
