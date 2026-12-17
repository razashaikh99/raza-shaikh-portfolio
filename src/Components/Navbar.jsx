import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '../assets/images/dark-logo.png'

const sections = ['Experience', 'Projects', 'Skills', 'About']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)
  const location = useLocation()
  useEffect(() => {
    const desktop = matchMedia('(min-width: 850px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])
  useEffect(() => {
    if (!open) return
    const dismiss = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      } else if (event.type !== 'keydown' && !header.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])
  return <header ref={header}>
    <nav aria-label="Main" className="wrap nav">
      <Link to="/#hero" onClick={() => setOpen(false)} aria-label="Raza Shaikh home">
        <img src={logo} width="156" height="52" alt="Raza Shaikh" />
      </Link>
      <button className="menu" ref={toggle} aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <div id="sections" className={open ? 'links open' : 'links'}>
        {sections.map(section => {
          const hash = '#' + section.toLowerCase()
          return <Link key={section} to={'/' + hash} onClick={() => setOpen(false)}
            aria-current={location.hash === hash ? 'location' : undefined}>{section}</Link>
        })}
      </div>
      <Link className="btn outline compact" onClick={() => setOpen(false)} to="/#contact">Get in touch <ArrowUpRight /></Link>
    </nav>
  </header>
}
