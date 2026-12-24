import { Link, NavLink, useLocation, type LinkProps, type NavLinkProps } from 'react-router-dom'
import { useMotionAllowed } from '@/lib/motion'

/** Opens another page with a transition, or immediately when motion is reduced. */
export function PageLink(props: LinkProps) {
  return <Link {...props} viewTransition={useMotionAllowed()} />
}

/** A navigation link whose current-page marker slides between destinations. */
export function PageNavLink({ children, ...props }: Omit<NavLinkProps, 'children'> & { children: string }) {
  return (
    <NavLink {...props} viewTransition={useMotionAllowed()}>
      {({ isActive }) => <>{children}{isActive && <span className="nav-marker" aria-hidden="true" />}</>}
    </NavLink>
  )
}

/** A jump within this page. It keeps the visitor's filters and scrolls smoothly. */
export function SectionLink({ to, onClick, ...props }: Omit<LinkProps, 'to'> & { to: `#${string}` }) {
  const { search } = useLocation()
  return (
    <Link {...props} to={{ search, hash: to }} onClick={event => {
      onClick?.(event)
      const root = document.documentElement
      root.dataset.gliding = ''
      const stop = () => {
        delete root.dataset.gliding
        window.removeEventListener('scrollend', stop)
        window.clearTimeout(timer)
      }
      // The fallback covers a jump that has nowhere to scroll.
      const timer = window.setTimeout(stop, 1200)
      window.addEventListener('scrollend', stop)
    }} />
  )
}
