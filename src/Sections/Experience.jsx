const roles = [
  {
    company: 'DigiTrends Pvt Ltd', title: 'React JS Frontend Developer', type: 'Full-time', dates: 'Nov 2025–Present',
    contributions: [
      'Develop responsive web interfaces, reusable React components, and dashboard features using modern frontend technologies.',
      'Integrate REST APIs with frontend applications using Axios, and manage application state and asynchronous data with Redux Toolkit.',
      'Implement interactive forms, input validation, error handling, and user-facing functionality across web applications.',
      'Collaborate with designers and backend developers to deliver frontend features, resolve bugs, and improve application performance and accessibility.',
    ],
    tools: 'React.js, JavaScript, TypeScript, Redux Toolkit, React Router, Axios, Tailwind CSS, Bootstrap, Ant Design, Material UI, Git/GitHub',
  },
  {
    company: 'WH Developers', title: 'Frontend Developer Intern', type: 'On-site Internship', dates: 'Jun 2025–Oct 2025',
    contributions: [
      'Translated Figma UI designs into responsive web pages, landing pages, and reusable React components using HTML5, CSS3, JavaScript, and modern styling frameworks.',
      'Integrated frontend interfaces with REST APIs using Axios, and implemented forms, input validation, and interactive UI features.',
      'Contributed to dashboard and admin panel development, using React Router and Redux Toolkit for navigation and application state management.',
      'Resolved frontend bugs and responsive layout issues, implemented UI animations, and collaborated with senior developers through code reviews and Git/GitHub workflows.',
    ],
    tools: 'React.js, JavaScript, TypeScript, HTML5, CSS3, Redux Toolkit, React Router, Axios, REST APIs, Tailwind CSS, Bootstrap, Material UI, Ant Design, Figma, Git/GitHub',
  },
]

export default function Experience() {
  return <section id="experience" className="paper block-pad">
    <div className="wrap split">
      <div><p className="label">Career</p><h2>Experience</h2></div>
      <ol className="timeline">
        {roles.map(role => <li key={role.company}>
          <p className="meta">{role.dates} · {role.type}</p>
          <h3>{role.company}</h3>
          <p className="role">{role.title}</p>
          <ul>{role.contributions.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="tools"><strong>Technologies</strong> · {role.tools}</p>
        </li>)}
      </ol>
    </div>
  </section>
}
