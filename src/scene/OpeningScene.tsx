import { useEffect, useRef, useState } from 'react'
import { motionAllowed } from '@/lib/motion'
import type { SceneMessage, SceneReply } from './worker'

interface Props {
  /** Called when the scene can't run, so a still image can take its place. */
  onFail: () => void
}

const scrollTimeline = import.meta.env.SSR || CSS.supports(
  '(timeline-scope: --intro) and (view-timeline: --intro) and (animation-range: contain 0% exit 50%)',
)

// About one update per 2–3 pixels on a phone. Extending the bottom of the
// observer lets it see movement even while the marker fills the screen.
const thresholds = Array.from({ length: 513 }, (_, index) => index / 512)

function camera(rect: DOMRectReadOnly, scene: DOMRectReadOnly) {
  // The top passes the viewport when the introduction fits. The move ends
  // when the next section, at the bottom of the marker, covers half the view.
  const distance = rect.height - window.innerHeight / 2
  const progress = distance > 0 ? Math.max(0, Math.min(1, -rect.top / distance)) : 0
  // At rest the wave never comes closer to the top of the picture than 19% of its
  // height, or 14% on a tall screen. Above that is only sky, with some room to spare.
  const sky = scene.height * (scene.width > scene.height * 1.15 ? .18 : .125)
  return { progress, visible: rect.bottom > 0, still: rect.bottom <= scene.top + sky }
}

/** The worker draws the wave. The page sends changes in view and input. */
export function OpeningScene({ onFail }: Props) {
  const place = useRef<HTMLDivElement>(null)
  const fail = useRef(onFail)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    fail.current = onFail
  })

  useEffect(() => {
    // A built page always starts with the scene. Leave when it is about to go.
    if (!motionAllowed()) return
    if (!('transferControlToOffscreen' in HTMLCanvasElement.prototype)) return fail.current()
    const holder = place.current!
    const hero = holder.closest('section')!
    const marker = hero.previousElementSibling!
    const root = document.documentElement
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    const tell = (change: SceneMessage) => worker.postMessage(change)
    // A canvas can move to a worker only once, so each start needs a new one.
    const canvas = document.createElement('canvas')
    holder.prepend(canvas)

    const isLight = () => root.classList.contains('light')
    let dimensions = { width: holder.clientWidth, height: holder.clientHeight, ratio: window.devicePixelRatio }
    const size = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width)
      const height = Math.round(entry.contentRect.height)
      const ratio = window.devicePixelRatio
      // Resetting the drawing buffer is expensive, even for an identical size.
      if (dimensions.width === width && dimensions.height === height && dimensions.ratio === ratio) return
      dimensions = { width, height, ratio }
      tell(dimensions)
    })

    let current = camera(marker.getBoundingClientRect(), holder.getBoundingClientRect())
    const view = new IntersectionObserver(entries => {
      const next = camera(entries[entries.length - 1].boundingClientRect, holder.getBoundingClientRect())
      if (next.progress === current.progress && next.visible === current.visible && next.still === current.still) return
      if (!scrollTimeline) hero.style.setProperty('--away', String(next.progress))
      current = next
      tell(next)
    }, { rootMargin: '0px 0px 99999px', threshold: thresholds })
    // The wave rests while nobody can see it, and is ready again one screen before it comes into view.
    // A short wait keeps quick tab switches free of work.
    let near = true
    let wait = 0
    function rest() {
      clearTimeout(wait)
      if (near && !document.hidden) tell({ resting: false })
      else wait = window.setTimeout(tell, 2000, { resting: true })
    }
    const reach = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting
      rest()
    }, { rootMargin: '100% 0px' })
    const theme = new MutationObserver(() => tell({ light: isLight() }))
    // The wave moves under the mouse, and under a finger that scrolls the page.
    const listening = new AbortController()
    const listener = { signal: listening.signal, passive: true }
    function point({ clientX, clientY }: { clientX: number, clientY: number }) {
      const { left, top, width, height } = holder.getBoundingClientRect()
      tell({ pointer: { x: (clientX - left) / width * 2 - 1, y: (clientY - top) / height * 2 - 1 } })
    }
    const leave = () => tell({ pointer: null })

    worker.onerror = () => fail.current()
    worker.onmessage = ({ data }: MessageEvent<SceneReply>) => {
      if (data === 'ready') setReady(true)
      else fail.current()
    }

    if (!scrollTimeline) hero.style.setProperty('--away', String(current.progress))
    const opened = root.dataset.arrival === 'back' || window.scrollY > innerHeight * .5
    const surface = canvas.transferControlToOffscreen()
    worker.postMessage({
      canvas: surface, ...dimensions, light: isLight(), resting: document.hidden, opened, ...current,
    } satisfies SceneMessage, [surface])
    view.observe(marker)
    reach.observe(marker)
    size.observe(holder)
    theme.observe(root, { attributeFilter: ['class'] })
    document.addEventListener('visibilitychange', rest, listener)
    // The browser can keep a page that the visitor left, and the worker would go on drawing there.
    // It holds the full picture, because the browser can stop the worker before a small one is drawn.
    window.addEventListener('pagehide', () => tell({ visible: false }), listener)
    window.addEventListener('pageshow', () => {
      rest()
      tell({ visible: current.visible })
    }, listener)
    // Browsers stop pointer events when a finger starts to scroll, but touch events go on.
    hero.addEventListener('pointermove', event => { if (event.pointerType !== 'touch') point(event) }, listener)
    hero.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') leave() }, listener)
    hero.addEventListener('touchstart', event => point(event.touches[0]), listener)
    hero.addEventListener('touchmove', event => point(event.touches[0]), listener)
    hero.addEventListener('touchend', leave, listener)
    hero.addEventListener('touchcancel', leave, listener)

    return () => {
      worker.terminate()
      canvas.remove()
      view.disconnect()
      reach.disconnect()
      clearTimeout(wait)
      size.disconnect()
      theme.disconnect()
      listening.abort()
      hero.style.removeProperty('--away')
    }
  }, [])

  return <div ref={place} className="scene" data-ready={ready} aria-hidden="true" />
}
