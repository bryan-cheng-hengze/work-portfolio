import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { events } from '@/data/events'
import { Timeline } from './Timeline'

export function HomeJourney() {
  return (
    <section id="milestones" className="wrap milestones" aria-labelledby="milestones-title">
      <div className="section-head">
        <h2 id="milestones-title">Milestones &amp; growth</h2>
        <Link to="/journey" className="text-link">Filter experience <ArrowRight aria-hidden="true" /></Link>
      </div>
      <Timeline items={events} grouped />
    </section>
  )
}
