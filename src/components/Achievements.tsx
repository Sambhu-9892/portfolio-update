import { Medal } from 'lucide-react'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card } from './ui/Card'
import { achievements, quickStats } from '../data/achievements'
import { accentStyle } from '../lib/accent'

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeader
        eyebrow="09 / Achievements"
        title="Things that went well"
        description="Competitions, disclosure work, and a real vulnerability found in a production system."
        accent="amber"
      />

      {/* Stat row */}
      <Reveal delay={0.05} className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <Card key={stat.label} accent="amber" className="p-4">
            <p className="font-mono text-2xl font-semibold text-amber-300">{stat.value}</p>
            <p className="mt-1 text-[12px] leading-snug text-mist-300">{stat.label}</p>
          </Card>
        ))}
      </Reveal>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {achievements.map((achievement, index) => (
          <Reveal key={achievement.id} delay={0.08 + index * 0.06}>
            <Card accent="amber" className="h-full p-5">
              <div className="flex items-start gap-3.5">
                <span
                  style={accentStyle('amber', { border: 40, background: 12 })}
                  className="grid size-9 shrink-0 place-items-center rounded-lg border"
                >
                  <achievement.icon className="size-4 text-accent-color" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-medium text-mist-50">{achievement.title}</h3>
                  {achievement.period ? (
                    <p className="mt-0.5 font-mono text-[11px] text-mist-400">{achievement.period}</p>
                  ) : null}
                </div>
              </div>

              <p className="mt-3.5 text-[13px] leading-relaxed text-mist-300">{achievement.description}</p>

              <ul className="mt-3.5 space-y-1.5 border-t border-ink-700/60 pt-3.5">
                {achievement.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-mist-300">
                    <Medal className="mt-0.5 size-3.5 shrink-0 text-amber-300/70" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
