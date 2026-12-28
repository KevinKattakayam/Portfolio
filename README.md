# Kevin Kattakayam — Engineering portfolio

A static portfolio for Kevin Kattakayam, Software Engineer focused on backend, full-stack and applied AI engineering. The homepage introduces selected work. The project explorer and case studies document implementation decisions, evidence and limitations. The recruiter view includes the Class of 2027 résumé and CV.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, MDX, self-hosted typography and static HTML export. The portfolio uses a reviewed GitHub snapshot at build time and serves pages without a GitHub API connection.

## Local setup

Use Node.js 22.19+ in the 22.x series, or Node.js 24, with npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validation and production preview

```sh
npm run lint
npm run typecheck
npm run build
python3 scripts/validate-export.py
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open http://127.0.0.1:4173. Run `npm run check` for lint, type checking and static export. The application currently has no standalone unit test suite. See the [validation report](docs/portfolio/VALIDATION_REPORT.md) for the browser and export checks.

## Content and GitHub review

Edit typed content under `src/data/`. Run `npm run github:review` after authenticating with `gh`. Read the review files, inspect code changes and accept the metadata using `npm run github:review -- --apply`. New repositories require editorial approval before entering the curated content. The [maintenance guide](docs/portfolio/MAINTENANCE_GUIDE.md) covers discovery, asset preparation and public content checks.

## Deployment

The canonical domain is `https://kevinkattakayam.dev`. Cloudflare Workers Builds deploys `main` to the existing `kevinkattakayam` Worker. The build runs `npm run build` and the pinned Wrangler CLI serves `out/` using the existing `wrangler.jsonc`. Leave `NEXT_PUBLIC_BASE_PATH` unset for production. GitHub Actions validates the root and `/Portfolio` exports on pull requests.

## Portfolio documentation

- [Repository audit](docs/portfolio/REPOSITORY_AUDIT.md)
- [Project selection](docs/portfolio/PROJECT_SELECTION.md)
- [Content evidence](docs/portfolio/CONTENT_EVIDENCE.md)
- [Design system](docs/portfolio/DESIGN_SYSTEM.md)
- [Validation report](docs/portfolio/VALIDATION_REPORT.md)
- [Maintenance guide](docs/portfolio/MAINTENANCE_GUIDE.md)
