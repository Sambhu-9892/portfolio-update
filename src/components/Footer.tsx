import { Github, Linkedin, Mail, Twitter, ArrowUp } from 'lucide-react'
import { email, github, linkedin, name, role, twitter } from '../config'
import { navItems } from '../data/navigation'

const socials = [
  { key: 'github', icon: Github, href: github, label: 'GitHub' },
  { key: 'linkedin', icon: Linkedin, href: linkedin, label: 'LinkedIn' },
  { key: 'twitter', icon: Twitter, href: twitter, label: 'X / Twitter' },
  { key: 'email', icon: Mail, href: email ? `mailto:${email}` : '', label: 'Email' },
].filter((social) => social.href !== '')

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-700/70 py-10">
      <div className="container-page">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-mist-50">{name}</p>
            <p className="mt-1 font-mono text-[11px] text-mist-400">{role}</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-mist-400">
              Static site built with React, Vite and Tailwind CSS, deployed automatically to GitHub Pages.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Sections</p>
              <ul className="mt-3 space-y-1.5">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[13px] text-mist-300 transition-colors hover:text-accent-soft"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {socials.length > 0 ? (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Elsewhere</p>
                <ul className="mt-3 space-y-1.5">
                  {socials.map((social) => (
                    <li key={social.key}>
                      <a
                        href={social.href}
                        target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                        className="inline-flex items-center gap-2 text-[13px] text-mist-300 transition-colors hover:text-accent-soft"
                      >
                        <social.icon className="size-3.5" aria-hidden="true" />
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Top</p>
              <a
                href="#home"
                className="mt-3 inline-flex items-center gap-2 text-[13px] text-mist-300 transition-colors hover:text-accent-soft"
              >
                <ArrowUp className="size-3.5" aria-hidden="true" />
                Back to top
              </a>
            </div>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-ink-700/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-mist-400">
            © {year} {name}. Built with React + Tailwind CSS.
          </p>
          <p className="font-mono text-[11px] text-mist-400">
            {navItems.length} sections · no trackers · no backend
          </p>
        </div>
      </div>
    </footer>
  )
}
