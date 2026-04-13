import { FaAws, FaLinux } from "react-icons/fa";
import { SiKubernetes, SiTerraform, SiRedhat, SiClaude, SiHashicorp, SiVault } from "react-icons/si";

export const CertificationIcons = {
  "AWS": FaAws,
  "Kubernetes": SiKubernetes,
  "Terraform": SiTerraform,
  "Claude": SiClaude,
  "HashiCorp": SiHashicorp,
  "Vault": SiVault,
  "RedHat": SiRedhat,
  "Linux": FaLinux,
};

export const getCertificationIcon = (issuer: string) => {
  if (issuer.includes("AWS") || issuer.includes("Amazon")) return CertificationIcons.AWS;
  if (issuer.includes("Kubernetes") || issuer.includes("CNCF")) return CertificationIcons.Kubernetes;
  if (issuer.includes("Vault")) return CertificationIcons.Vault;
  if (issuer.includes("HashiCorp") || issuer.includes("Terraform")) return CertificationIcons.HashiCorp;
  if (issuer.includes("Anthropic") || issuer.includes("Claude")) return CertificationIcons.Claude;
  if (issuer.includes("Red Hat")) return CertificationIcons.RedHat;

  // Default icon if no match
  return FaLinux;
};