import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { ArrowDown, Pause, Play } from 'lucide-react'
import { profile } from '@/data/profile'
import { step, useMotionAllowed } from '@/lib/motion'
import { SignalField } from '@/lib/signal'
import { SectionLink } from './PageLink'
import { ResumeLink, SocialLinks } from './ProfileLinks'

const pauseKey = 'signal-paused'

function savedPause() {
  try {
    return localStorage.getItem(pauseKey) === 'true'
  } catch {
    return false
  }
}

function Signal({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<SignalField>(null)
  const [visible, setVisible] = useState(true)
  const animate = useMotionAllowed()

  useEffect(() => {
    const node = canvas.current!
    const hero = node.closest('section')!
    const signal = field.current = new SignalField(node)
    signal.recolor()

    const text = hero.querySelector<HTMLElement>('.hero-copy')!
    const size = new ResizeObserver(() => {
      const stacked = text.offsetWidth > hero.offsetWidth * .8
      const { offsetTop, offsetHeight } = text.lastElementChild as HTMLElement
      signal.resize(stacked ? offsetTop + offsetHeight : undefined)
      // Lets a hero taller than the screen scroll to its end before it is covered.
      hero.style.setProperty('--hero-height', hero.offsetHeight + 'px')
    })
    size.observe(hero)
    size.observe(text)

    const theme = new MutationObserver(() => signal.recolor())
    theme.observe(document.documentElement, { attributeFilter: ['class'] })

    // The hero stays pinned beneath the page. Watch the space it started in.
    const view = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    view.observe(hero.previousElementSibling!)

    function track(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      const { left, top } = node.getBoundingClientRect()
      Object.assign(signal.pointer, { x: event.clientX - left, y: event.clientY - top, inside: true })
    }
    function leave() {
      signal.pointer.inside = false
    }
    hero.addEventListener('pointermove', track)
    hero.addEventListener('pointerleave', leave)

    return () => {
      signal.pause()
      size.disconnect()
      theme.disconnect()
      view.disconnect()
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [])

  useEffect(() => {
    if (!animate) field.current?.still()
    else if (paused || !visible) field.current?.pause()
    else field.current?.play()
  }, [animate, paused, visible])

  return <canvas ref={canvas} className="signal" aria-hidden="true" />
}

// The page slides over the pinned hero. A link reached by keyboard could sit
// underneath it, so bring the hero back first.
function uncover({ currentTarget, target }: FocusEvent<HTMLElement>) {
  const page = currentTarget.nextElementSibling?.getBoundingClientRect().top ?? Infinity
  if (target.getBoundingClientRect().bottom > page) window.scrollTo({ top: 0, behavior: 'instant' })
}

export function Hero() {
  const [paused, setPaused] = useState(savedPause)

  function togglePause() {
    setPaused(!paused)
    try {
      localStorage.setItem(pauseKey, String(!paused))
    } catch {
      // The control still works for this visit when storage is disabled.
    }
  }

  return (
    <>
      <div className="hero-space" aria-hidden="true" />
      <section className="hero" aria-labelledby="name" onFocusCapture={uncover}>
        <Signal paused={paused} />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1 id="name">
              <span className="unmask">Bryan</span>{' '}
              <span className="unmask" style={step(1)}>Cheng Hengze</span>
            </h1>
            <p className="hero-role enter" style={step(2)}>{profile.role}</p>
            <p className="enter" style={step(3)}>I lead a team building AI tools to help engineers resolve payment incidents. I’m open to engineering roles and select freelance projects.</p>
            <div className="actions enter" style={step(4)}>
              <SectionLink className="button button-accent" to="#work">Explore work <ArrowDown aria-hidden="true" /></SectionLink>
              <ResumeLink className="button button-quiet" />
              <SocialLinks />
            </div>
          </div>
        </div>
        <button className="icon-link signal-toggle" onClick={togglePause}
          aria-label={paused ? 'Play background animation' : 'Pause background animation'}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </section>
    </>
  )
}
