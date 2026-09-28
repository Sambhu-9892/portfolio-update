import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, MapPin, Send, Sparkles } from 'lucide-react'
import { LinkButton } from './ui/Button'
import { Terminal, type TerminalLine } from './Terminal'
import { ResumeButton } from './ResumeButton'
import {
  availability,
  email,
  github,
  headline,
  initials,
  linkedin,
  location,
  name,
  role,
} from '../config'
import { accentStyle } from '../lib/accent'

const terminalLines: TerminalLine[] = [
  { command: 'whoami', output: 'samyam-bista' },
  { command: 'focus', output: 'cybersecurity + devops' },
  { command: 'skills --list', output: 'docker kubernetes aws linux python' },
  { command: 'currently_learning', output: 'red-team | cloud-security | devsecops', comment: '# ongoing' },
]

export function Hero() {
  const reduceMotion = useReducedMotion()
  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-dvh items-center pt-28 pb-16 sm:pt-32"
    >
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 grid-bg animate-grid-drift opacity-40" />
        <div className="absolute inset-0 noise opacity-30" />
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[70rem] -translate-x-1/2 rounded-full bg-accent/8 blur-[120px]" />
        <div className="absolute right-[-10rem] top-40 h-[28rem] w-[28rem] rounded-full bg-violet-glow/8 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* ---------------------------------------------------------- Copy */}
          <div className="min-w-0">
            <motion.p
              {...fade(0)}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-850/70 px-3 py-1.5 font-mono text-[11px] text-mist-300"
            >
              <span className="animate-pulse-ring size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {availability}
            </motion.p>

            <motion.h1 {...fade(0.06)} className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              <span className="text-mist-50">Hi, I’m </span>
              <span className="text-gradient">{name}</span>
            </motion.h1>

            <motion.p
              {...fade(0.12)}
              className="mt-4 font-mono text-base text-accent-soft sm:text-lg"
            >
              {role}
            </motion.p>

            <motion.p
              {...fade(0.18)}
              className="mt-5 max-w-xl text-base leading-relaxed text-mist-300 sm:text-lg"
            >
              {headline}
            </motion.p>

            <motion.p {...fade(0.22)} className="mt-3 max-w-xl text-sm leading-relaxed text-mist-400 sm:text-base">
              I like taking things apart to see why they break — a network that stops resolving, a pipeline that
              fails at 2am, or a piece of code that should never have reached production.
            </motion.p>

            {/* Meta */}
            <motion.div
              {...fade(0.28)}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-mist-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Open to internships &amp; junior roles
              </span>
            </motion.div>

            {/* Actions */}
            <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="#projects" variant="primary">
                View projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </LinkButton>

              {email ? (
                <LinkButton href={`mailto:${email}`} variant="secondary">
                  <Mail className="size-4" aria-hidden="true" />
                  Contact me
                </LinkButton>
              ) : null}

              {github ? (
                <LinkButton href={github} variant="secondary" external aria-label="GitHub profile">
                  <Github className="size-4" aria-hidden="true" />
                  GitHub
                </LinkButton>
              ) : null}

              {linkedin ? (
                <LinkButton href={linkedin} variant="secondary" external aria-label="LinkedIn profile">
                  <Linkedin className="size-4" aria-hidden="true" />
                  LinkedIn
                </LinkButton>
              ) : null}

              <ResumeButton variant="ghost" />
            </motion.div>

            {/* Focus strip */}
            <motion.dl
              {...fade(0.4)}
              className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink-700 bg-ink-700 sm:grid-cols-4"
            >
              {[
                { label: 'Domain', value: 'BCCS · 6th sem' },
                { label: 'Focus', value: 'Security + DevOps' },
                { label: 'Cloud', value: 'AWS' },
                { label: 'Based in', value: 'Kathmandu, NP' },
              ].map((item) => (
                <div key={item.label} className="bg-ink-900/90 px-3.5 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-mist-400">{item.label}</dt>
                  <dd className="mt-0.5 text-[13px] font-medium text-mist-100">{item.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ------------------------------------------------------ Terminal */}
          <motion.div
            {...(reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.97, y: 20 },
                  animate: { opacity: 1, scale: 1, y: 0 },
                  transition: { duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] as const },
                })}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 hidden rounded-3xl bg-linear-to-br from-accent/10 via-transparent to-violet-glow/10 blur-2xl sm:block"
            />
            <Terminal lines={terminalLines} />

            {/* Quick links under the terminal */}
            <div
              style={accentStyle('cyan', { border: 22, background: 4 })}
              className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border px-4 py-3"
            >
              <Send className="size-3.5 text-accent" aria-hidden="true" />
              <p className="font-mono text-[11px] text-mist-400">
                Want the details? Jump to{' '}
                <a href="#projects" className="text-accent-soft underline-offset-4 hover:underline">
                  projects
                </a>{' '}
                or{' '}
                <a href="#contact" className="text-accent-soft underline-offset-4 hover:underline">
                  get in touch
                </a>
                .
              </p>
              <span
                aria-hidden="true"
                className="ml-auto hidden font-mono text-[10px] tracking-widest text-mist-400 sm:block"
              >
                {initials}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
