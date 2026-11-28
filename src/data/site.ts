import type { NavLink, SocialLink } from "../types/portfolio.js"

export const site = {
  name: "Ebadur Rahman",
  role: "Software Engineer",
  email: "ebadurshohag@gmail.com",
  location: "Based in Bangladesh · UTC+6",
  tagline:
    "Software engineer — full-stack products, LLM apps, and clean architecture.",
  availabilityShort: "Available for select opportunities",
  availabilityContact: "Open to a few roles and projects",
  contactEyebrow: "Get in touch",
  contactHeading: "Have a project or role in mind?",
  contactIntro:
    "I work on full-stack products, LLM-powered apps, and clean, maintainable architecture. If that sounds useful, email me or send a note with the form.",
  heroGreeting: "Hello, I'm",
  heroSummary:
    "I build thoughtful digital experiences and scalable software solutions, combining clean engineering practices with modern technologies to solve real-world problems.",
  scrollHint: "Scroll to explore architecture & code artifacts",
  coreFocuses: ["Full-Stack Products", "LLM Applications", "Clean Architecture"],
  monogramUrl:
    "https://lh3.googleusercontent.com/aida/AEtjO1XjWRwwdFBLIx09YOwDfUH9I5nnT4oz9aBuXmL7_gyn22aFgmoweoLRwVF9a9_WDuRuY98-I-ohCu_Y1vynz1ZewgToR3QHHusmVAJvxFe77_XAmOPAVZnn2XJU6A-QkUSJQDzTrszpZ_3BSjoYO43q-lER0p3hETweJmuofKCxE6xhGyRFsdIf2uM7DpM6RKT_7Gi4gZuuzI-WTkt0CrhDi-QzfKNuHKe8fHO_GbIsdg",
  githubHandle: "github.com/Ebadur-Rahman-Shohag",
  linkedinHandle: "linkedin.com/in/ebadur-rahman-371a75252/",
  copyright: "© 2026 Ebadur Rahman",
} as const

export const navLinks: NavLink[] = [
  { id: "home", label: "Home", href: "#" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
]

export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/Ebadur-Rahman-Shohag" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ebadur-rahman-371a75252/",
  },
  { id: "email", label: "Email", href: `mailto:${site.email}` },
  { id: "resume", label: "Resume", href: "https://drive.google.com/file/d/1FM8hBZDjbbygsoKZRjxfT-TCcLZKtfsp/view?usp=drive_link" },
]
