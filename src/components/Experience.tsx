import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, FolderGit2, GraduationCap } from 'lucide-react'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card, Tag } from './ui/Card'
import { experience, focusAreas } from '../data/experience'
import { accentStyle, type Accent } from '../lib/accent'

const typeIcon = {
  work: Briefcase,
  project: FolderGit2,
  activity: GraduationCap,
} as const

const typeAccent: Record<'work' | 'project' | 'activity', Accent> = {
  work: 'cyan',
  project: 'emerald',
  activity: 'violet',
}

const typeLabel: Record<'work' | 'project' | 'activity', string> = {
  work: 'Role',
  project: 'Project work',
  activity: 'Academic',
}

export function Experience() {
  const reduceMotion = useReducedMotion()

  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="02 / Experience"
        title="Where the time actually goes"
        description="One internship, plus a lot of project work — infrastructure, security and networking labs."
      />

      {/* Focus tiles */}
      <Reveal delay={0.05} className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((area) => (
          <Card key={area.label} interactive className="flex items-center gap-3 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-ink-600 bg-ink-800">
              <area.icon className="size-4 text-accent" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist-400">{area.label}</p>
              <p className="truncate text-[13px] text-mist-100">{area.value}</p>
            </div>
          </Card>
        ))}
      </Reveal>

      {/* Timeline */}
      <ol className="relative mt-12 min-w-0 space-y-6">
        {/* Spine */}
        <span
          aria-hidden="true"
          className="absolute left-[15px] top-2 hidden h-[calc(100%-1rem)] w-px bg-linear-to-b from-accent/50 via-ink-600 to-transparent sm:block"
        />

        {experience.map((entry, index) => {
          const Icon = typeIcon[entry.type]
          const accent = typeAccent[entry.type]

          return (
            <motion.li
              key={entry.id}
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24) }}
              className="relative min-w-0 sm:pl-14"
            >
              {/* Node */}
              <span
                style={accentStyle(accent, { border: 50, background: 14, glow: 40 })}
                className="absolute left-0 top-5 hidden size-8 place-items-center rounded-full border sm:grid"
                aria-hidden="true"
              >
                <Icon className="size-3.5 text-accent-color" />
              </span>

              <Card accent={accent} className="overflow-hidden">
                <div className="flex flex-col gap-3 border-b border-ink-700/70 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                      {typeLabel[entry.type]}
                    </p>
                    <h3 className="mt-1 text-lg text-mist-50">{entry.role}</h3>
                    <p className="mt-0.5 text-sm text-mist-300">
                      {entry.organisation}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  </div>
                  <span className="shrink-0 self-start rounded-md border border-ink-600 bg-ink-800/80 px-2.5 py-1 font-mono text-[11px] text-mist-200">
                    {entry.period}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-sm leading-relaxed text-mist-300">{entry.summary}</p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {entry.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-300">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent/70"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.tech?.length ? (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-ink-700/60 pt-4">
                      {entry.tech.map((tech) => (
                        <Tag key={tech} accent={accent}>
                          {tech}
                        </Tag>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Card>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}
