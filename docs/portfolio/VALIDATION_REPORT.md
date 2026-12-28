# Validation report

December 28, 2026 · local branch `codex/portfolio-engineering-refresh`, based on `318c841`.

## Baseline and changes

The original portfolio was a working Next.js static export with strong published content, résumé assets, an explorer, writing, case-study routes, a recruiter view and established hosting configuration. Its broader navigation and animated presentation competed with the work. The featured set also predated several substantial public projects. The refresh prioritizes a shorter professional introduction, six source-backed flagship studies, responsive diagrams, project captures, a concise experience timeline and direct résumé/contact actions.

The deployment format, route structure, public domain, public document paths and host configuration remain compatible. `npm run build` uses Next’s Webpack mode after the local Turbopack loader process was unable to bind its IPC port.

## Commands

| Command | Observed result |
| --- | --- |
| `npm ci --no-audit --no-fund` | Installed the checked-in lockfile on Node.js 22.23.2. |
| `npm run check` | TypeScript, ESLint and production static export passed. |
| `python3 scripts/validate-export.py` | 27 exported HTML documents, 953 local references, zero findings. Checked asset paths, fragments, canonical host and Open Graph image existence. |
| `NEXT_PUBLIC_BASE_PATH=/Portfolio npm run build` | Static project-path export passed. |
| `python3 scripts/validate-export.py --base-path /Portfolio` | 27 HTML documents, 953 local references, zero findings. |
| `npm run github:review` | 37 reviewed public entries, zero new candidates and zero metadata suggestions at the audit revision. |
| `git diff --check` | Passed. |
| Export privacy and syntax scans | Targeted credential pattern scan in source/public/export returned zero matches. Exported HTML, JSON and JavaScript contained zero restricted repository URLs. The local restricted inventory is Git-ignored. |

## Browser acceptance

Chromium 159 via Playwright 1.57.0, local production export, 390, 768, 1024, 1440 and 1920 CSS pixel widths. Eleven pages at each width covered the homepage, explorer, all six flagship pages, recruiter view, writing index and comparison. All 55 page/viewport combinations passed the response, primary heading, broken image, document overflow and browser error checks.

Keyboard and interactive checks exercised the skip link, opening and dismissing the mobile dialog, focus restoration and containment, explorer navigation, search and empty-state reset, category filters, grid switching, case-study anchors and email clipboard copy. The résumé link returned a valid PDF. The default dark scheme and reduced-motion setting were exercised. Screenshots include the homepage, selected work, explorer, all flagships, mobile navigation, experience, contact and dark examples. The screenshots and raw browser reports are local-only under `.portfolio-local/browser/`.

The visual review tightened the hero’s height on mobile, loosened headline typography and refined the pipeline diagram labels. Axe reported zero WCAG-tagged automated violations on the home, explorer, recruiter and LogicGuard pages in the two color schemes. Manual screen-reader sessions and broader assistive-technology testing remain open.

## Lighthouse

Lighthouse 13.9.1, mobile defaults, static homepage served over loopback. Scores were 99 performance, 100 accessibility, 100 best practices and 100 SEO. Largest Contentful Paint was 1.5 s, total blocking time was 70 ms and cumulative layout shift was 0. These are local lab results. Real-user performance and production hosting behavior were outside this run.

## External evidence

Of 62 exported external references reviewed, 59 resolved via public HTTPS, authenticated public repository inventory or a pinned Git object. The DOI and IEEE pages returned HTTP 202 from this environment. The Crossref API independently returned the matching title, DOI and author names. LinkedIn returned HTTP 999. The existing LinkedIn URL was preserved. The public LogicGuard guest workspace and fallback, Twiggy Genie simulation, Navigator landing page, DevSync landing page, CollegeFind, QuickClip and the portfolio domain responded successfully.

The reviewer inspected project source, tests and recorded acceptance. Full project stacks, database migrations, cloud services and historical benchmarks were outside the portfolio run. Published case-study results retain their original scope.

## Deliverables and Git state

