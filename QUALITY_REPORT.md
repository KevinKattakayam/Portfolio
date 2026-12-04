# Portfolio quality report

The revision was built and tested locally on 4 December 2026. The public site was used for reference. The revision remains on a local review branch.

## Homepage Lighthouse results

Lighthouse 13.7.0 on Chromium. Both versions were served locally using their production static builds. The mobile run uses Lighthouse’s simulated network and CPU settings. Scores are out of 100.

| Measure                  | Mobile before | Mobile after | Desktop before | Desktop after |
| ------------------------ | ------------: | -----------: | -------------: | ------------: |
| Performance              |            96 |           98 |             99 |           100 |
| Accessibility            |           100 |          100 |            100 |           100 |
| Best practices           |           100 |          100 |            100 |           100 |
| SEO                      |           100 |          100 |            100 |           100 |
| Largest Contentful Paint |         2.3 s |        1.7 s |          0.5 s |         0.4 s |
| Cumulative Layout Shift  |             0 |            0 |              0 |             0 |
| Total Blocking Time      |        120 ms |       100 ms |           0 ms |          0 ms |

Field Core Web Vitals, including real-user INP, require production traffic. Lighthouse and axe cover subsets of accessibility requirements.

## Checks

| Area                                             | Result                                                                                                                                                                                                                                                                        |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript, ESLint and Next.js production export | `npm run check` passed on Node.js 24.22.3 and Next.js 16.5.0.                                                                                                                                                                                                                 |
| Deployment paths                                 | Root-hosted and `/Portfolio`-prefixed static exports built. A crawl of 23 exported HTML files found 91 distinct local targets without broken routes, files or fragments for each build.                                                                                       |
| Responsive layouts                               | Home, archive, Research Paper Navigator and recruiter pages passed width checks at 320, 375, 390, 768, 1024, 1440 and 1920 pixels in both themes.                                                                                                                             |
| Browser interactions                             | Search, filters, sorting, grid/list, empty state, skills, command menu, terminal, mobile focus loop, theme switching, MDX contents and copy, RSS, BibTeX, all six resume downloads and email handoff passed. No page exceptions were observed in the run.                     |
| Accessibility                                    | No axe WCAG 2.0 A/AA, 2.1 AA or 2.2 AA violations were reported on the home, archive, case study, recruiter and article pages in both themes at the tested mobile view.                                                                                                       |
| JavaScript disabled                              | Essential homepage and archive content and links loaded. The contact section retained its email link.                                                                                                                                                                         |
| Printing and PDFs                                | Recruiter view printed in two A4 pages without site chrome. Five role resumes are one page each and the CV is two pages. All six PDFs loaded and had extractable text.                                                                                                        |
| Project evidence links                           | The public repositories and pinned case-study evidence links responded. LinkedIn rejected automated access. IEEE access was checked against Crossref metadata and DOI resolution. The unconfirmed RPN landing URL was kept out of the case-study actions.                     |
| Dependencies and public content                  | Upgraded Next.js after a critical advisory in the baseline audit. The final production dependency audit reported zero known advisories. Targeted checks found no token-shaped secrets in the portfolio source and no personal phone number in the six updated public exports. |
| GitHub refresh                                   | Local dry run fetched 39 nonempty tracked repositories, with zero unreviewed candidates. The weekly workflow produces review artifacts only. Hosted Actions execution is pending until the branch is published.                                                               |

## Review priorities

- Verify selected credentials through issuer links or redacted images. Add the strongest credential proofs first.
- Confirm publication identifiers for research companions, exact contest outcomes and approved links before promoting them.
- Keep deployment coverage explicit in project case studies. Review the public repository and the signed-in workspace separately for each deployment.

## Visual refresh validation

The navy visual refresh was tested against the production static export. It retains the original content audit and its evidence scope.

| Test                           | Result                                                                                                                                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage Lighthouse, mobile    | Performance 99, accessibility 100, best practices 100, SEO 100. LCP 1.7 s and CLS 0.                                                                                                                                        |
| Homepage Lighthouse, desktop   | All four scores 100. LCP 0.6 s and CLS 0.                                                                                                                                                                                   |
| TypeScript, ESLint and Next.js | `npm run check` passed for Next.js 16.5.0.                                                                                                                                                                                  |
| Responsive layout              | Chromium checked homepage width and title bounds from 320 px to 1920 px in both themes.                                                                                                                                     |
| Static export                  | Root and `/Portfolio` builds both resolved 93 distinct local targets across 23 pages.                                                                                                                                       |
| Navigation and accessibility   | Mobile navigation, theme switching, all seven project links from the homepage, archive search, résumé links and essential no-JavaScript content were verified. Axe reported no violations on the checked routes and themes. |

## Professional showcase validation

| Test                              | Result                                                                                                                                                                                                                                                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage Lighthouse, mobile       | Performance 97, accessibility 100, best practices 100 and SEO 100. LCP 2.4 s and CLS 0.                                                                                                                                                                                 |
| Homepage Lighthouse, desktop      | All four scores 100. LCP 0.5 s and CLS 0.                                                                                                                                                                                                                               |
| Production exports                | `npm run check` passed. Both root hosting and the `/Portfolio` build passed an export crawl of 24 HTML files and 174 distinct local targets.                                                                                                                            |
| Responsive and accessible display | The homepage, comparison and recruiter pages were checked from 320 px to 1920 px in both themes. Axe reported no WCAG-tagged violations on the sampled homepage, comparison, recruiter and case-study views.                                                            |
| Visitor flows                     | Chromium verified spotlight switching, case-study jumps, comparison link copying and reload, handling duplicate and invalid comparison inputs, role-specific résumé selection, browser history, existing archive search and essential content with JavaScript disabled. |

Lighthouse results are local lab measurements under a simulated run.

## Personal theme and motion validation

| Test                         | Result                                                                                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage Lighthouse, mobile  | Performance 97, accessibility 100, best practices 100 and SEO 100. LCP 1.7 s and CLS 0.                                                                                                 |
| Homepage Lighthouse, desktop | All four scores 100. LCP 0.4 s and CLS 0.                                                                                                                                               |
| Production exports           | `npm run check` passed. The root version and the `/Portfolio` build each resolved 174 distinct local targets across 24 HTML pages.                                                      |
| Responsive layout            | The homepage and Appearance menu were checked in both color themes, with viewport widths from 320 px to 1920 px. Axe reported no WCAG-tagged violations on the sampled homepage states. |

The homepage illustration is intentionally static on smaller screens. Continuous orbit animation is limited to wider viewports, and the theme respects the system reduced-motion setting.
