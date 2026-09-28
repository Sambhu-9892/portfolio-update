import { Download } from 'lucide-react'
import { LinkButton } from './ui/Button'
import { assetUrl, resumeFile } from '../config'
import { useAssetExists } from '../hooks/useAssetExists'

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  /** Text shown when no PDF has been added yet. */
  missingHint?: boolean
}

/**
 * Renders the résumé link only when `public/resume.pdf` really exists, so the
 * site never shows a broken download. Add the file and the button appears.
 */
export function ResumeButton({
  variant = 'ghost',
  className = '',
  missingHint = false,
}: ResumeButtonProps) {
  const href = assetUrl(resumeFile)
  const exists = useAssetExists(href)

  if (!exists) {
    if (!missingHint) return null

    return (
      <p className="font-mono text-[11px] text-mist-400">
        Add <code className="text-mist-300">public/{resumeFile}</code> to enable the résumé download.
      </p>
    )
  }

  return (
    <LinkButton href={href} variant={variant} className={className} download>
      <Download className="size-4" aria-hidden="true" />
      Download résumé
    </LinkButton>
  )
}
