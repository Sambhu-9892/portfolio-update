import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card } from './ui/Card'
import { activities, leadership, transferableSkills } from '../data/leadership'
import { accentStyle } from '../lib/accent'

export function Leadership() {
  return (
    <Section id="leadership">
      <SectionHeader
        eyebrow="10 / Leadership"
        title="Outside the terminal"
        description="Committee work, events and sport. Organising a large group of people for two days takes the same planning as running a maintenance window — and I enjoy both."
        accent="amber"
      />

      <div className="mt-9 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Leadership roles */}
        <div className="min-w-0 space-y-4">
          {leadership.map((item, index) => (
            <Reveal key={item.id} delay={0.05 + index * 0.06}>
              <Card accent="amber" className="p-5">
                <div className="flex items-start gap-4">
                  <span
                    style={accentStyle('amber', { border: 40, background: 12 })}
                    className="grid size-10 shrink-0 place-items-center rounded-lg border"
                  >
                    <item.icon className="size-4.5 text-accent-color" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base text-mist-50">{item.role}</h3>
                      <span className="rounded border border-ink-600 px-1.5 py-px font-mono text-[10px] text-mist-300">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-amber-300/90">{item.organisation}</p>
                    <p className="mt-3 text-[13px] leading-relaxed text-mist-300">{item.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-300">
                          <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber-300/70" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}

          {/* Transferable skills */}
          <Reveal delay={0.12}>
            <Card className="p-5">
              <p className="eyebrow">What that translates to</p>
              <ul className="mt-3 space-y-2.5">
                {transferableSkills.map((skill) => (
                  <li key={skill.label} className="flex items-start gap-2.5">
                    <skill.icon className="mt-0.5 size-4 shrink-0 text-mist-400" aria-hidden="true" />
                    <p className="text-[13px] leading-relaxed text-mist-300">
                      <span className="font-medium text-mist-100">{skill.label}</span>
                      <span className="text-mist-400"> — {skill.note}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>

        {/* Activities */}
        <div className="min-w-0 space-y-4">
          {activities.map((activity, index) => (
            <Reveal key={activity.id} delay={0.08 + index * 0.06}>
              <Card accent={activity.accent} className="p-5">
                <div className="flex items-center gap-3">
                  <span
                    style={accentStyle(activity.accent, { border: 40, background: 12 })}
                    className="grid size-9 shrink-0 place-items-center rounded-lg border"
                  >
                    <activity.icon className="size-4 text-accent-color" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-mist-50">{activity.title}</h3>
                    <p className="mt-0.5 text-[12px] text-mist-400">{activity.summary}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-1.5 border-t border-ink-700/60 pt-4">
                  {activity.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-300">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] size-1.5 shrink-0 rounded-full"
                        style={{ background: 'var(--accent-color)' }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
