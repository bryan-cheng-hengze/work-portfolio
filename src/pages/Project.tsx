import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { PageLink } from '@/components/PageLink'
import { ProjectPanel } from '@/components/ProjectCard'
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

  return (
    // The key replays the entrances when the reader moves to the next project.
    <article className="wrap page project" key={project.slug}>
      <PageLink id="all-projects" className="text-link back-link" to="/projects">
        <ArrowLeft aria-hidden="true" /> All projects
      </PageLink>
      <header>
        <ProjectPanel project={project} className="panel-lead">
          <h1>{project.title}</h1>
          <p>{project.result}</p>
        </ProjectPanel>
      </header>
      <div className="section contribution">
        <dl {...reveal()}>
          {project.status && (
            <div><dt>{project.status === 'Confidential' ? 'Disclosure' : 'Status'}</dt><dd>{project.status}</dd></div>
          )}
          {project.audience && <div><dt>Audience</dt><dd>{project.audience}</dd></div>}
          <div>
            <dt>Disciplines</dt>
            {project.disciplines.map(name => <dd key={name}>{name}</dd>)}
          </div>
        </dl>
        <div className="story">
          <section aria-labelledby="problem-title">
            <h2 id="problem-title" {...reveal()}>The problem</h2>
            <p className="story-lead" {...reveal(1)}>{project.problem}</p>
          </section>
          <section aria-labelledby="contribution-title">
            <h2 id="contribution-title" {...reveal()}>My contribution</h2>
            <p className="story-lead" {...reveal(1)}>{project.contribution}</p>
            <ul>
              {project.work.map((detail, order) => (
                <li key={detail} {...reveal(Math.min(order, 3))}><Check aria-hidden="true" /> {detail}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <section className="flow" aria-labelledby="flow-title">
        <h2 id="flow-title" {...reveal()}>How it works</h2>
        <ol role="list" {...reveal()}>
          {project.flow.map(({ name, detail }, order) => (
            <li key={name} style={{ '--order': order } as CSSProperties}>
              <h3>{name}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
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
