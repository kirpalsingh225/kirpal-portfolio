# Kirpal Singh · Personal portfolio

A light editorial portfolio for an AI engineer, built with Astro and adapted from [Ryan Fitzgerald's DevPortfolio](https://github.com/RyanFitzgerald/devportfolio). The original MIT license is retained in [LICENSE.md](LICENSE.md).

## Design and content

- Responsive layouts, serif accents, restrained motion, and original interface illustrations.
- Four project stories: Folio, Guidant & Nova, WiseExit, and ConjunctiScan.
- Experience at SLRI Solutions and AMD, skills, education, and contact links.
- Keyboard-accessible case-study dialogs, reduced-motion support, and visible focus indicators.
- Downloadable resume with the phone number excluded from this web copy.
- Static output: no backend, API keys, analytics, model downloads, or GPU inference.

Illustrations are conceptual, not screenshots of confidential company interfaces. Claims and project metrics come from the supplied resume and Folio implementation; there are no invented customers, performance benchmarks, or testimonials.

## Local development

Requires Node.js 22.12+.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. To build and check the production output:

```sh
npm run build
npm run check
npm run preview
```

On restricted environments, set `ASTRO_TELEMETRY_DISABLED=1` before running Astro.

## Updating it

| File | Contents |
| --- | --- |
| `src/config.ts` | Contact links and experience |
| `src/pages/index.astro` | Page sections, case studies, and interactions |
| `src/styles/global.css` | Design system, responsiveness, and motion |
| `public/Kirpal-Singh-Resume.pdf` | Public resume download |
| `public/social-card.png` | Social preview image |

## Branch workflow

Development lives on **`feature/kirpal`**. Keep `main` as the reviewed release branch. Open a pull request when ready; the workflow builds the site and verifies local links, resume delivery, case-study presence, and contact configuration. It does not automatically merge changes. A separate Pages workflow publishes pushes to `feature/kirpal`; `main` remains the reviewed release branch.

## Hosting

`npm run build` produces `dist/`, which can be served by a static host, including a Hostinger static website or a web server on a VPS. This portfolio does not require Folio's Python backend.

Public deployment target: **https://kirpalsingh225.github.io/kirpal-portfolio/**.

One-time setup: repository Settings → Pages → Build and deployment → Source → **GitHub Actions**. Under Settings → Environments → `github-pages`, allow `feature/kirpal` as a deployment branch if GitHub restricts this environment to the default branch. Pushes to `feature/kirpal` run `.github/workflows/deploy.yml`, build and validate the site, upload the static artifact, and deploy it through GitHub’s official Pages actions. No personal token or paid service is required.

The workflow supplies `SITE_URL=https://kirpalsingh225.github.io` and `SITE_BASE=/kirpal-portfolio/`. Resume, favicon, generated assets, canonical URL, and social previews use this base. Local development and the separate private Sites preview retain their existing root URL when these variables are absent.

The `.openai/hosting.json` file identifies the separate private Sites preview. It does not control GitHub Pages.

Keep `.env`, credentials, personal exports, and `node_modules/` out of Git.

## Credits

Template foundation: [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio), copyright Ryan Fitzgerald, MIT. Customized composition, styling, monogram, illustrations, and content for Kirpal Singh. Other researched references are recorded in [design notes](docs/DESIGN.md).
