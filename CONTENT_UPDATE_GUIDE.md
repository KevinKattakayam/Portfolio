# Updating the portfolio

- Update `src/data/site.ts` for the headline, contact and resume menu.
- Add full case studies in `src/data/projects.ts` or `src/data/additional-projects.ts`. Keep existing slugs stable. Update `featuredSlugs` only when a case has stronger evidence than one already featured. Add smaller public projects in `src/data/project-archive.ts`.
- Put project attribution, the exact evidence link and the environment next to a result. Record the public Git revision in `CONTENT_SOURCES.md`. Capture a project screenshot from a reproducible demo or fixture and document what it represents.
- Update timelines in `src/data/experience.ts`, skill evidence in `src/data/skills.ts` and research, programs and qualifications in `src/data/credentials.ts`. Keep peer-reviewed, preprint and companion-code statuses accurate. Add a verification link or a redacted credential preview only when authorized.
- Edit LaTeX sources in `resume-src/`, then compile PDFs to `public/resume/`. Run pdfinfo and pdftotext on each download. Preserve the current public filenames and keep personal phone numbers out of the public exports and their sources.
- Add approved MDX to `src/content/blog/` and register the article and its section titles in `src/content/posts.ts`. RSS, metadata and sitemap are generated from the registry.
- Run `node scripts/sync-github.mjs` to generate date updates and a separate review queue. The weekly workflow uploads both as a read-only review artifact. Add qualifying new projects manually, update the tracked snapshot, and use `node scripts/sync-github.mjs --apply` for subsequent date refreshes. A failed fetch leaves the existing snapshot in place.
- Resolve open evidence in `MISSING_INFORMATION.md`. Run `npm ci` and `npm run check` before submitting changes.

## Preview and deploy

Run `npm run dev` for local development or `npm run check` followed by a static server for `out/` to inspect the production export. This branch is intended for review before merging. The existing GitHub Pages workflow deploys pushes to `main` when Pages is enabled in the repository. For project-path hosting, build with `NEXT_PUBLIC_BASE_PATH=/Portfolio`. For the root custom domain, use an empty base path and serve `out/` with the existing provider. Preserve host and DNS settings unless intentionally moving the site.
