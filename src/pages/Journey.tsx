import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { PageLink } from '@/components/PageLink'
import { ResumeLink } from '@/components/ProfileLinks'
import { Timeline } from '@/components/Timeline'
import { events } from '@/data/events'
import { useFilters } from '@/hooks/useFilters'
import { reveal, useMotionAllowed } from '@/lib/motion'

const filters = ['All', 'Roles', 'Awards', 'Education'] as const

export function JourneyPage() {
  const { params, updateFilters } = useFilters()
  const animate = useMotionAllowed()
  const settle = useRef(0)
  const filter = filters.find(label => label.toLowerCase() === params.get('type')) ?? 'All'
  const visible = events.filter(event => filter === 'All' || filter === event.kind)

  function choose(label: typeof filters[number]) {
    if (label === filter) return
    // Name the rows only while they move, so page changes still fade as one.
    const { dataset } = document.documentElement
    dataset.filtering = ''
    window.clearTimeout(settle.current)
    settle.current = window.setTimeout(() => delete dataset.filtering, 700)
    updateFilters({ type: label === 'All' ? '' : label.toLowerCase() }, { viewTransition: animate })
  }

  useEffect(() => () => {
    window.clearTimeout(settle.current)
    delete document.documentElement.dataset.filtering
  }, [])

  return (
    <div className="wrap page experience">
      <PageIntro title="Experience">
        <p>I joined Fiuu as a data analyst intern in 2021. Today I lead the AI engineering team and guide how we use AI in payment operations.</p>
      </PageIntro>
      <div className="experience-controls" {...reveal(3)}>
        <div className="filters" role="group" aria-label="Filter experience">
          {filters.map(label => (
            <button key={label} aria-pressed={label === filter} onClick={() => choose(label)}>
              {label === filter && <span className="filter-marker" aria-hidden="true" />}
              <span>{label}</span>
            </button>
          ))}
        </div>
        <span className="count" role="status">{visible.length}{filter !== 'All' && ' of ' + events.length} milestones</span>
      </div>
      <Timeline items={visible} />
      <div className="actions page-links">
        <ResumeLink className="button button-quiet" />
        <PageLink to="/roadmap" className="text-link">Learning roadmap <ArrowRight aria-hidden="true" /></PageLink>
      </div>
    </div>
  )
}
