import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useViewTransitionState } from 'react-router-dom'
import type { Project } from '@/data/projects'
import { reveal } from '@/lib/motion'
import { PageLink } from './PageLink'
import { ProjectArt } from './ProjectArt'

/** The colored panel that a project keeps on every page. It carries the drawing
    and copy together, so the whole panel can travel to the next page. */
export function ProjectPanel({ project, className, children }: { project: Project, className?: string, children: ReactNode }) {
  const moving = useViewTransitionState('/projects/' + project.slug)
  return (
    <div className={'panel ' + (className ?? '')} data-project={project.slug}
      style={{ viewTransitionName: moving ? 'panel-' + project.slug : undefined }}>
      <div className="panel-art"><ProjectArt slug={project.slug} /></div>
      <div className="panel-copy">{children}</div>
    </div>
  )
}

export function Technologies({ project, limit }: { project: Project, limit?: number }) {
  return (
    <ul className="technologies" aria-label="Built with">
      {(limit ? project.technologies.slice(0, limit) : project.technologies).map(name => <li key={name}>{name}</li>)}
    </ul>
  )
}

interface CardProps {
  project: Project
  heading: 'h2' | 'h3'
  wide?: boolean
  order?: number
}

export function ProjectCard({ project, heading: Heading, wide = false, order }: CardProps) {
  const id = 'project-' + project.slug
  return (
    <article className={wide ? 'card card-wide' : 'card'} {...reveal(order)}>
      <ProjectPanel project={project}>
        <Heading>
          <PageLink id={id} className="panel-link" to={'/projects/' + project.slug} aria-describedby={id + '-result'}>
            {project.title}
          </PageLink>
        </Heading>
        <p id={id + '-result'}>{project.result}</p>
        <Technologies project={project} limit={4} />
        <span className="panel-arrow" aria-hidden="true"><ArrowUpRight /></span>
      </ProjectPanel>
    </article>
  )
}
