import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Deployment configuration
 * ------------------------
 * This site is a GitHub Pages *project* site, so it is served from a subpath
 * such as `https://<user>.github.io/<repo>/`.
 *
 * Set the base once here so every asset URL is generated correctly:
 *   - Repo name `<repo>`  -> base: '/<repo>/'
 *   - Custom domain       -> base: '/'
 *   - Local dev / preview -> leave VITE_BASE as '/'
 *
 * Copy `.env.example` to `.env` to override without touching this file.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  const base = env.VITE_BASE ?? '/'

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
