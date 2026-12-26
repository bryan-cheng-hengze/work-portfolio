import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider, type StaticHandlerContext } from 'react-router-dom'
import { keepCopy, routes } from './App'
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

/** Lists what the service worker keeps: the homepage, the scripts and the main font. */
function writeWorker() {
  const files = readdirSync('dist/assets').filter(file => /\.js$|-latin-wght-/.test(file)).map(file => '/assets/' + file)
  const code = `const on = ${keepCopy}\nconst pages = ${JSON.stringify(pages)}\nconst files = ${JSON.stringify(files)}\n${readFileSync('src/sw.js', 'utf8')}`
  const version = createHash('sha256').update(code + readFileSync('dist/index.html', 'utf8')).digest('hex').slice(0, 12)
  writeFileSync('dist/sw.js', `const version = '${version}'\n${code}`)
}

const pages = navigation.map(link => link.to).concat(projects.map(project => '/projects/' + project.slug))
Promise.all(pages.map(write)).then(writeWorker)
