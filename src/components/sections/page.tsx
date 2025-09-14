import Project from "./Project/Project"
import HeroSection from "./HeroSection/hero"
import Skills from "./Skills/page"
import Contact from "./Contact/page"
import { TracingBeam } from "../ui/tracing-beam"
import About from "./About/page"

export default function Section() {
  return (
    <TracingBeam>
      <section className="max-w-full">
        <div id="home" className="mt-11">
          <HeroSection />
        </div>
        <div id="about" className="">
            <About />
          </div>
          <div id="skills" className="">
            <Skills />
          </div>
        <div className="px-4 md:px-16">
          <div id="project" className="">
            <Project />
          </div>

          </div>
          <div>
          <div id="contact" className="pt-20">
            <Contact />
          </div>
        </div>
      </section>
    </TracingBeam>
  )
}
