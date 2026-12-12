import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/Layout'
import HomePage from './pages/Home'
import { AboutPage } from './pages/About'
import { ProjectsPage } from './pages/Projects'
import { ProjectPage } from './pages/Project'
import { NotFoundPage } from './pages/NotFound'
import { JourneyPage } from './pages/Journey'
import { RoadmapPage } from './pages/Roadmap'
import { SkillsPage } from './pages/Skills'
import { ToolsPage } from './pages/Tools'

const router = createBrowserRouter([{
  element: <Layout />,
  children: [
    { index: true, element: <HomePage /> },
    { path: 'about', element: <AboutPage /> },
    { path: 'projects', element: <ProjectsPage /> },
    { path: 'projects/:slug', element: <ProjectPage /> },
    { path: 'journey', element: <JourneyPage /> },
    { path: 'roadmap', element: <RoadmapPage /> },
    { path: 'skills', element: <SkillsPage /> },
    { path: 'tools', element: <ToolsPage /> },
    { path: '*', element: <NotFoundPage /> },
  ],
}])

export default function App() {
  return <RouterProvider router={router} />
}
