import { Github, Linkedin, Mail, MapPin, Phone, Rss, Twitter } from 'lucide-react'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card } from './ui/Card'
import { ResumeButton } from './ResumeButton'
import {
  currentRole,
  email,
  github,
  linkedin,
  location,
  name,
  phone,
  resumeFile,
  twitter,
} from '../config'
import { accentStyle } from '../lib/accent'

const socialButtons = [
  { key: 'email', icon: Mail, label: 'Email', href: email ? `mailto:${email}` : '', value: email },
  { key: 'phone', icon: Phone, label: 'Phone', href: phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '', value: phone },
  { key: 'github', icon: Github, label: 'GitHub', href: github, value: github },
  { key: 'linkedin', icon: Linkedin, label: 'LinkedIn', href: linkedin, value: linkedin },
  { key: 'twitter', icon: Twitter, label: 'X / Twitter', href: twitter, value: twitter },
].filter((item) => item.href !== '' && item.value)

/**
 * Static contact section. No backend, no form handler — a `mailto:` link is
 * the only mechanism, which is exactly what a GitHub Pages site can support.
 */
export function Contact() {
  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-2xl border border-ink-600 bg-ink-850/50 p-6 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 left-1/3 size-96 rounded-full bg-accent/8 blur-[100px]" />
          <div className="absolute -right-24 -bottom-24 size-80 rounded-full bg-violet-glow/8 blur-[100px]" />
        </div>

        <SectionHeader
          eyebrow="11 / Contact"
          title="Get in touch"
          description="Open to internships and junior roles in DevOps, cloud or security. If something in here was useful to you, or you want to talk infrastructure, my inbox is open."
          accent="cyan"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          {/* Left: how to reach me */}
          <div className="min-w-0">
            {socialButtons.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {socialButtons.map((button) => (
                  <li key={button.key} className="min-w-0">
                    <a
                      href={button.href}
                      target={button.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={button.href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                      className="surface surface-hover group flex items-center gap-3.5 p-4"
                    >
                      <span
                        style={accentStyle('cyan', { border: 40, background: 12 })}
                        className="grid size-9 shrink-0 place-items-center rounded-lg border"
                      >
                        <button.icon className="size-4 text-accent-color" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                          {button.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[13px] text-mist-100 group-hover:text-accent-soft">
                          {button.value.replace(/^https?:\/\/(www\.)?/, '')}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Card className="p-5">
                <p className="text-sm text-mist-300">
                  Contact details are not filled in yet. Add your email, GitHub and LinkedIn URLs to{' '}
                  <code className="rounded bg-ink-800 px-1.5 py-0.5 font-mono text-xs text-accent-soft">
                    src/config.ts
                  </code>{' '}
                  and the buttons appear here automatically.
                </p>
              </Card>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  style={accentStyle('cyan', { border: 45, background: 12 })}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-accent-soft transition-colors"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Send an email
                </a>
              ) : null}

              {/* Appears only once public/resume.pdf is added. */}
              <ResumeButton variant="secondary" />
            </div>

            <p className="mt-4 font-mono text-[11px] text-mist-400">
              Résumé: add your PDF at <code className="text-mist-300">public/{resumeFile}</code> — the button
              appears automatically once the file is deployed.
            </p>
          </div>

          {/* Right: details card */}
          <Reveal delay={0.08}>
            <Card accent="cyan" className="h-full p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span
                  style={accentStyle('cyan', { border: 45, background: 10 })}
                  className="grid size-12 place-items-center rounded-xl border font-mono text-sm font-bold text-accent-soft"
                >
                  SB
                </span>
                <div>
                  <p className="text-base text-mist-50">{name}</p>
                  <p className="font-mono text-[11px] text-accent-soft">{currentRole}</p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 border-t border-ink-700/60 pt-5">
                <div className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0 text-mist-400" aria-hidden="true" />
                  <dt className="sr-only">Phone</dt>
                  <dd className="text-[13px] text-mist-300">
                    <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-accent-soft">
                      {phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="size-4 shrink-0 text-mist-400" aria-hidden="true" />
                  <dt className="sr-only">Location</dt>
                  <dd className="text-[13px] text-mist-300">{location}</dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <Rss className="size-4 shrink-0 text-mist-400" aria-hidden="true" />
                  <dt className="sr-only">Interests</dt>
                  <dd className="text-[13px] text-mist-300">
                    Red teaming · Cloud security · DevSecOps · Networking
                  </dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-ink-700/60 pt-4 text-[12px] leading-relaxed text-mist-400">
                This site is a static build hosted on GitHub Pages — no server, no tracking, no forms. Any message
                you send goes straight to my mailbox.
              </p>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
