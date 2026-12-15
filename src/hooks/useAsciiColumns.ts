import { useEffect, useRef, useState, type RefObject } from 'react'

/**
 * How many monospace columns fit in a terminal body.
 *
 * The welcome banner must never overflow: a 41-column figlet banner is clipped
 * on a phone. Rather than guessing with media queries, this measures the real
 * container and the real glyph width of the font that actually loaded, so the
 * compact art is used exactly when the wide art no longer fits.
 *
 * @param ref Ref to the scrollable terminal body.
 */
export function useAsciiColumns(ref: RefObject<HTMLElement | null>): number {
  const [columns, setColumns] = useState(72)
  const probeRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // A hidden run of glyphs gives an exact advance width for the loaded font.
    if (!probeRef.current) {
      const probe = document.createElement('span')
      probe.setAttribute('aria-hidden', 'true')
      probe.style.cssText =
        'position:absolute;visibility:hidden;white-space:pre;pointer-events:none;left:-9999px;top:0'
      probe.textContent = 'M'.repeat(60)
      element.appendChild(probe)
      probeRef.current = probe
    }

    const measure = () => {
      const probe = probeRef.current
      const style = window.getComputedStyle(element)
      const padding = Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight)
      const available = element.clientWidth - padding

      if (!probe || probe.offsetWidth === 0 || available <= 0) return

      const charWidth = probe.offsetWidth / 60
      setColumns(Math.max(20, Math.floor(available / charWidth)))
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(element)
    // Fonts can land after first paint, which changes the glyph width.
    void document.fonts?.ready.then(measure)

    return () => observer.disconnect()
  }, [ref])

  useEffect(
    () => () => {
      probeRef.current?.remove()
      probeRef.current = null
    },
    [],
  )

  return columns
}
