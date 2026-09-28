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

Deployed via GitHub Actions. One-time setup:

1. Push this code to `main`.
2. In GitHub, go to **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. `.github/workflows/deploy.yml` builds, lints, type-checks and deploys automatically on every push to `main`.

### Base path

`vite.config.ts` decides the base automatically, in this order:

1. **`VITE_BASE`** — explicit override (env file or repository variable). Always wins.
2. **`public/CNAME`** — if present, the site is served from the root of a custom domain, so `base` becomes `/`.
3. **Fallback** — `/`, correct for local development and user/org sites.

This site has `public/CNAME` set to `www.samyambista.com.np`, so it builds with `base: '/'`.

> **Do not set a `VITE_BASE` repository variable** unless you want to override the CNAME detection. A leftover `VITE_BASE=/portfolio-update/` produces absolute asset URLs that 404 on the custom domain and render a blank page — that exact symptom. The `github.io` URL redirects to the custom domain once Pages has a CNAME configured.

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

- **GitHub Pages safe**: all asset paths are base-aware (`assetUrl`), `public/.nojekyll` is included, and `robots.txt`/`sitemap.xml` are generated. No 404 fallback is needed because this is a single scroll-based page with no client-side routes.
- **Accessibility**: semantic HTML, keyboard focus states, accessible button names, reduced motion respected, one `<h1>`, external links use `rel="noreferrer noopener"`.
- **Responsive**: tested across mobile, tablet and desktop; no horizontal scrolling.
- **Performance**: one JS bundle (~146 kB gzip) and one stylesheet (~9 kB gzip), no unused dependencies.
- **SEO**: static meta tags plus runtime `canonical` / `og:url` / `og:image` / `twitter:*` resolved from the real origin, JSON-LD Person schema, `sitemap.xml`, `robots.txt`.

## Smoke tests

An optional visual/accessibility smoke test is provided at `scripts/smoke-test.mjs` (uses Playwright). It serves the built `dist/` under a subpath and checks for horizontal overflow, dead anchors, accessibility basics, theme toggle, mobile menu and reduced-motion behaviour. Run after `npm run build`:

```bash
npx playwright install chromium
node scripts/smoke-test.mjs
```

## License

All content is your own. The code is provided as-is to help you ship a clean portfolio quickly.
