import { RotateCw } from 'lucide-react'
import { profile } from '@/data/profile'

/** Shown when a page can't load, for example after a lost connection. */
export function ErrorPage() {
  return (
    <main className="wrap page missing">
      <div className="page-intro">
        <h1>This page couldn’t load</h1>
        <p>Check your connection and reload. If it happens again, you can still reach me by email.</p>
        <div className="actions">
          <button className="button button-accent" onClick={() => window.location.reload()}>Reload <RotateCw aria-hidden="true" /></button>
          <a className="text-link" href={'mailto:' + profile.email}>{profile.email}</a>
        </div>
      </div>
    </main>
  )
}
