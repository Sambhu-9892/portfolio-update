import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Section, SectionHeader } from './ui/Section'
import { Reveal } from './ui/Reveal'
import { Card } from './ui/Card'
import { skillCategories } from '../data/skills'
import { allSkillNames } from '../data/skills'
import { accentStyle, type Accent } from '../lib/accent'

/** Small rotating status dot on hover, purely decorative. */
function SkillPill({ name, note, accent }: { name: string; note?: string; accent: Accent }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.li
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.18 }}
      style={accentStyle(accent, { border: 20, background: 3 })}
      className="group/skill relative overflow-hidden rounded-lg border border-ink-600 bg-ink-800/50 px-3 py-2 transition-colors duration-200 hover:border-ink-500"
    >
      {/* Accent wash on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-0 opacity-0 transition-opacity duration-300 group-hover/skill:opacity-100"
        style={{
          background:
            'radial-gradient(120% 120% at 50% 0%, color-mix(in oklab, var(--accent-color) 16%, transparent), transparent 70%)',
        }}
      />
      <p className="relative text-[13px] font-medium text-mist-100">{name}</p>
      {note ? <p className="relative mt-0.5 text-[11px] leading-snug text-mist-400">{note}</p> : null}
    </motion.li>
  )
}

export function Skills() {
  const [activeId, setActiveId] = useState<string>(skillCategories[0].id)
  const activeCategory = skillCategories.find((category) => category.id === activeId) ?? skillCategories[0]

  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="04 / Skills"
        title="Tools I reach for"
        description="Grouped by what I use them for. No invented percentages — just what I actually work with, and what I use it for."
      />

      {/* Category selector */}
      <Reveal delay={0.05} className="mt-8">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {skillCategories.map((category) => {
            const isActive = category.id === activeId
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`skill-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls="skill-panel"
                onClick={() => setActiveId(category.id)}
                style={isActive ? accentStyle(category.accent, { border: 50, background: 12, text: 100 }) : undefined}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'text-accent-color'
                    : 'border-ink-600 bg-ink-850/60 text-mist-300 hover:border-ink-500 hover:text-mist-100'
                }`}
              >
                <category.icon className="size-3.5" aria-hidden="true" />
                {category.title}
              </button>
            )
          })}
        </div>
      </Reveal>

      {/* Active category panel */}
      <Reveal delay={0.08} className="mt-4" enabled={false}>
        <div
          key={activeCategory.id}
          id="skill-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${activeCategory.id}`}
          className="surface min-w-0 p-5 sm:p-7"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="flex items-center gap-2.5 text-lg text-mist-50">
              <activeCategory.icon className="size-5 text-accent" aria-hidden="true" />
              {activeCategory.title}
            </h3>
            <p className="font-mono text-[11px] text-mist-400">
              {activeCategory.groups.reduce((total, group) => total + group.items.length, 0)} items
            </p>
          </div>
          <p className="mt-2 text-sm text-mist-300">{activeCategory.description}</p>

          <div className="mt-6 space-y-6">
            {activeCategory.groups.map((group) => (
              <div key={group.label}>
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mist-400">
                  {group.label}
                </p>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <SkillPill key={item.name} name={item.name} note={item.note} accent={activeCategory.accent} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Everything else, at a glance */}
      <Reveal delay={0.12} className="mt-10">
        <Card className="p-5 sm:p-6">
          <p className="eyebrow">Full list</p>
          <p className="mt-2 text-sm text-mist-300">
            Everything I work with, in one place — grouped into categories above.
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {allSkillNames.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-ink-700 bg-ink-900/60 px-2 py-0.5 font-mono text-[11px] text-mist-400"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </Section>
  )
}
