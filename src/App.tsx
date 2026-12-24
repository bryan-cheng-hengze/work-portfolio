import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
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
if (!window.history.state?.key) {
  window.history.replaceState({ ...window.history.state, key: 'visit-' + Date.now().toString(36) }, '')
}

const router = createBrowserRouter([{
  element: <Layout />,
  errorElement: <ErrorPage />,
  children: [
    { index: true, element: <HomePage /> },
    { path: 'about', element: <AboutPage /> },
    { path: 'projects', element: <ProjectsPage /> },
    { path: 'projects/:slug', element: <ProjectPage /> },
    { path: 'journey', element: <JourneyPage /> },
    { path: 'roadmap', element: <RoadmapPage /> },
    { path: 'skills', lazy: skills, hydrateFallbackElement: waiting },
    { path: 'tools', lazy: tools, hydrateFallbackElement: waiting },
    { path: '*', element: <NotFoundPage /> },
  ],
}])

// Fetch them once the first page is quiet, so opening either one is instant.
// A failure here is harmless. The link requests the page again.
window.addEventListener('load', () => {
  window.setTimeout(() => Promise.allSettled([skills(), tools()]), 1500)
}, { once: true })

export default function App() {
  return <RouterProvider router={router} />
}
