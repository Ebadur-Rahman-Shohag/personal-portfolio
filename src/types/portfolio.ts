export type NavLink = {
  id: string
  label: string
  href: string
}

export type SocialLink = {
  id: string
  label: string
  href: string
}

export type ExperienceRole = {
  id: string
  title: string
  company: string
  location: string
  employmentType: string
  dateRange: string
  isCurrent?: boolean
  bullets: string[]
  technologies: string[]
}

export type Project = {
  id: string
  title: string
  category: string
  description: string
  technologies: string[]
  image: string
  featured: boolean
  caseStudyHref: string
  githubHref: string
  liveDemoHref?: string
}

export type CaseStudy = {
  projectId: string
  overview: string
  problem: string
  approach: string
  role: string
  highlights: string[]
  technologies: string[]
}

export type SkillItem = {
  name: string
  emphasized?: boolean
}

export type SkillCategory = {
  id: string
  title: string
  icon: "languages" | "frontend" | "backend" | "databases" | "tools" | "ai"
  highlight?: boolean
  skills: SkillItem[]
}

export type Milestone = {
  id: string
  year: string
  title: string
  issuer: string
  description: string
  icon: "verified" | "trophy" | "book"
  credentialImage?: string
}

export type Testimonial = {
  id: string
  quote: string
  name: string
  role: string
  initials: string
}
