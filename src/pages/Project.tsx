import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { ProjectAnchor, ProjectCover } from '@/components/ProjectCover'
import { Walkthrough } from '@/components/Walkthrough'
import { projects } from '@/data/projects'
import { NotFoundPage } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex(project => project.slug === slug?.toLowerCase())
  if (index < 0) return <NotFoundPage />
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const [result, ...details] = project.outcomes

  return (
    <article className="wrap page project-detail">
      <ProjectAnchor id="all-projects" className="text-link all-work" to="/projects">
        <ArrowLeft aria-hidden="true" /> All projects
      </ProjectAnchor>
      <header className="project-lead">
        <div>
          <h1>{project.title}</h1>
          <p>{result}</p>
        </div>
        <ProjectCover project={project} eager />
      </header>
      <section className="split outcomes">
        <h2>My contribution</h2>
        <div className="project-story">
          <p>{project.summary}</p>
          <ul>
            {details.map(detail => <li key={detail}>{detail}</li>)}
          </ul>
        </div>
        <dl>
          <div><dt>{project.status === 'Confidential' ? 'Disclosure' : 'Status'}</dt><dd>{project.status}</dd></div>
          <div><dt>Built with</dt><dd>{project.technologies.join(', ')}</dd></div>
        </dl>
      </section>
      <Walkthrough title={project.title} />
      <ProjectAnchor id="next-project" to={'/projects/' + next.slug} className="next-project">
        <ProjectCover project={next} />
        <span>
          <span className="next-label">Next project</span>
          <span className="next-title">{next.shortTitle ?? next.title}</span>
        </span>
        <ArrowRight aria-hidden="true" />
      </ProjectAnchor>
    </article>
  )
}
