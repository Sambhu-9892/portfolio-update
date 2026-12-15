import { useAssetExists } from '../hooks/useAssetExists'
import { assetUrl, avatar, initials, name } from '../config'

interface AvatarProps {
  size?: 'sm' | 'lg'
  className?: string
}

/**
 * Profile image with a monogram fallback.
 *
 * `useAssetExists` does a single HEAD request for the file in `public/`, so
 * dropping a photo at `public/avatar.png` is all that is needed to switch from
 * the placeholder to a real picture — and until that file exists there is never
 * a broken image icon.
 */
export function Avatar({ size = 'lg', className = '' }: AvatarProps) {
  const exists = useAssetExists(avatar.src ? assetUrl(avatar.src) : '')
  const dimensions = size === 'lg' ? 'size-16 text-lg' : 'size-9 text-xs'

  if (exists) {
    return (
      <img
        src={assetUrl(avatar.src)}
        alt={avatar.alt || name}
        width={size === 'lg' ? 64 : 36}
        height={size === 'lg' ? 64 : 36}
        loading="lazy"
        decoding="async"
        className={`${dimensions} shrink-0 rounded-full border border-ws-500 bg-ws-700 object-cover ${className}`}
      />
    )
  }

  return (
    <span
      className={`${dimensions} grid shrink-0 place-items-center rounded-full border border-ws-500 bg-ws-700 font-mono text-term-blue ${className}`}
      role="img"
      aria-label={`${name} — avatar placeholder`}
    >
      {initials}
    </span>
  )
}
