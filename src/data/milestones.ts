import internSep2025 from "@/assets/milestones/intern-of-the-month-sep-2025.png"
import pomApr2026 from "@/assets/milestones/performer-of-the-month-apr-2026.png"
import pomJul2026 from "@/assets/milestones/performer-of-the-month-jul-2026.png"
import type { Milestone } from "@/types/portfolio"

export const milestones: Milestone[] = [
  {
    id: "pom-jul-2026",
    year: "2026",
    title: "Performer of the Month",
    issuer: "SJ Innovation LLC · July 2026",
    description:
      "Recognized for outstanding contributions, dedication, and consistent delivery alongside the engineering team.",
    icon: "trophy",
    credentialImage: pomJul2026,
  },
  {
    id: "pom-apr-2026",
    year: "2026",
    title: "Performer of the Month",
    issuer: "SJ Innovation LLC · April 2026",
    description:
      "Acknowledged for hard work, commitment, and positive impact on product and team outcomes.",
    icon: "trophy",
    credentialImage: pomApr2026,
  },
  {
    id: "intern-sep-2025",
    year: "2025",
    title: "Intern of the Month",
    issuer: "SJ Innovation LLC · September 2025",
    description:
      "Named Intern of the Month for outstanding performance during the internship period.",
    icon: "verified",
    credentialImage: internSep2025,
  },
]
