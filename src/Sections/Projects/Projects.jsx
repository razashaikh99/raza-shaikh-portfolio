import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, Ticket } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { github, projects, projectPath } from '../../data/projects'
import quiz from '../../assets/images/react-quiz-project.png'
import store from '../../assets/images/albayt-mart.png'
import sigma from '../../assets/images/sigma-element-project.png'
import home from '../../assets/images/new-home-project.png'
import olx from '../../assets/images/olx-project.png'

const previews = { 'react-quiz': quiz, albayt: store, 'sigma-element': sigma, 'new-home': home, 'olx-replica': olx }

function Preview({ project }) {
  const src = previews[project.slug]
  return src ? <img className="preview" loading="lazy" src={src} alt={project.title + ' interface preview'} />
    : <div className="ticket preview" aria-hidden="true"><Ticket size={76} strokeWidth={1.3}/> Ticket CRUD</div>
}

function ProjectActions({ project, listing }) {
  return <div className="project-links">
    {listing && project.study && <Link to={projectPath(project)}>Case study <ArrowRight/></Link>}
    <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight/></a>
    {project.repo && <a href={github + '/' + project.repo} target="_blank" rel="noreferrer"><FaGithub/> Code</a>}
  </div>
}

function Card({ project }) {
  return <article className="card" aria-label={project.title}>
    <Preview project={project}/>
    <div className="card-copy">
      <h3>{project.title}</h3><p>{project.summary}</p>
      <ul className="tags">{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
      <ProjectActions project={project} listing/>
    </div>
  </article>
}

export default function Projects() {
  return <section id="projects" className="block-pad">
    <div className="wrap">
      <p className="label">Personal projects</p><h2>Selected work</h2>
      <div className="cards">{projects.filter(p => p.study).map(p => <Card key={p.slug} project={p}/>)}</div>
      <details><summary>More personal projects</summary>
        <div className="cards">{projects.filter(p => !p.study).map(p => <Card key={p.slug} project={p}/>)}</div>
      </details>
    </div>
  </section>
}

export function ProjectPage({ project }) {
  return <article className="wrap study block-pad">
    <Link className="back" to="/#projects">← Back to selected work</Link>
    {project ? <>
      <p className="label">{project.study ? 'Personal project · Case study' : 'Personal project'}</p>
      <h1>{project.title}</h1><p className="lead">{project.summary}</p>
      <ul className="tags">{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
      <ProjectActions project={project}/>
      <Preview project={project}/>
      {project.study?.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <Link className="btn primary" to="/#projects">Explore other projects <ArrowRight/></Link>
    </> : <><h1>Page not found</h1><p className="lead">This page is unavailable. Browse selected work or return to the homepage.</p><Link className="btn primary" to="/">Go home</Link></>}
  </article>
}
