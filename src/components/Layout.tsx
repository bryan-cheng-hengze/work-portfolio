import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom'
import { navigation } from '@/data/navbar'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { useMotionAllowed } from '@/lib/motion'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { SectionLink } from './PageLink'

function pageTitle(pathname: string) {
  const path = pathname.toLowerCase().replace(/\/+$/, '')
  if (!path) return profile.name + ' | AI and data systems for payments'
  const page = navigation.find(link => link.to === path)
  const work = projects.find(project => '/projects/' + project.slug === path)
  const title = work?.title ?? page?.label ?? 'Page not found'
  return title + ' | ' + profile.name
}

interface ReturnPoint {
  selector: string
  disclosures: boolean[]
}

function returnSelector(link: HTMLAnchorElement) {
  // A closed menu can't receive focus. Return to the button that opened it.
  if (link.closest('dialog')) return '.menu-open'
  if (link.closest('[role="menu"]')) return '.more-toggle'
  if (link.matches('.skip-link')) return '.skip-link'
  if (link.id) return '#' + CSS.escape(link.id)
  const region = link.closest('main') ? 'main' : link.closest('footer') ? 'footer' : '.masthead'
  return region + ' a[href="' + CSS.escape(link.getAttribute('href')!) + '"]'
}

function menuButton() {
  const mobile = document.querySelector<HTMLElement>('.menu-open')
  return mobile?.offsetWidth ? mobile : document.querySelector<HTMLElement>('.more-toggle')
}

export function Layout() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const { hash, pathname, key } = useLocation()
  const action = useNavigationType()
  const returnTargets = useRef(new Map<string, ReturnPoint>())

  const animate = useMotionAllowed()
  const shownPath = useRef(pathname)

  function toggleAppearance({ currentTarget }: MouseEvent) {
    const root = document.documentElement
    const theme = dark ? 'light' : 'dark'
    const apply = () => {
      root.classList.replace(dark ? 'dark' : 'light', theme)
      const ground = getComputedStyle(root).getPropertyValue('--ground').trim()
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ground)
      flushSync(() => setDark(!dark))
    }
    try {
      localStorage.setItem('vite-ui-theme', theme)
    } catch {
      // Appearance changes still work when storage is disabled.
    }
    if (!animate || !document.startViewTransition) return apply()

    // Spread the new colors out from the button.
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    const [x, y] = [left + width / 2, top + height / 2]
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.dataset.themeChange = ''
    const change = document.startViewTransition(apply)
    change.ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => { /* The browser skipped the transition. The theme still changed. */ })
    change.finished.finally(() => delete root.dataset.themeChange)
  }

  function rememberLink(event: MouseEvent) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!(event.target instanceof Element)) return
    const link = event.target.closest<HTMLAnchorElement>('a[href]')
    if (!link || link.hasAttribute('download') || link.target || link.origin !== location.origin) return
    returnTargets.current.set(key, {
      selector: returnSelector(link),
      disclosures: Array.from(document.querySelectorAll<HTMLDetailsElement>('main details'), item => item.open),
    })
  }

  useEffect(() => {
    document.title = pageTitle(pathname)
  }, [pathname])

  useLayoutEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    // Going Back returns to a page the visitor has already seen arrive.
    document.documentElement.dataset.arrival = action === 'POP' ? 'back' : 'new'
  }, [action, pathname])

  useLayoutEffect(() => {
    // Filter changes keep typing focus. Activating the same hash again also
    // replaces the URL, but still needs to focus the destination.
    if (action === 'REPLACE' && !hash) return
    const previous = action === 'POP' && returnTargets.current.get(key)
    if (previous) {
      // This entry's URL also restores the active filter and therefore the same rows.
      document.querySelectorAll<HTMLDetailsElement>('main details').forEach((item, index) => {
        if (index < previous.disclosures.length) item.open = previous.disclosures[index]
      })
      const link = document.querySelector<HTMLElement>(previous.selector)
      const origin = link && !link.offsetWidth ? menuButton() : link
      if (origin) {
        origin.focus({ preventScroll: true })
        if (!origin.closest('.masthead')) origin.scrollIntoView({ block: 'nearest' })
        return
      }
    }
    const target = hash.slice(1) || (action === 'PUSH' && 'content')
    if (target) document.getElementById(target)?.focus({ preventScroll: true })
  }, [action, hash, key])

  return (
    <div id="top" tabIndex={-1} onClickCapture={rememberLink}>
      <SectionLink className="button skip-link" to="#content">Skip to content</SectionLink>
      <Navbar dark={dark} onToggle={toggleAppearance} />
      <main id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
