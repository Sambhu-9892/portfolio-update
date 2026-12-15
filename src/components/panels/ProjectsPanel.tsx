import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import { ProjectCard } from '../ProjectCard'
import type { PanelProps } from '../SectionOverlay'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'devops', label: 'DevOps' },
  { id: 'cybersecurity', label: 'Security' },
  { id: 'cloud', label: 'Cloud' },
] as const

/**
 * The project gallery.
 *
 * Opening `project <id>` in the terminal scrolls the matching card into view and
 * highlights it, so the two halves of the site stay in sync.
 */
export default function ProjectsPanel({ focusProject, onRunCommand }: PanelProps) {
  const [filter, setFilter] = useState<(typeof categories)[number]['id']>('all')
  const cardRefs = useRef(new Map<string, HTMLElement>())

  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    if (!focusProject) return
    const card = cardRefs.current.get(focusProject)
    card?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [focusProject, filter])

  return (
    <article className="flex flex-col gap-4">
      <header className="flex flex-col gap-2">
        <h2 className="text-base text-ws-100">Projects</h2>
        <p className="prose-panel">
          {projects.length} projects, each with an honest note about what it is. Lab work is labelled
          as lab work, and a project with no published repository simply has no Code button.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by category">
        {categories.map((category) => {
          const count =
            category.id === 'all'
              ? projects.length
              : projects.filter((project) => project.category === category.id).length
          const isActive = filter === category.id

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              aria-pressed={isActive}
              className={`btn font-mono text-[11px] ${
                isActive ? 'border-term-blue/60 bg-term-blue/15 text-term-blue' : ''
              }`}
            >
              {category.label}
              <span className="text-ws-500">{count}</span>
            </button>
          )
        })}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {visible.map((project) => (
          <li key={project.id} ref={(node) => {
            if (node) cardRefs.current.set(project.id, node)
            else cardRefs.current.delete(project.id)
          }}>
            <ProjectCard
              project={project}
              highlighted={focusProject === project.id}
              onOpen={onRunCommand ? () => onRunCommand(`project ${project.id}`) : undefined}
            />
          </li>
        ))}
      </ul>

      <p className="flex items-center gap-1.5 font-mono text-[11px] text-ws-500">
        <ArrowDown className="size-3" aria-hidden="true" />
        Full detail for any project:
        <code className="text-term-green">project &lt;id&gt;</code>
        <ArrowUpRight className="size-3" aria-hidden="true" />
      </p>
    </article>
  )
}
