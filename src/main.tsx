import { lazy, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, matchRoutes, RouterProvider } from 'react-router-dom'
import './index.css'
import { routes } from './App.tsx'

declare global {
  interface Window { pressed?: HTMLButtonElement | null }
}

const root = document.getElementById('root')!
const { dataset } = document.documentElement

function app(hydrationData?: object) {
  return <StrictMode><RouterProvider router={createBrowserRouter(routes, { hydrationData })} /></StrictMode>
}

// The bundle has loaded, so the message for a failed start is not needed.
document.getElementById('startup')?.remove()
if ('waiting' in dataset) {
  root.replaceChildren()
  delete dataset.waiting
  createRoot(root).render(app())
} else takeOver()

/** Brings the page that the build wrote to life, without drawing it again. */
function takeOver() {
  // A page with its own chunk comes to life when that arrives. Its header doesn't wait.
  for (const { route } of matchRoutes(routes, window.location)!) {
    if (typeof route.lazy !== 'function') continue
    const page = route.lazy()
    route.lazy = undefined
    route.Component = lazy(async () => ({ default: (await page).Component! }))
  }
  // With data, the router leaves a visitor who has already scrolled where they are.
  hydrateRoot(root, app(window.scrollY ? {} : undefined))
  // Answer a click that came first. The menu opens on pointerdown.
  window.pressed?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
  window.pressed?.click()
}
