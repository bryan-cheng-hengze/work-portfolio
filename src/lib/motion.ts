import { useSyncExternalStore, type CSSProperties } from 'react'

// The build renders the pages without a browser. It draws them with motion.
const server = import.meta.env.SSR
const allowed = server ? null! : window.matchMedia('(prefers-reduced-motion: no-preference)')

function subscribe(onChange: () => void) {
  allowed.addEventListener('change', onChange)
  return () => allowed.removeEventListener('change', onChange)
}

export const motionAllowed = () => allowed.matches

/** Follows the visitor's system preference, including changes while the page is open. */
export function useMotionAllowed() {
  return useSyncExternalStore(subscribe, motionAllowed, () => true)
}

// The area reaches far above the viewport, so a jump down the page also shows
// what it skipped.
const entrances = server ? null! : new IntersectionObserver(entries => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue
    target.setAttribute('data-shown', '')
    entrances.unobserve(target)
  }
}, { rootMargin: '99999px 0px -48px' })

function watch(node: HTMLElement | null) {
  if (!node) return
  entrances.observe(node)
  return () => entrances.unobserve(node)
}

/** Spread onto an element that should arrive when it scrolls into view. */
export function reveal(order = 0) {
  return { ref: watch, 'data-reveal': '', style: { '--order': order } as CSSProperties }
}

/** Sets the place of an `.enter` or `.unmask` element in the page's opening sequence. */
export function step(order: number) {
  return { '--order': order } as CSSProperties
}
