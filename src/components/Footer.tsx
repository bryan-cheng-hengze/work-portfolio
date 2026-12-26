import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import day from '@/assets/scene/day-closing-1920.avif'
import dayLarge from '@/assets/scene/day-closing-3840.avif'
import dayTall from '@/assets/scene/day-closing-tall.avif'
import night from '@/assets/scene/night-closing-1920.avif'
import nightLarge from '@/assets/scene/night-closing-3840.avif'
import nightTall from '@/assets/scene/night-closing-tall.avif'
import { profile } from '@/data/profile'
import { reveal } from '@/lib/motion'
import { SectionLink } from './PageLink'
import { ResumeLink } from './ProfileLinks'

const closings = [
  { theme: 'night', small: night, large: nightLarge, tall: nightTall },
  { theme: 'day', small: day, large: dayLarge, tall: dayTall },
]
const channels = [
  { name: 'GitHub', href: profile.github },
  { name: 'LinkedIn', href: profile.linkedin },
  { name: 'X', href: profile.x },
]

function EmailLink() {
  const [name, domain] = profile.email.split('@')
  const address = useRef<HTMLSpanElement>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 3500)
    return () => window.clearTimeout(timer)
  }, [message])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Email copied')
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setMessage('Copy the selected email address')
    }
  }

  return (
    <div className="email">
      <a href={'mailto:' + profile.email}><span ref={address}>{name}<wbr />@{domain}</span></a>
      <button className="icon-link" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
        {message === 'Email copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <span className="copy-feedback" role="status">{message}</span>
    </div>
  )
}

export function Footer() {
  // The build leaves out the year, which can change, and the pictures, which
  // would slow down the app's own download.
  const [live, setLive] = useState(false)
  useEffect(() => setLive(true), [])

  return (
    <footer id="contact" className="site-footer" tabIndex={-1} aria-labelledby="contact-title">
      <div className="closing" aria-hidden="true">
        {/* The hidden one of the two is never downloaded. */}
        {live && closings.map(({ theme, small, large, tall }) => (
          <picture className={theme} key={theme}>
            <source media="(max-aspect-ratio: 5/8)" srcSet={tall} />
            {/* The picture covers the footer, so a high footer needs a wider one. */}
            <img src={small} srcSet={`${small} 1920w, ${large} 3840w`} sizes="max(100vw, min(178vh, 103rem))"
              alt="" loading="lazy" decoding="async" />
          </picture>
        ))}
      </div>
      <div className="wrap closing-text">
        <div className="contact" {...reveal()}>
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>I’m open to leadership and engineering roles in AI and data, and to select freelance projects.</p>
          </div>
          <div>
            <EmailLink />
            <div className="contact-links">
              {channels.map(({ name, href }) => (
                <a className="text-link" href={href} key={href} target="_blank" rel="noopener noreferrer">
                  {name} <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
              <ResumeLink />
            </div>
          </div>
        </div>
        <div className="signature">
          <span>© {live && new Date().getFullYear()} {profile.name}</span>
          <SectionLink to="#top" className="text-link">Back to top <ArrowUp aria-hidden="true" /></SectionLink>
        </div>
      </div>
    </footer>
  )
}