App routes and shared components live under `src/app/` and `src/components/`. Project evidence, public snapshot validation and positioning live under `src/data/`. Public images and social previews live under `public/images/` and `public/sharing/`. GitHub refresh and static-export validation live under `scripts/`. The README and six portfolio documents describe the workflow, evidence and results. The separate progress document tracks execution.

Working-tree changes are local and uncommitted. The branch remains at `318c841`. No push, merge, deployment or DNS change was made.


## Final release review

GitHub identified `main` at `318c841` as the unchanged default branch. Its Workers Builds check identified the existing Cloudflare Worker `kevinkattakayam`. The previous GitHub Pages deployment job had failed and the Pages endpoint did not return an active site. A pull request validation workflow now checks both export shapes. Cloudflare’s repository configuration and the existing domain remain in place.

The public GitHub refresh found no new candidates or changed tracked revisions. RouteWise is linked from homepage Research and has its own sharing image. The case study remains scoped to the public documentation and recorded verification. The current résumé and CV were retained. The résumé and the site use different existing LinkedIn URL forms, which could not be independently reconciled because LinkedIn restricted automated access.

The release scan checked candidate sources and 140 exported text assets for restricted repository URLs and common credential signatures. The export also passed a targeted assessment-reference scan. Assessment rows in the public audit omit source links and file details. Dashboard-only Cloudflare settings were inaccessible to the local Wrangler session. The GitHub Cloudflare application provides commit-linked build and deployment records.

Final local acceptance passed 60 route and viewport combinations across the same five widths, including RouteWise. Browser interactions also verified dark-mode persistence after reload, switching back to light, reduced-motion preference, and a direct case-study reload. Axe reported zero violations in eight sampled route and theme combinations. Final local homepage Lighthouse scored 100 for performance, accessibility, best practices and SEO.

## Cloudflare preview and dependency review

Cloudflare preview build `f24cd502-231a-4d86-8772-ed96a825da8d` built the Next.js export successfully. Its first failure was `npx wrangler preview`, which required a top-level `"previews": {}` entry in `wrangler.jsonc`. The empty block suits this static Worker because its asset directory and compatibility date are top-level settings and it has no preview-specific bindings. The Worker name, asset routing and production settings remain unchanged. Wrangler is pinned to the build’s tested version, `4.177.0`, as a development dependency. Use Node.js 22.19 or later in the 22.x series, or Node.js 24.

The baseline audit reported one critical, one high and eight moderate package findings. The baseline audit with `--omit=dev` reported zero. The affected packages came through lint tooling. They are used for local and CI checks and are outside the static export and its Worker runtime.

| Package or group | Dependency path | Locked remediation |
| --- | --- | --- |
| `cross-spawn` | ESLint → cross-spawn. Critical and high advisories affect Windows process spawning. The hosted build runs on Linux. | 7.0.6 → 7.1.2 |
| `zod` | eslint-config-next → eslint-plugin-react-hooks → zod. High severity resource exhaustion during validation. The portfolio does not use this dependency for request validation. | 4.6.5 → 4.6.7 |
| `minimatch`, TypeScript ESLint packages | eslint-config-next → typescript-eslint → @typescript-eslint/typescript-estree → minimatch. Six upstream package findings reflect the affected dependency chain. | TypeScript ESLint 8.71.0 → 8.77.0 and minimatch 10.2.6 → 11.0.28 |
| `semver` | ESLint config resolver, Babel and TypeScript ESLint dependency paths. Moderate denial-of-service advisory in range parsing. | 6.3.1 → 6.3.2 and 7.8.5 → 7.8.6 |

The targeted lockfile updates stay within parent dependency ranges. Next.js, React and the application code remain at the previously validated revisions.

After remediation, both the full npm audit and the non-development audit reported zero findings. Clean install, lint, type checking, production build and static export validation passed. The pinned Wrangler dry-run passed and local Worker routing returned the expected redirect and 404. Desktop and mobile Chromium regression passed 24 route and viewport combinations, including eight axe scans with zero violations. The targeted credential and restricted-data scan found zero matches.
