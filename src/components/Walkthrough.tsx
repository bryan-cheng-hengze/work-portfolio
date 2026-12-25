import { Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { reveal } from '@/lib/motion'

export function Walkthrough({ title }: { title?: string }) {
  const subject = title ? 'Your project: ' + title : 'Your projects'

  return (
    <aside className="walkthrough" aria-label="Talk about this work" {...reveal()}>
      <p>I keep the details general here to protect confidential work. In a conversation I can go further into my decisions, the trade‑offs and what I learned.</p>
      <a className="button button-quiet" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent(subject)}>
        <Mail aria-hidden="true" /> Ask me about it
      </a>
    </aside>
  )
}
