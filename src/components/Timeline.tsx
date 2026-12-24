import { Award, BriefcaseBusiness, GraduationCap, Plus } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import type { CareerEvent } from '@/data/events'

const kinds = { Roles: BriefcaseBusiness, Awards: Award, Education: GraduationCap }

export function Timeline({ items }: { items: CareerEvent[] }) {
  // Filters temporarily remove rows. Remember explicit choices by date, leaving
  // the first row open by default in each new selection.
  const [choices, setChoices] = useState<Record<string, boolean>>({})

  function remember(date: string, open: boolean) {
    setChoices(previous => ({ ...previous, [date]: open }))
  }

  return (
    <ol className="timeline" role="list">
      {items.map(({ date, title, detail, highlights, kind }, index) => {
        const Icon = kinds[kind]
        const open = choices[date] ?? (index === 0)
        // Print each year once, beside its latest entry.
        const year = date.slice(-4)
        const newYear = !index || year !== items[index - 1].date.slice(-4)
        return (
          <li key={date} style={{ '--name': 'event-' + date.toLowerCase().replace(' ', '-') } as CSSProperties}>
            <details open={open}
              onToggle={event => {
                // History restoration and browser Find can also open a row.
                const next = event.currentTarget.open
                if (next !== open) remember(date, next)
              }}>
              <summary onClick={event => {
                // A quick filter change can unmount the row before native toggle fires.
                event.preventDefault()
                remember(date, !open)
              }}>
                <span className="event-year" aria-hidden="true" data-now={date === 'Now'}>{newYear && year}</span>
                <span className="event-date"><Icon aria-hidden="true" /> {date === 'Now' ? 'Current role' : date}</span>
                <span className="event-title">{title}</span>
                <span className="event-detail">{detail}</span>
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
  )
}
