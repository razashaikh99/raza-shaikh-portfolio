import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { FaGithub, FaReact } from 'react-icons/fa'
import { SiTypescript, SiRedux } from 'react-icons/si'
import { RiTailwindCssFill } from 'react-icons/ri'
import portrait from '../../assets/images/raza26.png'
import { github } from '../../data/projects'

export default function HeroSection() {
  return <section id="hero" className="hero">
    <div className="wrap hero-grid">
      <div className="intro">
        <p className="label">Frontend Developer</p>
        <h1>Muhammad Raza<br/><em>Shaikh<span>.</span></em></h1>
        <p className="lead">I build responsive interfaces, dashboards and reusable React components at <strong>DigiTrends Pvt Ltd.</strong></p>
        <div className="actions">
          <a href="#projects" className="btn primary">View my work <ArrowDown /></a>
          <a href={github} className="btn outline" target="_blank" rel="noreferrer"><FaGithub /> GitHub <ArrowUpRight /></a>
        </div>
      </div>
      <div className="portrait">
        <div className="photo-frame">
          <img src={portrait} width="1254" height="1254" fetchPriority="high" alt="Muhammad Raza Shaikh" />
        </div>
        <span className="location"><MapPin size={17}/> Karachi, Pakistan</span>
        <svg className="spark" aria-hidden="true" viewBox="0 0 64 64"><path fill="currentColor" d="M32 0Q33 31 64 32Q33 33 32 64Q31 33 0 32Q31 31 32 0"/></svg>
      </div>
    </div>
    <div className="wrap stack">
      <span>Core stack</span>
      <span><FaReact/>React.js</span><span><SiTypescript/>TypeScript</span>
      <span><SiRedux/>Redux Toolkit</span><span><RiTailwindCssFill/>Tailwind CSS</span>
    </div>
  </section>
}
