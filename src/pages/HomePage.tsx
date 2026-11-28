import { About } from "@/components/About"
import { AiAssistant } from "@/components/AiAssistant"
import { Contact } from "@/components/Contact"
import { Experience } from "@/components/Experience"
import { Hero } from "@/components/Hero"
import { Milestones } from "@/components/Milestones"
import { Projects } from "@/components/Projects"
import { Skills } from "@/components/Skills"
import { Testimonials } from "@/components/Testimonials"

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Milestones />
      <Testimonials />
      <AiAssistant />
      <Contact />
      <div id="resume" className="sr-only" aria-hidden>
        Resume anchor placeholder
      </div>
    </>
  )
}
