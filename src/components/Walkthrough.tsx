import { Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { reveal } from '@/lib/motion'

export function Walkthrough({ title }: { title?: string }) {
  const subject = title ? 'Project walkthrough – ' + title : 'Project walkthrough'

  return (
    <aside className="walkthrough" aria-label="Private walkthrough" {...reveal()}>
      <p>Some work is covered by non-disclosure agreements. I can walk you through the architecture, trade‑offs and results privately.</p>
      <a className="button button-quiet" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent(subject)}>
        <Mail aria-hidden="true" /> Email for a walkthrough
      </a>
    </aside>
  )
}
