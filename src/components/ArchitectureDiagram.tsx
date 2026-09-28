import { ArrowDown } from 'lucide-react'
import type { DiagramStep } from '../data/types'
import { accentStyle, type Accent } from '../lib/accent'

interface ArchitectureDiagramProps {
  steps: DiagramStep[]
  label?: string
  accent?: Accent
  className?: string
  /** `vertical` stacks nodes with arrows (default), `horizontal` flows left to right. */
  direction?: 'vertical' | 'horizontal'
  /** Allow horizontal scrolling on small screens instead of squashing. */
  scrollOnMobile?: boolean
}

/**
 * Simple, dependency-free flow diagram. Each step is a labelled node joined
 * by arrows — enough to communicate an architecture without pulling in a
 * diagram library.
 */
export function ArchitectureDiagram({
  steps,
  label,
  accent = 'cyan',
  className = '',
  direction = 'vertical',
  scrollOnMobile = true,
}: ArchitectureDiagramProps) {
  const Arrow = (
    <div
      className={`flex items-center justify-center ${direction === 'vertical' ? 'py-0.5' : 'px-1'}`}
      aria-hidden="true"
    >
      <ArrowDown
        className={`size-3.5 text-ink-500 ${direction === 'horizontal' ? 'rotate-[-90deg]' : ''}`}
      />
    </div>
  )

  return (
    <div className={className}>
      {label ? <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mist-400">{label}</p> : null}

      <div
        className={`${direction === 'horizontal' ? 'flex items-stretch gap-0 overflow-x-auto no-scrollbar pb-1' : 'flex flex-col'} ${scrollOnMobile ? 'max-w-full' : ''}`}
      >
        {steps.map((step, index) => (
          <div
            key={`${step.label}-${index}`}
            className={direction === 'horizontal' ? 'flex shrink-0 flex-col items-center' : 'flex flex-col'}
          >
            <div
              style={accentStyle(accent, {
                border: step.accent ? 55 : 22,
                background: step.accent ? 12 : 4,
                text: step.accent ? 100 : 78,
                glow: step.accent ? 60 : 0,
              })}
              className={`rounded-lg border px-3 py-2 text-center ${
                direction === 'horizontal' ? 'min-w-[9.5rem]' : 'w-full'
              }`}
            >
              <p
                className={`text-[13px] leading-tight font-medium sm:text-sm ${
                  step.accent ? 'text-accent-color' : 'text-mist-100'
                }`}
              >
                {step.label}
              </p>
              {step.note ? <p className="mt-0.5 font-mono text-[10px] text-mist-400 sm:text-[11px]">{step.note}</p> : null}
            </div>
            {index < steps.length - 1 ? Arrow : null}
          </div>
        ))}
      </div>
    </div>
  )
}
