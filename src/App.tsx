import './App.css'
import { Suspense } from 'react'
import { Outlet, type RouteObject } from 'react-router-dom'
import { Layout } from './components/Layout'
import HomePage from './pages/Home'
import { AboutPage } from './pages/About'
import { ErrorPage } from './pages/ErrorPage'
import { ProjectsPage } from './pages/Projects'
import { ProjectPage } from './pages/Project'
import { NotFoundPage } from './pages/NotFound'
import { JourneyPage } from './pages/Journey'
import { RoadmapPage } from './pages/Roadmap'

// The directories bring their own icon set. Load it apart from the first page.
const skills = () => import('./pages/Skills').then(page => ({ Component: page.SkillsPage }))
const tools = () => import('./pages/Tools').then(page => ({ Component: page.ToolsPage }))
const waiting = <div className="page-wait" />

// Give each visit its own history key. Visits in one tab would otherwise share a
// saved scroll position, which would win over a direct link to a section.
if (!import.meta.env.SSR && !window.history.state?.key) {
  window.history.replaceState({ ...window.history.state, key: 'visit-' + Date.now().toString(36) }, '')
}

export const routes: RouteObject[] = [{
  element: <Layout />,
  errorElement: <ErrorPage />,
  children: [
    { index: true, element: <HomePage /> },
    { path: 'about', element: <AboutPage /> },
    { path: 'projects', element: <ProjectsPage /> },
    { path: 'projects/:slug', element: <ProjectPage /> },
    { path: 'journey', element: <JourneyPage /> },
    { path: 'roadmap', element: <RoadmapPage /> },
    {
      // The header of a built page works before the directory has arrived.
      element: <Suspense><Outlet /></Suspense>,
      children: [
        { path: 'skills', lazy: skills, hydrateFallbackElement: waiting },
        { path: 'tools', lazy: tools, hydrateFallbackElement: waiting },
      ],
    },
    { path: '*', element: <NotFoundPage /> },
  ],
}]

// Keep a copy of the site in the visitor's browser (sw.js). Set this to false to
// remove it from every browser. Deleting sw.js would leave it there.
export const keepCopy = true

// Fetch them once the first page is quiet, so opening either one is instant.
// A failure here is harmless. The link requests the page again.
if (!import.meta.env.SSR) window.addEventListener('load', () => {
  window.setTimeout(async () => {
    await Promise.allSettled([skills(), tools()])
    // A local build has no https, so it leaves nothing behind for other projects on localhost.
    if (!keepCopy || location.protocol !== 'https:') return
    navigator.serviceWorker?.register('/sw.js').catch(() => { /* The site works without it. */ })
  }, 1500)
}, { once: true })
