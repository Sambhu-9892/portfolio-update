import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../data/types'
import { getProjectLinks } from '../data/projects'
import { accentStyle } from '../lib/accent'

interface ProjectCardProps {
  project: Project
  /** `compact` fits the sidebar rail; `full` is used in the projects panel. */
  variant?: 'compact' | 'full'
  onOpen?: () => void
  /** Highlighted when opened from `project <id>` in the terminal. */
  highlighted?: boolean
}

/**
 * A project card.
 *
 * Repository and demo buttons only render when a real URL is configured —
 * there are no placeholder `#` links anywhere on this site.
 */
export function ProjectCard({ project, variant = 'full', onOpen, highlighted = false }: ProjectCardProps) {
  const links = getProjectLinks(project)
  const Icon = project.icon
  const compact = variant === 'compact'

  return (
    <article
      style={accentStyle(project.accent, { border: highlighted ? 70 : 22, background: highlighted ? 6 : 0 })}
      className={`group rounded-md border bg-ws-800/40 transition-colors duration-150 hover:border-ws-400 ${
        highlighted ? 'bg-ws-800' : ''
      } ${compact ? 'p-2.5' : 'p-4'}`}
    >
      <div className="flex items-start gap-2.5">
        <span
          style={accentStyle(project.accent, { background: 12, text: 100 })}
          className="grid size-7 shrink-0 place-items-center rounded border border-ws-500"
          aria-hidden="true"
        >
          <Icon className="size-3.5" />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className={`truncate text-ws-100 ${compact ? 'text-[12.5px]' : 'text-sm'}`}>{project.title}</h3>

          {!compact && project.kind ? (
            <p className="mt-0.5 font-mono text-[11px] text-ws-500">
              {project.kind}
              {project.status ? ` · ${project.status}` : ''}
            </p>
          ) : null}

          <p className={`mt-1 text-ws-400 ${compact ? 'line-clamp-2 text-[11.5px]' : 'text-[12.5px]'}`}>
            {project.summary}
          </p>
        </div>

        {onOpen ? (
          <button
            type="button"
            onClick={onOpen}
            aria-label={`Open details for ${project.title}`}
            className="btn-icon size-6 shrink-0"
            title={`project ${project.id}`}
          >
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Stack */}
      <ul className="mt-2.5 flex flex-wrap gap-1" aria-label="Technologies">
        {project.tech.slice(0, compact ? 4 : project.tech.length).map((technology) => (
          <li key={technology} className="chip">
            {technology}
          </li>
        ))}
        {compact && project.tech.length > 4 ? (
          <li className="chip text-ws-500">+{project.tech.length - 4}</li>
        ) : null}
      </ul>

      {/* Links — rendered only when configured */}
      {links.repoUrl || links.demoUrl ? (
        <div className="mt-3 flex items-center gap-2 border-t border-ws-500 pt-2.5">
          {links.repoUrl ? (
            <a
              href={links.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn font-mono text-[11px]"
            >
              <Github className="size-3.5" aria-hidden="true" />
              Code
            </a>
          ) : null}
          {links.demoUrl ? (
            <a href={links.demoUrl} target="_blank" rel="noreferrer noopener" className="btn font-mono text-[11px]">
              Live demo
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}
