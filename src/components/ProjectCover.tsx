import { useSyncExternalStore } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useViewTransitionState, type LinkProps } from 'react-router-dom'
import type { Project } from '@/data/projects'
import { Artwork } from './Artwork'

const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')

function subscribeToMotion(onChange: () => void) {
  motion.addEventListener('change', onChange)
  return () => motion.removeEventListener('change', onChange)
}

// Skip the snapshot and deferred route update entirely when motion is reduced.
export function ProjectAnchor(props: LinkProps) {
  const animate = useSyncExternalStore(subscribeToMotion, () => motion.matches)
  return <Link {...props} viewTransition={animate} />
}

interface CoverProps {
  project: Project
  eager?: boolean
}

export function ProjectCover({ project, eager = false }: CoverProps) {
  const moving = useViewTransitionState('/projects/' + project.slug)
  return (
    <span className={'cover cover-' + project.slug} style={{ viewTransitionName: moving ? 'cover-' + project.slug : undefined }}>
      <Artwork key={project.slug} src={project.cover} alt="" width="800" height="440"
        loading={eager ? 'eager' : 'lazy'} />
    </span>
  )
}

export function ProjectLink({ project, compact = false, eager = false }: { project: Project, compact?: boolean, eager?: boolean }) {
  const Heading = compact ? 'h3' : 'h2'
  const id = 'project-' + project.slug

  return (
    <article className="project-preview">
      <ProjectCover project={project} eager={eager} />
      <div className="project-copy">
        <Heading className="project-title">
          <ProjectAnchor className="project-link" to={'/projects/' + project.slug}
            id={id} aria-describedby={id + '-summary'}>
            {compact ? project.shortTitle ?? project.title : project.title}
            <ArrowRight aria-hidden="true" />
          </ProjectAnchor>
        </Heading>
        <p id={id + '-summary'}>{project.outcomes[0]}</p>
      </div>
    </article>
  )
}
