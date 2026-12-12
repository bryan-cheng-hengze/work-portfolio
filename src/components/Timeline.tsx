import { ChevronDown } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import type { CareerEvent } from '@/data/events'

function revealMilestone(event: MouseEvent<HTMLElement>) {
  const summary = event.currentTarget
  const entry = summary.closest('details')
  // Wait for the native accordion to close the previous entry. When the new
  // one is taller than the viewport, keep its heading in view first.
  requestAnimationFrame(() => {
    if (!entry?.open || !entry.isConnected) return
    const header = document.querySelector('.masthead')?.getBoundingClientRect().bottom ?? 0
    const gap = parseFloat(getComputedStyle(entry).scrollMarginTop) || 0
    const { top, bottom } = entry.getBoundingClientRect()
    const spaceAbove = top - header - gap
    const clippedBelow = bottom + gap - window.innerHeight
    // Move only as far as necessary, never past the start of a tall entry.
    window.scrollBy({ top: Math.min(spaceAbove, Math.max(0, clippedBelow)), behavior: 'instant' })
  })
}

export function Timeline({ items, grouped = false }: { items: CareerEvent[], grouped?: boolean }) {
  // Experience filters temporarily remove rows. Remember explicit choices by
  // date, leaving the first row open by default in each new selection.
  const [choices, setChoices] = useState<Record<string, boolean>>({})

  function remember(date: string, open: boolean) {
    setChoices(previous => ({ ...previous, [date]: open }))
  }

  return (
    <ol className={grouped ? 'milestone-list' : 'timeline'} role="list">
      {items.map(({ date, title, detail, highlights }, index) => {
        const open = choices[date] ?? (index === 0)
        return (
          <li key={date}>
            <details name={grouped ? 'career-milestones' : undefined} open={open}
              onToggle={grouped ? undefined : event => {
                // History restoration and browser Find can also open a row.
                const next = event.currentTarget.open
                if (next !== open) remember(date, next)
              }}>
              <summary onClick={grouped ? revealMilestone : event => {
                // A quick filter change can unmount the row before native toggle fires.
                event.preventDefault()
                remember(date, !open)
              }}>
                <span className="event-date">{date}</span>
                <span className="event-title">{title}</span>
                <span className="event-detail">{detail}</span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <ul className="event-body" aria-label="Highlights">
                {highlights.map(line => <li key={line}>{line}</li>)}
              </ul>
            </details>
          </li>
        )
      })}
    </ol>
  )
}
