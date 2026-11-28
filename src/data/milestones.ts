import certImage from "@/assets/milestones/cert.svg"
import type { Milestone } from "@/types/portfolio"

export const milestones: Milestone[] = [
  {
    id: "cert",
    year: "[Year]",
    title: "[Cloud & Architecture Certification Placeholder]",
    issuer: "Issuing Authority / Cloud Provider",
    description:
      "Verified foundational mastery of distributed system topologies, multi-region failovers, and cloud security frameworks.",
    icon: "verified",
    credentialImage: certImage,
  },
  {
    id: "hackathon",
    year: "[Year]",
    title: "[National / Collegiate Hackathon Winner or Finalist Placeholder]",
    issuer: "[Organizing Body / Event Name]",
    description:
      "Engineered and presented a functional prototype solution within 36 continuous sprint hours to a panel of senior engineers.",
    icon: "trophy",
  },
  {
    id: "oss",
    year: "[Year]",
    title: "[Open Source Contributor / Technical Speaker Placeholder]",
    issuer: "[Community / Platform]",
    description:
      "Contributed critical bug fixes, improved documentation clarity, and authored technical writeups for developer collectives.",
    icon: "book",
  },
]
