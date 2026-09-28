import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Info,
  Minus,
  Plus,
} from 'lucide-react'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { Card, Tag } from './ui/Card'
import { getProjectLinks } from '../data/projects'
import type { Project } from '../data/types'
import { accentStyle } from '../lib/accent'

interface ProjectCardProps {
  project: Project
  /** `spotlight` is the large hero treatment used for featured projects. */
  variant?: 'default' | 'spotlight'
  index?: number
}

export function ProjectCard({ project, variant = 'default', index = 0 }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const links = getProjectLinks(project)
  const Icon = project.icon
  const isSpotlight = variant === 'spotlight'
  const hasLinks = Boolean(links.repoUrl || links.demoUrl || links.caseStudyUrl)

  const animation = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.5, delay: Math.min(index * 0.07, 0.3) },
      }

  return (
    <motion.article {...animation} className={isSpotlight ? 'lg:col-span-2' : ''}>
      <Card
        accent={project.accent}
        className={`relative h-full overflow-hidden ${isSpotlight ? 'sm:p-7' : 'p-5'}`}
      >
        {/* Hover glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: 'var(--accent-color)', opacity: 0.14 }}
        />

        {/* Header */}
        <div className="relative flex items-start gap-4">
          <span
            style={accentStyle(project.accent, { border: 40, background: 12 })}
            className="grid size-11 shrink-0 place-items-center rounded-xl border"
          >
            <Icon className="size-5 text-accent-color" aria-hidden="true" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {project.kind ? (
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                  {project.kind}
                </span>
              ) : null}
              {project.status ? (
                <span
                  style={accentStyle(project.accent, { border: 30, background: 8, text: 90 })}
                  className="rounded border px-1.5 py-px font-mono text-[10px]"
                >
                  {project.status}
                </span>
              ) : null}
            </div>

            <h3
              className={`mt-1 text-mist-50 group-hover:text-accent-color transition-colors ${
                isSpotlight ? 'text-xl sm:text-2xl' : 'text-base'
              }`}
            >
              {project.title}
            </h3>

            <p className={`mt-2 leading-relaxed text-mist-300 ${isSpotlight ? 'text-sm sm:text-base' : 'text-[13px]'}`}>
              {project.summary}
            </p>
          </div>
        </div>

        {/* Tech tags */}
        <ul className="relative mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, isSpotlight ? project.tech.length : 5).map((tech) => (
            <li key={tech}>
              <Tag accent={project.accent}>{tech}</Tag>
            </li>
          ))}
          {!isSpotlight && project.tech.length > 5 ? (
            <li>
              <Tag className="text-mist-400">+{project.tech.length - 5}</Tag>
            </li>
          ) : null}
        </ul>

        {/* Expand / links */}
        <div className="relative mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={`project-details-${project.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono text-xs text-mist-200 transition-colors hover:border-ink-500 hover:text-mist-50"
          >
            {open ? <Minus className="size-3.5" aria-hidden="true" /> : <Plus className="size-3.5" aria-hidden="true" />}
            {open ? 'Hide details' : 'How it works'}
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs text-mist-400 transition-colors hover:text-mist-100"
          >
            <Info className="size-3.5" aria-hidden="true" />
            {project.architectureLabel ?? 'Architecture'}
          </button>

          {/* Buttons only render when a real URL is configured */}
          {links.repoUrl ? (
            <a
              href={links.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono text-xs text-mist-200 transition-colors hover:border-ink-500 hover:text-mist-50"
            >
              <Github className="size-3.5" aria-hidden="true" />
              Code
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          ) : null}

          {links.demoUrl ? (
            <a
              href={links.demoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono text-xs text-mist-200 transition-colors hover:border-ink-500 hover:text-mist-50"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              Live demo
            </a>
          ) : null}

          {!hasLinks ? (
            <span className="ml-auto font-mono text-[10px] text-mist-400">links coming soon</span>
          ) : null}
        </div>

        {/* Details */}
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id={`project-details-${project.id}`}
              key="details"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden"
            >
              <div className="mt-5 space-y-5 border-t border-ink-700/70 pt-5">
                {/* Problem / Solution */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Problem</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-mist-300">{project.problem}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Solution</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-mist-300">{project.solution}</p>
                  </div>
                </div>

                {/* Diagram */}
                <div
                  style={accentStyle(project.accent, { border: 20, background: 3 })}
                  className="rounded-xl border p-4"
                >
                  <ArchitectureDiagram
                    steps={project.architecture}
                    label={project.architectureLabel}
                    accent={project.accent}
                    direction={isSpotlight ? 'horizontal' : 'vertical'}
                  />
                </div>

                {/* Highlights */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Key points</p>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-300">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] size-1.5 shrink-0 rounded-full"
                          style={{ background: 'var(--accent-color)' }}
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Scope note — keeps claims honest */}
                {project.scopeNote ? (
                  <p className="flex gap-2.5 rounded-lg border border-ink-600 bg-ink-900/60 p-3 text-[12px] leading-relaxed text-mist-400">
                    <FileText className="mt-px size-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-mist-300">Scope: </span>
                      {project.scopeNote}
                    </span>
                  </p>
                ) : null}

                {/* Optional write-up */}
                {links.caseStudyUrl ? (
                  <a
                    href={links.caseStudyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-soft underline-offset-4 hover:underline"
                  >
                    <FileText className="size-3.5" aria-hidden="true" />
                    Read the write-up
                  </a>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

      </Card>
    </motion.article>
  )
}
