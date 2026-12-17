import { useLayoutEffect } from 'react'
import { Route, Routes, useLocation, useMatch, useNavigationType } from 'react-router-dom'
import Home from './HomePage/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import ScrollToTop from './Components/ScrollToTop'
import { ProjectPage } from './Sections/Projects/Projects'
import { projects, projectPath, projectTitle, homeTitle, homeSummary, site } from './data/projects'
import useScrollReveal from './useScrollReveal'
import CursorGlow from './Components/CursorGlow'

export default function App() {
  const { pathname, hash, key } = useLocation()
  useScrollReveal(pathname)
  const navigation = useNavigationType()
  const match = useMatch('/projects/:slug')
  const project = projects.find(item => item.slug === match?.params.slug)
  const home = pathname === '/'
  useLayoutEffect(() => {
    const title = home ? homeTitle : project ? projectTitle(project) : 'Page not found | Muhammad Raza Shaikh'
    const summary = project?.summary ?? (home ? homeSummary : 'This page is unavailable.')
    const url = site + (project ? projectPath(project) : pathname)
    document.title = title
    document.querySelector('link[rel="canonical"]').href = url
    for (const [field, value] of Object.entries({ title, description: summary, url })) {
      document.querySelector('meta[property="og:' + field + '"]').content = value
    }
    document.querySelector('meta[name="description"]').content = summary
    document.querySelector('meta[name="robots"]').content = home || project ? 'index,follow' : 'noindex'
    const target = document.getElementById(hash.slice(1)) || document.getElementById('main')
    if (hash || navigation !== 'POP') {
      target.tabIndex = -1
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: hash ? 'auto' : 'instant' })
    }
  }, [key, hash, home, project, pathname, navigation])
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar/>
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/projects/:slug" element={<ProjectPage project={project}/>}/>
        <Route path="*" element={<ProjectPage/>}/>
      </Routes>
    </main>
    <Footer/><ScrollToTop/>
    <CursorGlow/>
  </>
}
