import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { PageLink } from '@/components/PageLink'
import { ProjectPanel, Technologies } from '@/components/ProjectCard'
import { Walkthrough } from '@/components/Walkthrough'
import { projects } from '@/data/projects'
import { reveal } from '@/lib/motion'
import { NotFoundPage } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex(project => project.slug === slug?.toLowerCase())
  if (index < 0) return <NotFoundPage />
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const [result, ...details] = project.outcomes

  return (
    // The key replays the entrances when the reader moves to the next project.
    <article className="wrap page project" key={project.slug}>
      <PageLink id="all-projects" className="text-link back-link" to="/projects">
        <ArrowLeft aria-hidden="true" /> All projects
      </PageLink>
      <header>
        <ProjectPanel project={project} className="panel-lead">
          <h1>{project.title}</h1>
          <p>{result}</p>
        </ProjectPanel>
      </header>
      <section className="section contribution" aria-labelledby="contribution-title">
        <dl {...reveal()}>
          <div><dt>{project.status === 'Confidential' ? 'Disclosure' : 'Status'}</dt><dd>{project.status}</dd></div>
          <div><dt>Built with</dt><dd><Technologies project={project} /></dd></div>
        </dl>
        <div className="story">
          <h2 id="contribution-title" {...reveal()}>My contribution</h2>
          <p className="story-lead" {...reveal(1)}>{project.summary}</p>
          <ul>
            {details.map((detail, order) => (
              <li key={detail} {...reveal(order)}><Check aria-hidden="true" /> {detail}</li>
            ))}
          </ul>
        </div>
      </section>
      <Walkthrough title={project.title} />
      <section className="next-project" aria-labelledby="next-title" {...reveal()}>
        <h2 id="next-title">Next project</h2>
        <ProjectPanel project={next} className="panel-next">
          <h3>
            <PageLink id="next-project" className="panel-link" to={'/projects/' + next.slug}>{next.title}</PageLink>
          </h3>
          <span className="panel-arrow" aria-hidden="true"><ArrowRight /></span>
        </ProjectPanel>
      </section>
    </article>
  )
}
