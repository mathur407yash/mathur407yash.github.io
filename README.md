# Yash Mathur · Engineering portfolio

[Portfolio](https://mathur407yash.github.io/) · [Deployment workflow](https://github.com/mathur407yash/mathur407yash.github.io/actions/workflows/deploy.yml)

A recruiter-oriented portfolio for a Java backend engineer in Bengaluru. Four expandable engineering case studies, a manufacturing polling comparison and an offline engineering lab distinguish production experience from personal projects and current learning.

![Desktop portfolio](screenshots/desktop.png)

[Mobile screenshot](screenshots/mobile.png)

## Run in VS Code

Install Node.js 22 LTS and Git, open the repository folder, then run in PowerShell:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. To check the release:

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run e2e
npm.cmd run preview
```

## Architecture

React and TypeScript render a static Vite site. Tailwind/PostCSS and custom CSS handle layout, themes and reduced motion. Lucide supplies interface icons. The hero uses original SVG artwork with a deferred Three.js overlay on larger screens. The local retrieval assistant loads on demand. No external model, backend or visitor tracking is required.

The contact form opens a prefilled draft in the visitor’s email app; it does not claim delivery. Analytics and hosted form submission are not active. No API keys or environment variables are needed for normal use.

## Deployment

Push to main or manually dispatch **Deploy portfolio** under Actions. The workflow installs locked dependencies, lints, runs unit tests, type-checks, builds and deploys the static artifact to the github-pages environment. Pages must use GitHub Actions as its source. A failed build does not publish.

See [Development](DEVELOPMENT.md) for updates, test configuration and troubleshooting.
