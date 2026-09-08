import Project from "./Project/Project"
import HeroSection from "./HeroSection/hero"
import Skills from "./Skills/page"
import Contact from "./Contact/page"
import { TracingBeam } from "../ui/tracing-beam"
import About from "./About/page"

export default function Section() {
  return (
    <TracingBeam>
      <section className="relative max-w-full">
        <div id="home" className="relative mt-11">
          <HeroSection />
        </div>
        <div id="about" className="relative">
            <About />
          </div>
          <div id="skills" className="relative">
            <Skills />
          </div>
        <div className="px-4 md:px-16">
          <div id="project" className="relative">
            <Project />
          </div>

          </div>
          <div>
          <div className="pt-20">
            <Contact />
          </div>
        </div>
      </section>
    </TracingBeam>
  )
}
