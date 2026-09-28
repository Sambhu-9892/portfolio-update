import { useEffect, useState } from 'react'

/**
 * Checks whether a file in `public/` is actually deployed, using a single HEAD
 * request. Used to hide the résumé button until a real PDF is added — the site
 * stays fully static and no build step is required to toggle it.
 *
 * On `file://` or when the request fails for any reason, the asset is treated
 * as missing and the UI falls back to the safe state.
 */
export function useAssetExists(path: string): boolean {
  const [exists, setExists] = useState(false)

  useEffect(() => {
    let cancelled = false
    const url = path

    fetch(url, { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        if (!cancelled) setExists(response.ok)
      })
      .catch(() => {
        if (!cancelled) setExists(false)
      })

    return () => {
      cancelled = true
    }
  }, [path])

  return exists
}
