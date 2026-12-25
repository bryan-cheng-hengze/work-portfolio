import { useEffect, useRef, useState } from 'react'
import type { SceneMessage, SceneReply } from './worker'

interface Props {
  /** Called when the scene can't run, so a still image can take its place. */
  onFail: () => void
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** The live scene behind the introduction. A worker draws it, so that it never
    holds up the page. */
export function OpeningScene({ onFail }: Props) {
  const place = useRef<HTMLDivElement>(null)
  const fail = useRef(onFail)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    fail.current = onFail
  })

  useEffect(() => {
    const holder = place.current!
    const hero = holder.closest('section')!
    const sheet = hero.nextElementSibling as HTMLElement
    const root = document.documentElement
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
    const tell = (change: SceneMessage) => worker.postMessage(change)
    // A canvas can move to a worker only once, so each start needs a new one.
    const canvas = document.createElement('canvas')
    holder.prepend(canvas)
    let frame = 0
    let progress = 0

    const isLight = () => root.classList.contains('light')
    const measure = () => ({
      width: holder.clientWidth, height: holder.clientHeight, ratio: window.devicePixelRatio || 1,
    })

    // The camera moves until the page has covered half of the scene.
    function follow() {
      const { innerHeight: height } = window
      const hold = parseFloat(getComputedStyle(sheet).marginTop)
      const reached = clamp((height + hold - sheet.getBoundingClientRect().top) / (hold + height * .5))
      if (reached === progress) return
      progress = reached
      hero.style.setProperty('--away', progress.toFixed(4))
      tell({ progress })
    }
    function watch() {
      frame = requestAnimationFrame(watch)
      follow()
    }
    function rest() {
      cancelAnimationFrame(frame)
      frame = 0
    }

    // The hero stays pinned beneath the page. Watch the space it covers instead.
    const view = new IntersectionObserver(([{ isIntersecting: visible }]) => {
      tell({ visible })
      if (visible && !frame) watch()
      else if (!visible) rest()
    })
    const size = new ResizeObserver(() => tell(measure()))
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

    follow()
    const opened = root.dataset.arrival === 'back' || window.scrollY > innerHeight * .5
    const surface = canvas.transferControlToOffscreen()
    worker.postMessage({
      canvas: surface, ...measure(), light: isLight(), opened, progress,
    } satisfies SceneMessage, [surface])
    view.observe(hero.previousElementSibling!)
    size.observe(holder)
    theme.observe(root, { attributeFilter: ['class'] })
    // Browsers stop pointer events when a finger starts to scroll, but touch events go on.
    hero.addEventListener('pointermove', event => { if (event.pointerType !== 'touch') point(event) }, listener)
    hero.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') leave() }, listener)
    hero.addEventListener('touchstart', event => point(event.touches[0]), listener)
    hero.addEventListener('touchmove', event => point(event.touches[0]), listener)
    hero.addEventListener('touchend', leave, listener)
    hero.addEventListener('touchcancel', leave, listener)

    return () => {
      rest()
      worker.terminate()
      canvas.remove()
      view.disconnect()
      size.disconnect()
      theme.disconnect()
      listening.abort()
      hero.style.removeProperty('--away')
    }
  }, [])

  return <div ref={place} className="scene" data-ready={ready} aria-hidden="true" />
}
