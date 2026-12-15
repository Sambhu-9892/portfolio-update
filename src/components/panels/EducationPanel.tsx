import { BookOpen, FlaskConical } from 'lucide-react'
import { education } from '../../config'
import { academicProject, labTopology } from '../../data/education'
import type { PanelProps } from '../SectionOverlay'

/** University, higher secondary, and the two projects worth detailing. */
export default function EducationPanel(_props: PanelProps) {
  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h2 className="text-base text-ws-100">Education</h2>
        <p className="prose-panel">
          Sixth-semester {education[0].program} at {education[0].institution}, Kathmandu — with the
          course project and lab work that the rest of this portfolio grew out of.
        </p>
      </header>

      <ol className="flex flex-col gap-3">
        {education.map((record) => (
          <li
            key={record.institution}
            className={`rounded-md border p-4 ${record.highlight ? 'border-term-blue/40 bg-term-blue/5' : 'border-ws-500 bg-ws-800/40'}`}
          >
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h3 className="text-[13.5px] text-ws-100">{record.institution}</h3>
              <span className="font-mono text-[11px] text-term-blue">{record.program}</span>
              <span className="ml-auto font-mono text-[11px] text-ws-500">{record.period}</span>
            </div>

            <p className="mt-1 text-[12.5px] text-ws-300">{record.degree}</p>
            <p className="mt-0.5 font-mono text-[11px] text-ws-500">
              {record.status}
              {record.location ? ` · ${record.location}` : ''}
            </p>

            {record.description ? <p className="prose-panel mt-2">{record.description}</p> : null}

            {record.focus.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-1" aria-label="Focus areas">
                {record.focus.map((area) => (
                  <li key={area} className="chip">
                    {area}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>

      {/* Course project */}
      <section className="flex flex-col gap-2.5">
        <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ws-400">
          <FlaskConical className="size-3.5 text-term-blue" aria-hidden="true" />
          Course project · {academicProject.approach}
        </h3>

        <div className="rounded-md border border-ws-500 bg-ws-800/40 p-4">
          <h4 className="text-[13.5px] text-ws-100">{academicProject.title}</h4>
          <p className="prose-panel mt-1.5">{academicProject.summary}</p>

          <ul className="mt-3 flex flex-col gap-1.5">
            {academicProject.goals.map((goal) => (
              <li key={goal} className="flex gap-2 text-[12.5px] leading-relaxed text-ws-300">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-term-blue" aria-hidden="true" />
                {goal}
              </li>
            ))}
          </ul>

          <ul className="mt-3 flex flex-wrap gap-1" aria-label="Stack">
            {academicProject.stack.map((technology) => (
              <li key={technology} className="chip">
                {technology}
              </li>
            ))}
          </ul>

          <p className="mt-3 text-[11.5px] leading-relaxed text-ws-500">{academicProject.note}</p>
        </div>
      </section>

      {/* Networking lab */}
      <section className="flex flex-col gap-2.5">
        <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ws-400">
          <BookOpen className="size-3.5 text-term-blue" aria-hidden="true" />
          Networking lab
        </h3>

        <div className="rounded-md border border-ws-500 bg-ws-800/40 p-4">
          <p className="prose-panel">{labTopology.summary}</p>

          <ul className="mt-3 flex flex-wrap gap-1">
            {labTopology.devices.map((device) => (
              <li key={device.name} className="chip">
                {device.name}
                <span className="text-ws-500">{device.role}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-3 flex flex-wrap gap-1">
            {labTopology.topics.map((topic) => (
              <li key={topic} className="chip">
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
