# Samyam Bista — Personal Portfolio

A modern, dark-first personal portfolio built with [React](https://react.dev/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/) and [Tailwind CSS](https://tailwindcss.com/). It is designed to be fully static, respect GitHub Pages' project-site subpaths, avoid inventing any personal information, and deploy automatically on every push to `main`.

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion (subtle, respects `prefers-reduced-motion`)
- Lucide Icons
- Playwright (optional smoke tests)

## Local development

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173/` by default.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

The build outputs to `dist/`. Lint and type-check pass cleanly.

## Deploying to GitHub Pages

This portfolio is configured as a GitHub Pages *project site* (served from `/<repo>/`). One-time setup:

1. Create a GitHub repository for this project (e.g. `portfolio`).
2. Push this code to `main`.
3. In GitHub, go to **Settings → Pages → Build and deployment → Source = GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds, lints, type-checks and deploys automatically on every push to `main`. If `VITE_BASE` is not set in repository variables, it falls back to `/<repo-name>/`.
5. (Optional) Add a custom domain: set a `CNAME` file in `public/` and configure DNS. The canonical/OG tags detect the origin at runtime.

### Base path

Vite's `base` is read from `VITE_BASE`. For a project site, set `VITE_BASE=/your-repo-name/` (with trailing slash). For a user/org site (`<user>.github.io`) set `/`. For local dev keep `/`.

Repository variables (`Settings → Secrets and variables → Actions → Variables`) can be used to set `VITE_BASE` so the workflow builds with the correct subpath.

## Personal information

**Everything is centralised in `src/config.ts`.** This is the only file you should touch to personalise the site.

- Identity, role, tagline, location, availability
- Contact: `email`, `phone`, `github`, `linkedin`, `twitter`, `blog` (leave empty to hide buttons)
- SEO: `title`, `description`, `keywords`, `siteUrl`, `ogImage`
- Education array
- `projectLinks` map (key = project id from `src/data/projects.ts`) — add real repo/demo/write-up URLs here so the buttons appear

If a value is `''`, the corresponding UI (buttons, contact cards, etc.) is not rendered — nothing is invented.

## Résumé

Drop your PDF at `public/resume.pdf`. The download button appears automatically once the file exists (and is deployed). If you rename it, update `resumeFile` in `src/config.ts`.

## Projects, skills, experience, leadership

Edit data files in `src/data/`:
- `projects.ts` — project cards, problem/solution, architecture diagrams, highlights, scope notes
- `skills.ts` — categorised skill groups (no arbitrary percentages)
- `experience.ts` — timeline entries
- `leadership.ts` — MUN, sports, event organisation
- `achievements.ts` — CTFs, bug bounty, real findings
- `education.ts` — academic details

Each project keeps honest scope notes (learning exercise vs production) and never fabricates companies, URLs, metrics or certifications.

## Architecture notes

- **GitHub Pages safe**: all asset paths are base-aware (`assetUrl`), `public/.nojekyll` is included, `robots.txt` + `sitemap.xml` friendly. The 404 fallback is not required because the site is a fully static SPA of separate pages (scroll-based single page) — no client-side routes that would 404 on refresh under a subpath.
- **Accessibility**: semantic HTML, keyboard focus states, accessible button names, reduced motion respected, one `<h1>` per page, external links use `rel="noreferrer noopener"`.
- **Responsive**: tested across mobile, tablet and desktop; no horizontal scrolling on viewports that matter.
- **Performance**: lightweight, Vite code-splitting, no unnecessary dependencies.
- **SEO**: runtime canonical + OG/Twitter URLs (computed from the deployment origin), JSON-LD Person schema, proper meta tags.

## Smoke tests

An optional visual/accessibility smoke test is provided at `scripts/smoke-test.mjs` (uses Playwright). It serves the built `dist/` under a subpath and checks for horizontal overflow, dead anchors, accessibility basics, theme toggle, mobile menu and reduced-motion behaviour. Run after `npm run build`:

```bash
npx playwright install chromium
node scripts/smoke-test.mjs
```

## License

All content is your own. The code is provided as-is to help you ship a clean portfolio quickly.
