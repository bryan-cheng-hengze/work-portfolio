import type { FocusEvent } from 'react'
import type { Project } from '@/data/projects'
import { ProjectCard } from './ProjectCard'

// A project further down can cover the one that receives keyboard focus. Scroll
// to the place where that project has the screen to itself.
function uncover({ currentTarget: reel, target }: FocusEvent<HTMLElement>) {
  const card = target.closest<HTMLElement>('.card')
  if (!card || !target.matches(':focus-visible')) return
  const { position, top } = getComputedStyle(card)
  if (position !== 'sticky') return
  const gap = parseFloat(getComputedStyle(reel).rowGap)
  let start = reel.getBoundingClientRect().top
  for (const other of reel.children) {
    if (other === card) break
    start += (other as HTMLElement).offsetHeight + gap
  }
  if (start < parseFloat(top)) window.scrollBy({ top: start - parseFloat(top), behavior: 'instant' })
}

/** The selected projects, shown one screen at a time. */
export function ProjectReel({ projects }: { projects: Project[] }) {
  return (
    <div className="cards reel" onFocusCapture={uncover}>
      {projects.map(project => <ProjectCard key={project.slug} project={project} heading="h3" wide />)}
    </div>
  )
}
