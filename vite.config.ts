import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Detects a custom domain via public/CNAME.
 * When a CNAME exists the site is served from the root of that domain, so the
 * base must be '/'. Without a CNAME it is a GitHub Pages *project* site served
 * from a subpath like `/<repo>/`, so the base must include the repo name.
 */
function detectBase(root: string): string | null {
  const cnamePath = join(root, 'public', 'CNAME')
  if (!existsSync(cnamePath)) return null
  const domain = readFileSync(cnamePath, 'utf8').trim()
  return domain ? '/' : null
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  // 1. Explicit override (.env / CI) always wins.
  // 2. A CNAME means a custom domain → root base.
  // 3. Otherwise GitHub Actions injects VITE_BASE=/<repo>/; if missing, fall
  //    back to '/' so a fresh clone previews correctly.
  // Note: `||` (not `??`) so an empty VITE_BASE="" still falls through.
  const base = env.VITE_BASE || detectBase(process.cwd()) || '/'

  return {
    base,
    plugins: [react(), tailwindcss()],
    build: {
      outDir: 'dist',
      // Relative asset paths keep the build portable between the repository
      // root (user/org site) and a project subpath.
      assetsDir: 'assets',
      sourcemap: false,
    },
    server: {
      port: 5173,
      open: true,
    },
  }
})
