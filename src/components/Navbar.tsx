import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import * as Menu from '@radix-ui/react-dropdown-menu'
import { ArrowDown, ChevronDown, Mail, Menu as MenuIcon, Moon, Sun, X } from 'lucide-react'
import { mainLinks, moreLinks, primaryLinks } from '@/data/navbar'
import { Brand, ResumeLink } from './ProfileLinks'
import { SectionLink } from './SectionLink'

function DesktopMenu() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const active = moreLinks.find(({ to }) => pathname.toLowerCase().replace(/\/+$/, '') === to)

  useEffect(() => {
    const button = trigger.current
    if (!open || !button) return
    const observer = new ResizeObserver(() => {
      if (!button.offsetWidth) setOpen(false)
    })
    observer.observe(button)
    return () => observer.disconnect()
  }, [open])

  return (
    <nav className="primary-nav" aria-label="Main">
      {primaryLinks.map(({ label, to }) => <NavLink key={to} to={to}>{label}</NavLink>)}
      <Menu.Root modal={false} open={open} onOpenChange={setOpen}>
        <Menu.Trigger ref={trigger} className="more-toggle" data-active={!!active}
          aria-label={active ? active.label + ', more pages' : undefined}>
          {active?.label ?? 'More'} <ChevronDown size={15} aria-hidden="true" />
        </Menu.Trigger>
        <Menu.Content className="more-menu" sideOffset={10} align="start" collisionPadding={12}
          onCloseAutoFocus={event => {
            if (!trigger.current?.offsetWidth) {
              event.preventDefault()
              document.querySelector<HTMLButtonElement>('.menu-open')?.focus()
            } else if (document.activeElement?.closest('main, footer')) {
              // Route navigation has already moved focus to the new content.
              event.preventDefault()
            }
          }}>
          {moreLinks.map(({ label, to }) => (
            <Menu.Item key={to} asChild>
              <NavLink to={to}>{label}</NavLink>
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Root>
    </nav>
  )
}

function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()

  useEffect(() => {
    dialog.current?.close()
  }, [key])

  useEffect(() => {
    // Follow the CSS breakpoint, including changes in the user's text size.
    const button = trigger.current
    if (!button) return
    const observer = new ResizeObserver(() => {
      if (!button.offsetWidth && dialog.current?.open) {
        dialog.current.close()
        document.querySelector<HTMLButtonElement>('.more-toggle')?.focus()
      }
    })
    observer.observe(button)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <button ref={trigger} className="icon-link menu-open" aria-label="Open navigation" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <MenuIcon aria-hidden="true" />
      </button>
      <dialog className="nav-sheet" ref={dialog} aria-label="Site navigation"
        onClick={event => {
          const target = event.target as Element
          if (target === dialog.current || target.closest('a')) dialog.current?.close()
        }}>
        <div className="sheet-inner">
          <div className="sheet-top">
            <Brand />
            <button className="icon-link" aria-label="Close navigation" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile">
            <div>
              {mainLinks.map(({ label, to }) => <NavLink key={to} to={to}>{label}</NavLink>)}
            </div>
            <div className="sheet-secondary">
              {moreLinks.map(({ label, to }) => <NavLink key={to} to={to}>{label}</NavLink>)}
            </div>
          </nav>
          <div className="sheet-actions">
            <SectionLink className="button" to="#contact">Get in touch <ArrowDown aria-hidden="true" /></SectionLink>
            <ResumeLink />
          </div>
        </div>
      </dialog>
    </>
  )
}

interface NavbarProps {
  dark: boolean
  onToggle: () => void
}

export function Navbar({ dark, onToggle }: NavbarProps) {
  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Brand />
        <DesktopMenu />
        <div className="header-actions">
          <button className="icon-link" onClick={onToggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
            {dark ? <Sun strokeWidth={1.6} aria-hidden="true" /> : <Moon strokeWidth={1.7} aria-hidden="true" />}
          </button>
          <SectionLink className="text-link contact-jump" to="#contact" aria-label="Get in touch">
            <span>Get in touch</span>
            <ArrowDown aria-hidden="true" />
            <Mail className="mail-icon" aria-hidden="true" />
          </SectionLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
