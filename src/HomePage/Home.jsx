import HeroSection from '../Sections/HeroSection/HeroSection'
import Experience from '../Sections/Experience'
import AboutUs from '../Sections/AboutUs/AboutUs'
import MySkills from '../Sections/MySkills/MySkills'
import Projects from '../Sections/Projects/Projects'
import Contact from '../Sections/ContactUs/ContactUs'

export default function Home() {
  return <>
    <HeroSection />
    <Experience />
    <Projects />
    <MySkills />
    <AboutUs />
    <Contact />
  </>
}
