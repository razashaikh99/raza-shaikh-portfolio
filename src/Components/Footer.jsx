import { Link } from 'react-router-dom'
import { github, name } from '../data/projects'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return <footer className="wrap">
    <Link to="/#hero">© {new Date().getFullYear()} {name}</Link>
    <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
  </footer>
}
