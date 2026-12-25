import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react'
import { ArrowRight, ArrowUp, Plus } from 'lucide-react'
import { events, grades } from '@/data/events'
import { reveal, useMotionAllowed } from '@/lib/motion'
import { PageLink } from './PageLink'

// Both charts climb in career order. Read the mobile highlights newest first.
const roles = events.filter(event => event.kind === 'Roles').reverse().map((role, index, history) => {
  const level = grades.indexOf(role.grade)
  const previous = history[index - 1]
  return {
    ...role, index, level,
    name: role.grade === 'Intern' ? role.title + ' Intern' : role.title.replace(` (${role.grade})`, ''),
    // Joining full-time after the internship and changing teams at E1 were not promotions.
    promoted: index > 0 && previous.grade !== 'Intern' && level > grades.indexOf(previous.grade),
  }
})
const newestFirst = [...roles].reverse()
const promotions = roles.filter(role => role.promoted)
const recognition = events.filter(event => event.kind !== 'Roles')

// One stop per role, one rise per grade. The control points keep each landing level.
const intervals = roles.length - 1
const rises = grades.length - 1
const profile = roles.map(({ index, level }) => index === 0 ? `M0 ${level}`
  : `C${index - .5} ${roles[index - 1].level} ${index - .5} ${level} ${index} ${level}`).join(' ')

function CareerPlot() {
  return (
    <div className="career-plot">
      {promotions.length > 0 && (
        <p><b>{promotions.length} {promotions.length === 1 ? 'promotion' : 'promotions'}</b> since {promotions[0].date}</p>
      )}
      <svg viewBox={`0 0 ${intervals} ${rises}`} preserveAspectRatio="none" aria-hidden="true">
        <g transform={`translate(0 ${rises}) scale(1 -1)`} fill="none" stroke="currentColor">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={profile} transform={`scale(1 ${(i + 1) / 15})`}
              vectorEffect="non-scaling-stroke" opacity={(i + 1) * .03} />
          ))}
          <path d={profile} vectorEffect="non-scaling-stroke" strokeWidth="2" />
        </g>
      </svg>
    </div>
  )
}

function CareerMark({ promoted }: { promoted: boolean }) {
  return (
    <span className="career-mark">
      {promoted && <ArrowUp role="img" aria-label="Promotion" strokeWidth={2.5} />}
    </span>
  )
}

function nextIndex(key: string, current: number, orientation: 'vertical' | 'horizontal') {
  if (current < 0) return
  const last = roles.length - 1
  const vertical = orientation === 'vertical'
  if (key === 'Home') return 0
  if (key === 'End') return last
  if (key === (vertical ? 'ArrowDown' : 'ArrowRight')) return current === last ? 0 : current + 1
  if (key === (vertical ? 'ArrowUp' : 'ArrowLeft')) return current ? current - 1 : last
}

function CareerPath() {
  const animate = useMotionAllowed()

  // A tap on the graph may open a role well below the fold.
  function showRow(event: MouseEvent<HTMLElement>) {
    const row = event.currentTarget
    if (row.closest('[open]') || row.getBoundingClientRect().bottom < innerHeight * .65) return
    row.scrollIntoView({ block: 'center', behavior: animate ? 'smooth' : 'instant' })
  }

  function move(event: KeyboardEvent<HTMLOListElement>) {
    const rows = Array.from(event.currentTarget.querySelectorAll('summary'))
    const next = nextIndex(event.key, rows.indexOf(event.target as HTMLElement), 'vertical')
    if (next === undefined) return
    event.preventDefault()
    rows[next].focus()
  }

  return (
    <div className="career-path" style={{ '--intervals': intervals, '--rises': rises } as CSSProperties}>
      <p>I went from intern to associate manager at Fiuu in under five years.</p>
      <CareerPlot />
      <ol role="list" aria-label="Roles at Fiuu" onKeyDown={move}>
        {newestFirst.map(({ date, name, grade, summary, level, index, highlights, promoted }) => {
          const year = date.slice(-4)
          return (
            <li key={date} style={{ '--level': level, '--index': index } as CSSProperties}>
              <details>
                <summary onClick={showRow}>
                  {/* The plotted point and the row share a single native disclosure. */}
                  <span className="path-point" aria-hidden="true">
                    <CareerMark promoted={promoted} />
                    <span>{year}</span>
                  </span>
                  <span className="path-year">{year}{date !== 'Now' && <small>{date.slice(0, 3)}</small>}</span>
                  <CareerMark promoted={promoted} />
                  <strong>{name}</strong>
                  <span className="path-result">{summary}</span>
                  <span className="path-date">{date === 'Now' ? 'Current role' : date} · {grade}</span>
                  <Plus className="event-toggle" aria-hidden="true" />
                </summary>
                <div className="event-body">
                  <ul aria-label="Highlights">
                    {highlights.map(line => <li key={line}>{line}</li>)}
                  </ul>
                </div>
              </details>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function Growth() {
  const [selected, setSelected] = useState(roles.length - 1)
  const tabs = useRef<HTMLDivElement>(null)
  const role = roles[selected]

  function move(event: KeyboardEvent) {
    const next = nextIndex(event.key, selected, 'horizontal')
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabs.current?.querySelectorAll('button')[next].focus()
  }

  return (
    <section id="milestones" className="wrap section growth" aria-labelledby="milestones-title">
      <div className="section-head" {...reveal()}>
        <h2 id="milestones-title">Milestones &amp; growth</h2>
        <CareerPath />
        <PageLink to="/journey" className="text-link">View experience <ArrowRight aria-hidden="true" /></PageLink>
      </div>

      <div className="ladder" {...reveal()}>
        <div className="steps" role="tablist" aria-label="Roles at Fiuu" ref={tabs} onKeyDown={move}>
          {roles.map(({ title, date, level }, index) => (
            <button key={date} role="tab" id={'role-' + index} className="step"
              aria-selected={index === selected} aria-controls="role-panel" tabIndex={index === selected ? 0 : -1}
              data-reached={index <= selected} onClick={() => setSelected(index)}
              style={{ '--level': level, '--from': roles[index - 1]?.level ?? 0, '--order': index } as CSSProperties}>
              <span className="step-label">
                <span className="step-title">{title}</span>
                <span className="step-date">{date}</span>
              </span>
              <span className="step-block" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="role" role="tabpanel" id="role-panel" aria-labelledby={'role-' + selected} tabIndex={0}>
          <div className="role-body" key={selected}>
            <h3>{role.title}</h3>
            <p>{role.detail}, {role.date === 'Now' ? 'current role' : role.date}</p>
            <ul>
              {role.highlights.map(line => <li key={line}>{line}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="recognition">
        <h3 {...reveal()}>Awards and education</h3>
        <ul>
          {recognition.map(({ title, date, detail }, index) => (
            <li key={date} {...reveal(index % 3)}>
              <span className="recognition-date">{date}</span>
              <strong>{title}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
