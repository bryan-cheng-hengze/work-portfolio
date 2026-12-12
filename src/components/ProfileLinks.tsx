import { Download, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '@/data/profile'

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label={'BC — ' + profile.name + ' home'}>
      <span>BC</span>
    </Link>
  )
}

export function ResumeLink() {
  return (
    <a className="text-link" href={profile.resume} download={profile.name + ' - Resume.pdf'}
      aria-label="Download résumé (PDF)">
      Résumé <Download aria-hidden="true" />
    </a>
  )
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a className="icon-link" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56v-2.18c-3.27.7-3.96-1.39-3.96-1.39-.53-1.36-1.3-1.72-1.3-1.72-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.05 1.79 2.75 1.27 3.42.97.1-.76.41-1.27.75-1.56-2.6-.3-5.34-1.3-5.34-5.79 0-1.28.45-2.32 1.21-3.14-.12-.3-.52-1.49.12-3.1 0 0 .98-.32 3.23 1.2a11.17 11.17 0 0 1 5.88 0c2.25-1.52 3.23-1.2 3.23-1.2.64 1.61.24 2.8.12 3.1.76.82 1.21 1.86 1.21 3.14 0 4.5-2.74 5.49-5.35 5.78.42.37.8 1.08.8 2.19v3.2c0 .32.21.68.81.56A11.7 11.7 0 0 0 12 .6Z" />
        </svg>
      </a>
      <a className="icon-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <Linkedin size={25} strokeWidth={2.1} aria-hidden="true" />
      </a>
    </div>
  )
}
