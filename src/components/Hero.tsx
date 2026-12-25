import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { ArrowDown } from 'lucide-react'
import { profile } from '@/data/profile'
import { step, useMotionAllowed } from '@/lib/motion'
import { OpeningScene } from '@/scene/OpeningScene'
import { SectionLink } from './PageLink'
import { ResumeLink, SocialLinks } from './ProfileLinks'

const canDraw = 'transferControlToOffscreen' in HTMLCanvasElement.prototype

// The scene stays pinned while the page slides over it. A link reached by
// keyboard could be faded or underneath, so bring the introduction back first.
function uncover() {
  if (window.scrollY > 40) window.scrollTo({ top: 0, behavior: 'instant' })
}

export function Hero() {
  const hero = useRef<HTMLElement>(null)
  const [supported, setSupported] = useState(canDraw)
  const live = useMotionAllowed() && supported

  useEffect(() => {
    const node = hero.current!
    // Lets an introduction taller than the screen scroll to its end before it is covered.
    const size = new ResizeObserver(([entry]) => node.style.setProperty('--hero-height', entry.contentRect.height + 'px'))
    size.observe(node)
    return () => size.disconnect()
  }, [])

  function focus({ target }: FocusEvent<HTMLElement>) {
    if (target.matches(':focus-visible')) uncover()
  }

  return (
    <div className="opening">
      <div className="hero-space" aria-hidden="true" />
      <section ref={hero} className="hero" data-live={live || undefined} aria-labelledby="name" onFocusCapture={focus}>
        {live
          ? <OpeningScene onFail={() => setSupported(false)} />
          : <div className="scene scene-still" aria-hidden="true" />}
        <div className="wrap hero-inner">
          <h1 id="name" className="dawn"><span>Bryan</span> <span>Cheng Hengze</span></h1>
          <div className="hero-copy">
            <p className="hero-role enter" style={step(0)}>{profile.role}</p>
            <p className="enter" style={step(1)}>I lead the team behind AI and data platforms for payments, from live event streams to the models, agents and dashboards people rely on.</p>
          </div>
          <div className="actions enter" style={step(2)}>
            <SectionLink className="button button-accent" to="#work">Explore work <ArrowDown aria-hidden="true" /></SectionLink>
            <ResumeLink className="button button-quiet" />
            <SocialLinks />
          </div>
        </div>
      </section>
    </div>
  )
}
