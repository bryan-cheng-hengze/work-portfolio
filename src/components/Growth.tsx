import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { events, grades } from '@/data/events'
import { reveal } from '@/lib/motion'
import { PageLink } from './PageLink'

// The data runs newest first. The chart climbs from left to right.
const roles = events.filter(event => event.kind === 'Roles').reverse()
const recognition = events.filter(event => event.kind !== 'Roles')
const levels = roles.map(role => grades.indexOf(role.grade!))

export function Growth() {
  const [selected, setSelected] = useState(roles.length - 1)
  const tabs = useRef<HTMLDivElement>(null)
  const role = roles[selected]

  function move(event: KeyboardEvent) {
    const last = roles.length - 1
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected ? selected - 1 : last,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabs.current?.querySelectorAll('button')[next].focus()
  }

  return (
    <section id="milestones" className="wrap section growth" aria-labelledby="milestones-title">
      <div className="section-head" {...reveal()}>
        <h2 id="milestones-title">Milestones &amp; growth</h2>
        <PageLink to="/journey" className="text-link">View experience <ArrowRight aria-hidden="true" /></PageLink>
      </div>

      <div className="ladder" {...reveal()}>
        <div className="steps" role="tablist" aria-label="Roles at Fiuu" ref={tabs} onKeyDown={move}>
          {roles.map(({ title, date, grade }, index) => (
            <button key={date} role="tab" id={'role-' + index} className="step"
              aria-selected={index === selected} aria-controls="role-panel" tabIndex={index === selected ? 0 : -1}
              data-reached={index <= selected} onClick={() => setSelected(index)}
              style={{ '--level': levels[index], '--from': levels[index - 1] ?? 0, '--order': index } as CSSProperties}>
              <span className="step-label">
                <span className="step-grade" aria-hidden="true">{grade}</span>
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
