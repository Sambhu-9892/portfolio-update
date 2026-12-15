import { Github, Linkedin, Mail, MapPin, MessageSquare } from 'lucide-react'
import {
  assetUrl,
  availability,
  email,
  github,
  headline,
  linkedin,
  location,
  name,
  remoteWork,
  resumeFile,
  role,
} from '../config'
import { useAssetExists } from '../hooks/useAssetExists'
import { Avatar } from './Avatar'
import { ProjectCard } from './ProjectCard'
import { featuredProjects, projects } from '../data/projects'

interface ProfileBodyProps {
  /** Dock buttons dispatch the matching terminal command. */
  onRunCommand: (command: string) => void
  onViewAllProjects: () => void
  onOpenProject: (id: string) => void
}

/**
 * The profile rail: who this is, how to reach them, and a few projects to look
 * at. Shared by the desktop sidebar and the mobile sheet so the two can never
 * drift apart.
 */
export function ProfileBody({ onRunCommand, onViewAllProjects, onOpenProject }: ProfileBodyProps) {
  const hasResume = useAssetExists(resumeFile ? assetUrl(resumeFile) : '')
  const projectCount = projects.length

  return (
    <div className="flex flex-col gap-5 p-4">
      {/* Identity */}
      <div className="flex items-start gap-3">
        <Avatar />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm text-ws-100">{name}</h2>
          <p className="mt-0.5 truncate font-mono text-[11px] text-term-blue">{role}</p>
          <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-ws-500">
            <MapPin className="size-3 shrink-0" aria-hidden="true" />
            {location}
          </p>
        </div>
      </div>

      {/* Availability */}
      <div className="flex flex-wrap gap-1.5">
        {availability ? (
          <span className="chip chip-accent">
            <span className="status-dot" aria-hidden="true" />
            {availability}
          </span>
        ) : null}
        {remoteWork ? <span className="chip">{remoteWork}</span> : null}
      </div>

      <p className="text-[12.5px] leading-relaxed text-ws-400">{headline}</p>

      {/* Primary action */}
      <button type="button" className="btn btn-primary" onClick={() => onRunCommand('contact')}>
        <MessageSquare className="size-3.5" aria-hidden="true" />
        Get in touch
      </button>

      {/* Social */}
      <div className="flex items-center gap-2">
        {github ? (
          <a
            href={github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-icon size-8 border border-ws-500"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <Github className="size-4" aria-hidden="true" />
          </a>
        ) : null}
        {linkedin ? (
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-icon size-8 border border-ws-500"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <Linkedin className="size-4" aria-hidden="true" />
          </a>
        ) : null}
        {email ? (
          <a
            href={`mailto:${email}`}
            className="btn-icon size-8 border border-ws-500"
            aria-label="Email me"
            title={email}
          >
            <Mail className="size-4" aria-hidden="true" />
          </a>
        ) : null}

        {hasResume ? (
          <a
            href={assetUrl(resumeFile)}
            className="btn ml-auto font-mono text-[11px]"
            download
            title="Download résumé (PDF)"
          >
            résumé.pdf
          </a>
        ) : null}
      </div>

      {/* Featured projects */}
      <section aria-labelledby="featured-heading" className="border-t border-ws-500 pt-4">
        <div className="mb-2.5 flex items-baseline justify-between gap-2">
          <h3 id="featured-heading" className="font-mono text-[11px] uppercase tracking-[0.18em] text-ws-400">
            Featured
          </h3>
          <button
            type="button"
            onClick={onViewAllProjects}
            className="cursor-pointer font-mono text-[11px] text-term-blue transition-colors hover:text-term-cyan"
          >
            all {projectCount} projects →
          </button>
        </div>

        <ul className="flex flex-col gap-2">
          {featuredProjects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} variant="compact" onOpen={() => onOpenProject(project.id)} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
