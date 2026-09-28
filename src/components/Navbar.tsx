import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { navItems } from '../data/navigation'
import { useActiveSection, useScrolled } from '../hooks/useScrollSpy'
import { email, github, initials, linkedin, name } from '../config'
import { accentStyle } from '../lib/accent'

const sectionIds = navItems.map((item) => item.id)

/** Sun/moon toggle. Persisted in localStorage and applied before paint. */
function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = window.localStorage.getItem('theme')
    return stored === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    window.localStorage.setItem('theme', theme)
  }, [theme])

  return { theme, toggle: () => setTheme((value) => (value === 'dark' ? 'light' : 'dark')) }
}

export function Navbar() {
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled(16)
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  // Close the mobile menu on Escape.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Prevent background scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-700/80 bg-ink-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="container-page flex h-16 items-center justify-between gap-4"
      >
        {/* Logo / home link */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-md py-1"
          aria-label={`${name} — back to top`}
          onClick={() => setOpen(false)}
        >
          <span
            style={accentStyle('cyan', { border: 45, background: 12, glow: 45 })}
            className="grid size-8 place-items-center rounded-lg border font-mono text-xs font-bold text-accent-soft transition-transform duration-300 group-hover:scale-105"
          >
            {initials}
          </span>
          <span className="hidden text-sm font-semibold text-mist-50 sm:block">
            Samyam<span className="text-mist-400">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive ? 'text-mist-50' : 'text-mist-300 hover:text-mist-50'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300 transition-colors hover:border-ink-500 hover:text-mist-50"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          {github ? (
            <a
              href={github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Github className="size-4" />
            </a>
          ) : null}
          {linkedin ? (
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Linkedin className="size-4" />
            </a>
          ) : null}
          {email ? (
            <a
              href={`mailto:${email}`}
              aria-label="Send an email"
              className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300 transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Mail className="size-4" />
            </a>
          ) : null}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-200 md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-ink-700/70 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 rounded-lg px-3 py-3 text-base transition-colors ${
                      active === item.id ? 'text-accent-soft' : 'text-mist-200 hover:bg-ink-800'
                    }`}
                  >
                    <span className="font-mono text-xs text-mist-400">
                      0{navItems.indexOf(item) + 1}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex items-center gap-2 border-t border-ink-700/70 px-3 pt-4">
                <button
                  type="button"
                  onClick={toggle}
                  className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300"
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                >
                  {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
                </button>
                {github ? (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="GitHub profile"
                    className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300"
                  >
                    <Github className="size-4" />
                  </a>
                ) : null}
                {linkedin ? (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="LinkedIn profile"
                    className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300"
                  >
                    <Linkedin className="size-4" />
                  </a>
                ) : null}
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    aria-label="Send an email"
                    className="grid size-9 place-items-center rounded-lg border border-ink-600 text-mist-300"
                  >
                    <Mail className="size-4" />
                  </a>
                ) : null}
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
