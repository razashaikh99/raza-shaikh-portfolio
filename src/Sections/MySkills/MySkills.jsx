import { createElement } from 'react'
import { CodeXml, Layers, PanelsTopLeft, GitBranch } from 'lucide-react'

const groups = [
  [CodeXml, 'Frontend', 'React.js, TypeScript, JavaScript, HTML5, CSS3'],
  [Layers, 'State & data', 'Redux Toolkit, Axios, REST APIs, React Router'],
  [PanelsTopLeft, 'Interface design', 'Tailwind CSS, Bootstrap, Material UI, Ant Design'],
  [GitBranch, 'Collaboration', 'Figma, Git, GitHub, code reviews'],
]

export default function MySkills() {
  return <section className="paper block-pad" id="skills">
    <div className="wrap">
      <p className="label">Skills</p><h2>Technical expertise</h2>
      <div className="skills">{groups.map(([icon, title, tools]) =>
        <div key={title}>{createElement(icon, { "aria-hidden": true })}<h3>{title}</h3><p>{tools}</p></div>
      )}</div>
    </div>
  </section>
}
