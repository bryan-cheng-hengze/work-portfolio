import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider, type StaticHandlerContext } from 'react-router-dom'
import { routes } from './App'
import { navigation } from './data/navbar'
import { projects } from './data/projects'
import { pageTitle } from './lib/title'

// The last step of `npm run build`. It writes each page to a file of its own, so
// a visitor sees it before the app has loaded. The styles go inside, because a
// separate file would delay the first paint by another trip to the server.
const shell = readFileSync('dist/index.html', 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)">/, (_, href) => `<style>${readFileSync('dist' + href, 'utf8')}</style>`)
const { query, dataRoutes } = createStaticHandler(routes)

async function write(path: string) {
  const context = await query(new Request('http://localhost' + path)) as StaticHandlerContext
  const page = renderToString(
    <StrictMode>
      <StaticRouterProvider router={createStaticRouter(dataRoutes, context)} context={context} hydrate={false} />
    </StrictMode>,
  )
  mkdirSync('dist' + path, { recursive: true })
  writeFileSync(`dist${path}/index.html`, shell
    .replace('<html', `<html data-page="${path}"`)
    .replace(/<title>.*<\/title>/, () => renderToString(<title>{pageTitle(path)}</title>))
    // A field that is used before the app has loaded would keep a choice the app doesn't know.
    .replace('<div id="root">', start => start + page.replace(/<(input|select) /g, '<$1 inert ')))
}

navigation.map(link => link.to).concat(projects.map(project => '/projects/' + project.slug)).forEach(write)
