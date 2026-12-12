import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Timeline } from '@/components/Timeline'
import { ResumeLink } from '@/components/ProfileLinks'
import { events } from '@/data/events'
import { useFilters } from '@/hooks/useFilters'

const filters = ['All', 'Roles', 'Awards', 'Education'] as const

export function JourneyPage() {
  const { params, updateFilters } = useFilters()
  const filter = filters.find(label => label.toLowerCase() === params.get('type')) ?? 'All'
  const visible = events.filter(event => filter === 'All' || filter === event.kind)

  return (
    <div className="wrap page experience">
      <div className="page-intro">
        <div className="experience-title">
          <h1>Experience</h1>
          <span role="status">{visible.length}{filter !== 'All' && ' of ' + events.length} milestones</span>
        </div>
        <p>I joined Fiuu as a data analyst intern in 2021. Today I lead the AI engineering team and guide how we use AI in payment operations.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter experience">
        {filters.map(label => (
          <button key={label} aria-pressed={label === filter}
            onClick={() => updateFilters({ type: label === 'All' ? '' : label.toLowerCase() })}>
            {label}
          </button>
        ))}
      </div>
      <Timeline items={visible} />
      <div className="actions">
        <ResumeLink />
        <Link to="/roadmap" className="text-link">Learning roadmap <ArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  )
}
