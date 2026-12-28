# Maintenance guide

## Review GitHub

1. Run `gh auth status` and confirm the active GitHub account.
2. Run `npm run github:review`. The script uses the GitHub CLI token locally or `GITHUB_TOKEN` in CI. It pages the public account endpoint, compares reviewed default-branch SHAs, and writes ignored review JSON files.
3. Open `github-review-queue.json`. Inspect new code and branches before adding a project. Investigate archived or unavailable links before updating published content.
4. Edit `scripts/github-sync.json` after review. Run `npm run github:review -- --apply` to refresh the checked-in public snapshot. The script refuses to apply an incomplete reviewed list. It leaves manually authored content in place.
5. Review the diff and run `npm run check`. Check the exported pages for working links and up-to-date copy before committing.

For an authenticated complete owner inventory use `gh api --paginate 'user/repos?affiliation=owner&visibility=all&per_page=100'` inside your own terminal. Redirect any restricted output to the Git-ignored `.portfolio-local/` directory. For a meaningful change, inspect the default branch and divergent branch heads with a bounded read-only clone. Keep credentials out of commands, notes, demos and screenshots. The public refresh script never requests the authenticated private repository listing.

## Update the portfolio

- Edit typed project entries in `src/data/projects.ts`, `src/data/additional-projects.ts` or `src/data/engineering-projects.ts`. Flagship order is set by `featuredSlugs`. Evidence URLs should pin a reviewed revision and file.
- New curated source links must be for repositories in the public snapshot. Sections validate unique slugs, evidence and architecture flow shape at build time.
- Add authentic WebP project screenshots under `public/images/projects/` with alt text and a scope caption. For a new flagship add a 1200 × 630 PNG under `public/sharing/` named for its slug.
- Edit `src/data/site.ts`, `experience.ts` and `credentials.ts` for verified identity, timeline and awards. Update PDFs separately after reviewing the underlying facts.
- Use `docs/portfolio/CONTENT_EVIDENCE.md` for provenance and scope. Keep numeric results tied to their specific test suite, revision and environment.

## Preview and publish

Run `npm ci`, then `npm run dev`. For production parity run `npm run build` and `python3 -m http.server 4173 --bind 127.0.0.1 --directory out`. Preview at `http://127.0.0.1:4173/`.

Cloudflare Workers Builds deploys the existing Worker `kevinkattakayam` from `main` to `https://kevinkattakayam.dev`. Production uses the root export in `out/` with `NEXT_PUBLIC_BASE_PATH` unset. The GitHub Actions validation workflow also checks `/Portfolio` compatibility. Monitor the Cloudflare check for the merged commit and verify the site at the production domain. The workflow does not publish to GitHub Pages.
