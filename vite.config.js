import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects, projectPath, projectTitle, homeTitle, homeSummary, site } from './src/data/projects.js'

function metadata(html, project, portrait) {
  const values = {
    TITLE: project ? projectTitle(project) : homeTitle,
    SUMMARY: project?.summary ?? homeSummary,
    URL: site + (project ? projectPath(project) : '/'),
    PORTRAIT: site + portrait,
  }
  return html.replace(/__(TITLE|SUMMARY|URL|PORTRAIT)__/g, (_, key) =>
    values[key].replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;'))
}

// Emit route-specific HTML shells so direct project URLs work on static hosting.
function portfolioPages() {
  return {
    name: 'portfolio-pages',
    transformIndexHtml(html, context) {
      if (context.server) {
        const project = projects.find(p => projectPath(p) === context.originalUrl)
        return metadata(html, project, '/src/assets/images/raza26.png')
      }
      return html
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const template = bundle['index.html'].source
        const portraitAsset = Object.keys(bundle).find(path => path.includes('/raza26-'))
        if (!portraitAsset) this.error('Missing social preview portrait')
        const portrait = '/' + portraitAsset
        bundle['index.html'].source = metadata(template, null, portrait)
        for (const project of projects) {
          this.emitFile({ type: 'asset', fileName: projectPath(project).slice(1) + '/index.html',
            source: metadata(template, project, portrait) })
        }
        this.emitFile({ type: 'asset', fileName: '404.html',
          source: metadata(template, null, portrait).replace('index,follow', 'noindex') })
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioPages()],
  server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/private.local/**'] } },
})
