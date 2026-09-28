import { useState } from 'react'
import { ProjectCard } from './ProjectCard'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { featuredProjects, projects } from '../data/projects'
import type { Project } from '../data/types'

type Filter = 'all' | 'cybersecurity' | 'devops' | 'cloud'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'devops', label: 'DevOps' },
  { id: 'cloud', label: 'Cloud' },
]

function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {items.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter)

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="03 / Featured Projects"
        title="Things I built, and why"
        description="Each project opens up with the problem, the approach, an architecture sketch and the specific technical details. Scope notes are included where a project is a learning exercise rather than a production system."
      />

      {/* Spotlight: the two projects worth looking at first */}
      <Reveal delay={0.05} className="mt-9">
        <div className="grid gap-4 lg:grid-cols-2">
          {featuredProjects.slice(0, 2).map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} variant="spotlight" />
          ))}
        </div>
      </Reveal>

      {/* Filters */}
      <Reveal delay={0.08} className="mt-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg text-mist-50">All work</h3>
          <div
            role="group"
            aria-label="Filter projects"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 no-scrollbar sm:mx-0 sm:px-0"
          >
            {filters.map((item) => {
              const isActive = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
                    isActive
                      ? 'border-accent/50 bg-accent/12 text-accent-soft'
                      : 'border-ink-600 bg-ink-850/60 text-mist-300 hover:border-ink-500 hover:text-mist-100'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>

      <div className="mt-5">
        <ProjectGrid items={visible} />
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-xl border border-ink-600 bg-ink-850/60 p-6 text-center text-sm text-mist-400">
          No projects in this category yet.
        </p>
      ) : null}
    </Section>
  )
}
