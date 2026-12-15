import { skillCategories, allSkillNames } from '../../data/skills'
import { accentStyle } from '../../lib/accent'
import type { PanelProps } from '../SectionOverlay'

/**
 * Skills by category, with a short note on how each tool is used. Deliberately
 * no percentage bars: those numbers would be invented.
 */
export default function SkillsPanel(_props: PanelProps) {
  return (
    <article className="flex flex-col gap-5">
      <header className="flex flex-col gap-2">
        <h2 className="text-base text-ws-100">Skills</h2>
        <p className="prose-panel">
          {allSkillNames.length} technologies, grouped by what I actually use them for. The note under
          each item is the part that matters — the tool is only interesting in context.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {skillCategories.map((category) => {
          const Icon = category.icon

          return (
            <section
              key={category.id}
              style={accentStyle(category.accent, { border: 22 })}
              className="rounded-md border bg-ws-800/40 p-4"
            >
              <h3 className="flex items-center gap-2 text-[13.5px] text-ws-100">
                <Icon
                  style={accentStyle(category.accent, { text: 100 })}
                  className="size-4"
                  aria-hidden="true"
                />
                {category.title}
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-ws-500">{category.description}</p>

              <div className="mt-3 flex flex-col gap-3">
                {category.groups.map((group) => (
                  <div key={group.label}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ws-500">
                      {group.label}
                    </p>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {group.items.map((item) => (
                        <li key={item.name} className="text-[12.5px] leading-relaxed">
                          <span className="text-ws-300">{item.name}</span>
                          {item.note ? (
                            <span className="text-ws-500"> — {item.note}</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </article>
  )
}
