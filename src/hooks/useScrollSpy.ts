import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view so the navbar can highlight it.
 * Uses IntersectionObserver against the section ids — no scroll listener.
 */
export function useActiveSection(ids: string[], offset = 96): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) return

    const handleScroll = () => {
      const position = window.scrollY + offset
      let current = elements[0]?.id ?? ''

      for (const element of elements) {
        if (element.offsetTop <= position) {
          current = element.id
        }
      }

      // Bottom of the page: always highlight the last section.
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 24) {
        current = elements[elements.length - 1]?.id ?? current
      }

      setActive(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [ids, offset])

  return active
}

/** True once the page has been scrolled past a threshold. */
export function useScrolled(threshold = 12): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return scrolled
}
