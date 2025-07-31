import React from "react";
import { FaAws, FaDocker, FaLinux } from "react-icons/fa";
import { SiTerraform, SiMicrosoftazure, SiRedhat } from "react-icons/si";
import { SiKubernetes } from 'react-icons/si';

import k8icon from '../assets/icons/k8icon.svg'

export const CertificationIcons = {
  "AWS": FaAws,
  "Kubernetes": k8icon,
  "Terraform": SiTerraform,
  "Azure": SiMicrosoftazure,
  "Docker": FaDocker,
  "RedHat": SiRedhat,
  "Linux": FaLinux,
};

export const getCertificationIcon = (issuer: string) => {
  if (issuer.includes("AWS") || issuer.includes("Amazon")) return CertificationIcons.AWS;
  if (issuer.includes("Kubernetes") || issuer.includes("CNCF")) return CertificationIcons.Kubernetes;
  if (issuer.includes("HashiCorp") || issuer.includes("Terraform")) return CertificationIcons.Terraform;
  if (issuer.includes("Microsoft") || issuer.includes("Azure")) return CertificationIcons.Azure;
  if (issuer.includes("Docker")) return CertificationIcons.Docker;
  if (issuer.includes("Red Hat")) return CertificationIcons.RedHat;
  
  // Default icon if no match
  return FaLinux;
};