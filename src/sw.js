/* global version, on, pages, files */
// The service worker. It keeps one copy of the site in the visitor's browser, for
// a return visit on a poor connection or with none. The build puts the version, the
// switch from App.tsx, the pages and the files on top (prerender.tsx).

// A page comes from the network, so a visitor sees a new version at once. Only an
// answer that takes longer than this, in milliseconds, gives way to the copy.
const patience = 500

// Copies of earlier versions, for tabs that were open during a deploy.
const earlier = 3

/** Stores the whole version or nothing, and never changes it afterwards. */
async function keep() {
  const answers = await Promise.all(['/', ...files].map(async path => {
    const answer = await fetch(path)
    const page = answer.headers.get('content-type')?.startsWith('text/html')
    // A login page or an error must not take the place of a file.
    if (answer.status !== 200 || answer.redirected || page !== (path === '/')) throw new Error('Unexpected answer for ' + path)
    return [path, answer]
  }))
  // During a deploy, the page can already belong to the next version.
  const scripts = (await answers[0][1].clone().text()).match(/\/assets\/[^"]+\.js/g)
  if (!scripts?.every(path => files.includes(path))) throw new Error('The page needs other files')
  await caches.delete(version)
  const cache = await caches.open(version)
  try {
    await Promise.all(answers.map(([path, answer]) => cache.put(path, answer)))
  } catch (error) {
    // The browser has no room. Don't leave a part behind.
    await caches.delete(version)
    throw error
  }
}

async function start() {
  const others = (await caches.keys()).filter(name => name !== version)
  await Promise.all(others.slice(0, on ? -earlier : undefined).map(name => caches.delete(name)))
  if (!on) return registration.unregister()
  await clients.claim()
}

/** Any page can start from the homepage's file. The app draws the right one, as it does for an unknown address. */
const copy = () => caches.match('/', { cacheName: version }).catch(() => undefined)

async function open(request) {
  const stop = new AbortController()
  const network = fetch(request, { signal: stop.signal })
  const late = new Promise(done => setTimeout(done, patience))
  const answer = await Promise.race([network, late]).catch(() => undefined)
  if (answer) return answer
  const page = await copy()
  if (!page) return network
  // A request that hangs would hold up the next visits too.
  stop.abort()
  return page
}

addEventListener('install', event => {
  skipWaiting()
  if (on) event.waitUntil(keep())
})

addEventListener('activate', event => event.waitUntil(start()))

if (on) addEventListener('fetch', event => {
  const { method, mode, url } = event.request
  const { origin, pathname } = new URL(url)
  if (method !== 'GET' || origin !== location.origin) return
  if (mode === 'navigate') {
    if (pages.includes(pathname.toLowerCase().replace(/\/+$/, '') || '/')) event.respondWith(open(event.request))
  } else if (/^\/assets\/.+\.(js|woff2)$/.test(pathname)) {
    // The name holds a hash of the content, so a copy from any version is right.
    event.respondWith(caches.match(url, { ignoreVary: true }).catch(() => undefined).then(file => file ?? fetch(event.request)))
  }
})
