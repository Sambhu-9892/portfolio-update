import { useEffect, useState } from 'react'
import { promptTips } from '../data/terminal'

/** Rotating hint shown under the prompt. Purely decorative, pauses on hover
 *  via CSS-free logic: it simply rotates every few seconds. */
export function usePromptTip(): string {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % promptTips.length)
    }, 9000)

    return () => window.clearInterval(timer)
  }, [])

  return promptTips[index]
}
