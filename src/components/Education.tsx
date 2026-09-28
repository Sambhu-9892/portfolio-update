import { BookOpen, CheckCircle2, FlaskConical, GraduationCap, Settings2, Waypoints } from 'lucide-react'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card, Tag } from './ui/Card'
import { academicProject, labTopology } from '../data/education'
import { education } from '../config'
import { accentStyle } from '../lib/accent'

export function Education() {
  return (
    <Section id="education">
      <SectionHeader
        eyebrow="08 / Education"
        title="Education and academic work"
        description="Where I studied, and the security project that came out of it."
        accent="violet"
      />

      <div className="mt-9 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Degrees */}
        <div className="min-w-0 space-y-4">
          {education.map((entry, index) => (
            <Reveal key={entry.institution} delay={0.05 + index * 0.06}>
              <Card accent="violet" className="p-6">
                <div className="flex items-start gap-4">
                  <span
                    style={accentStyle('violet', { border: 40, background: 12 })}
                    className="grid size-11 shrink-0 place-items-center rounded-xl border"
                  >
                    <GraduationCap className="size-5 text-accent-color" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                      {entry.status} · {entry.period}
                    </p>
                    <h3 className="mt-1 text-base text-mist-50">{entry.degree}</h3>
                    <p className="mt-0.5 text-sm text-mist-300">{entry.institution}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-mist-300">{entry.description}</p>

                {entry.focus.length > 0 ? (
                  <div className="mt-4 border-t border-ink-700/60 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                      Areas of focus
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {entry.focus.map((item) => (
                        <li key={item}>
                          <Tag accent="violet">{item}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Academic project */}
        <Reveal delay={0.1} className="min-w-0">
          <Card accent="cyan" className="h-full p-6">
            <div className="flex items-start gap-4">
              <span
                style={accentStyle('cyan', { border: 40, background: 12 })}
                className="grid size-11 shrink-0 place-items-center rounded-xl border"
              >
                <FlaskConical className="size-5 text-accent-color" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                  Academic project · {academicProject.approach} approach
                </p>
                <h3 className="mt-1 text-lg text-mist-50">{academicProject.title}</h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-mist-300">{academicProject.summary}</p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">Goals</p>
                <ul className="mt-2.5 space-y-1.5">
                  {academicProject.goals.map((goal) => (
                    <li key={goal} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-300">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-accent/80" aria-hidden="true" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                  Configurable parameters
                </p>
                <ul className="mt-2.5 space-y-2">
                  {academicProject.parameters.map((parameter) => (
                    <li
                      key={parameter.name}
                      className="rounded-lg border border-ink-600 bg-ink-900/60 px-3 py-2"
                    >
                      <p className="flex items-center gap-1.5 font-mono text-xs text-accent-soft">
                        <Settings2 className="size-3.5" aria-hidden="true" />
                        {parameter.name}
                      </p>
                      <p className="mt-0.5 text-[12px] text-mist-400">{parameter.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 flex gap-2.5 rounded-lg border border-ink-600 bg-ink-900/60 p-3 text-[12px] leading-relaxed text-mist-400">
              <BookOpen className="mt-px size-3.5 shrink-0" aria-hidden="true" />
              <span>{academicProject.note}</span>
            </p>
          </Card>
        </Reveal>
      </div>

      {/* Networking lab topology */}
      <Reveal delay={0.12} className="mt-4">
        <Card accent="violet" className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Waypoints className="size-5 text-violet-300" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                  Networking lab work
                </p>
                <h3 className="mt-0.5 text-base text-mist-50">{labTopology.summary}</h3>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <ul className="grid gap-2 sm:grid-cols-2">
              {labTopology.devices.map((device) => (
                <li
                  key={device.name}
                  className="rounded-lg border border-ink-600 bg-ink-900/60 px-3 py-2"
                >
                  <p className="font-mono text-xs text-mist-100">{device.name}</p>
                  <p className="mt-0.5 text-[12px] text-mist-400">{device.role}</p>
                </li>
              ))}
            </ul>

            <ul className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
              {labTopology.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-2 text-[13px] text-mist-300">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-violet-300/80" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </Reveal>
    </Section>
  )
}
