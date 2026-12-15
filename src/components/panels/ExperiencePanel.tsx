import { Briefcase, GraduationCap, Users } from 'lucide-react'
import { experience, focusAreas } from '../../data/experience'
import type { PanelProps } from '../SectionOverlay'

const typeLabels: Record<string, string> = {
  work: 'Work',
  project: 'Project work',
  activity: 'Activity',
}

/**
 * The full timeline. `experience` in the terminal prints the same entries in a
 * condensed form — the facts come from `src/data/experience.ts` either way.
 */
export default function ExperiencePanel(_props: PanelProps) {
  const work = experience.filter((entry) => entry.type === 'work')
  const projects = experience.filter((entry) => entry.type === 'project')
  const activities = experience.filter((entry) => entry.type === 'activity')

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-base text-ws-100">Experience</h2>
        <p className="prose-panel">
          A Network and DevOps internship, plus project and community security work. Everything
          listed here is something I have actually done — no inflated titles, no invented metrics.
        </p>
      </header>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {focusAreas.slice(0, 4).map((area) => (
          <li key={area.label} className="rounded-md border border-ws-500 bg-ws-800/40 p-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ws-500">{area.label}</p>
            <p className="mt-1 text-[12.5px] text-ws-100">{area.value}</p>
          </li>
        ))}
      </ul>

      <Group title="Work" icon={Briefcase} entries={work} />
      <Group title="Project work" icon={GraduationCap} entries={projects} />
      {activities.length > 0 ? <Group title="Activity" icon={Users} entries={activities} /> : null}
    </article>
  )
}

function Group({
  title,
  icon: Icon,
  entries,
}: {
  title: string
  icon: typeof Briefcase
  entries: typeof experience
}) {
  if (entries.length === 0) return null

  return (
    <section className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ws-400">
        <Icon className="size-3.5 text-term-blue" aria-hidden="true" />
        {title}
      </h3>

      <ol className="flex flex-col gap-3">
        {entries.map((entry) => (
          <li key={entry.id} className="rounded-md border border-ws-500 bg-ws-800/40 p-4">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h4 className="text-[13.5px] text-ws-100">{entry.role}</h4>
              <span className="font-mono text-[11px] text-term-blue">{entry.organisation}</span>
              <span className="ml-auto font-mono text-[11px] text-ws-500">{entry.period}</span>
            </div>

            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ws-500">
              {typeLabels[entry.type]}
              {entry.location ? ` · ${entry.location}` : ''}
            </p>

            <p className="prose-panel mt-2">{entry.summary}</p>

            <ul className="mt-2.5 flex flex-col gap-1.5">
              {entry.responsibilities.map((responsibility) => (
                <li key={responsibility} className="flex gap-2 text-[12.5px] leading-relaxed text-ws-300">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-ws-500" aria-hidden="true" />
                  {responsibility}
                </li>
              ))}
            </ul>

            {entry.tech && entry.tech.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-1" aria-label="Technologies">
                {entry.tech.map((technology) => (
                  <li key={technology} className="chip">
                    {technology}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  )
}
