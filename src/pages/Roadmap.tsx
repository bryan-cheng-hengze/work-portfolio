import { Circle, CircleCheck, CircleDashed } from 'lucide-react'
import { PageIntro } from '@/components/PageIntro'
import { roadmap } from '@/data/roadmap'
import { reveal } from '@/lib/motion'

const statuses = {
  'in-progress': { label: 'In progress', Icon: CircleDashed },
  planned: { label: 'Planned', Icon: Circle },
  completed: { label: 'Completed', Icon: CircleCheck },
}

const goals = roadmap.flatMap(group => group.goals)

export function RoadmapPage() {
  return (
    <div className="wrap page roadmap">
      <PageIntro title="Learning roadmap">
        <p>I’m studying React patterns and software testing now. My longer-term goals are system design and technical leadership.</p>
        <ul className="status-summary" aria-label="Goals by status">
          {Object.entries(statuses).map(([status, { Icon, label }]) => {
            const count = goals.filter(goal => goal.status === status).length
            if (!count) return null
            return (
              <li key={status} className={status}>
                <Icon aria-hidden="true" /> {label} ({count})
              </li>
            )
          })}
        </ul>
      </PageIntro>
      <div className="horizons">
        {roadmap.map((group, index) => (
          <section key={group.horizon} {...reveal(index)}>
            <h2>{group.horizon}</h2>
            <p>{group.category}</p>
            <ul>
              {group.goals.map(goal => {
                const { Icon, label } = statuses[goal.status]
                return (
                  <li key={goal.title} className="goal">
                    <h3>{goal.title}</h3>
                    <p>{goal.description}</p>
                    <span className={'status ' + goal.status}><Icon aria-hidden="true" /> {label}</span>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
