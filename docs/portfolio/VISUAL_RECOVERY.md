# Original design recovery

The visual reference is `318c841` rendered from a detached worktree. The production comparison is `912cbe4` rendered from the public Cloudflare site. Both were captured in Chromium at 390, 768, 1440 and 1920 CSS pixels. Each matrix contains 24 route and viewport captures covering Home, Explorer, the pipeline and RouteWise case studies, Recruiter and Compare. All captured routes returned HTTP 200 and fit the viewport. Separate captures cover the major homepage sections and the dark hero.

## Feature inventory

| Feature | Original | Current production | Candidate |
| --- | --- | --- | --- |
| Theme, background and identity | Cool blue and navy, radial atmosphere, original K monogram and blue-to-teal orbit mark | Warm paper and green palette, flat header and prominent portrait | Restores the original palette, orbit and navigation mark. A fine grid under the orbit adds depth. Portrait remains in About. |
| Type and hero | Bricolage Grotesque, JetBrains Mono, two-line name, education and achievement signals, availability, two calls to action | Same font files, larger name, shorter positioning and direct résumé | Keeps the tighter copy and headline hierarchy. Restores the linked achievement, availability, orbit and recruiter access. |
| Motion | Desktop orbital paths and pointer tracking, native touch scrolling, Lenis on desktop, section reveals and scroll progress | Orbit and reveal mounts removed. Theme transitions, some CSS motion and route transitions retained | Restores orbital motion, mouse/trackpad scroll, reveals and timeline motion. The mobile orbit and reduced-motion preference remain static. |
| Navigation | Floating header, section tracking, active states, fullscreen mobile menu, command and terminal buttons | Sticky flat header with fewer sections. Mobile explorer link added | Restores floating header and active navigation. Keeps the mobile explorer link and gives deep routes an opaque navigation surface. |
| Project selection | Contrast between a lead feature, larger media cards and a project index | Six verified flagships and a compact list with small screenshots | Keeps the flagship order and verification. Gives the lead pipeline a dark architecture panel and the other projects large framed media. |
| Project study | Large headers, artwork or captures, metric cards, comparison link, jump links and adjacent navigation | Stronger evidence and limitations, compact text composition, comparison shortcut and metric cards removed | Restores visible metric cards, comparison link and a framed header with preserved evidence and deep links. |
| Explorer | Search, categories, technology, status, sort, grid and list | Filters retained and demo links improved | Retains filters and adds preview media in grid view for projects with authentic captures. |
| Research | IEEE publication and prototype references | RouteWise added as a research showcase | Retains the publication and RouteWise copy. Adds the public illustrated journey stages to the RouteWise panel. |
| Experience | Scroll-linked timeline, milestones, roles, dates, detail and tools | Concise dated entries with direct résumé access | Restores timeline and role details. Keeps the direct résumé and CV link and keeps content visible independently of animation. |
| Skills | Keyboard-operated categories, skill chips and project and work evidence | Static categories with links | Restores evidence drill-down with MCP, Yjs and SQLite and wraps categories in a mobile grid. |
| Achievements | Prominent hero program marker; detailed credentials and education sections | Detailed credentials and publications retained. Hero marker removed | Restores the program marker as a link to credentials and keeps detailed sections. |
| Theme controls | Light, Dark and System, saved theme and reduced-motion setting | Preserved | Retains saved settings and covers restored motion with the same preference. |
| Command menu and shortcuts | Search projects, writing and credentials, keyboard jump help and shortcuts | Global shortcuts and menus absent | Brings back lazy command search and shortcut help, with focus containment in the shortcut dialog. |
| Terminal | Optional simulated portfolio shell with project, résumé, contact and help commands, history and completion | Absent | Restores the portfolio shell. Completion uses Ctrl+Space so Tab can navigate and wrap within the dialog. |
| Footer and secondary tools | Local time, back-to-top, social and anchor links, comparison, recruiter tracks, share tools, RSS, BibTeX and email | Most retained, terminal entry removed | Restores footer discovery of command tools. Retains recruiter and external content, search and sharing. |
| Previously inactive code | Intro, custom cursor, marquees, decorative rotating text, WebGL variants, unused signal landscape and effects were present in source. The original route tree did not mount them. | Inactive | Remain inactive. The original rendered orbit provides the identity and visual motion. |

## Visual comparison

On desktop the original splits attention between the name and a bespoke illustration, while the production portrait sits against a much wider blank center. On mobile the original puts a long biography and two status lines before the art, pushing it below the first screen. The candidate uses the current concise statement and resizes the original mark so the beginning of the visual identity arrives sooner. Original case studies introduced framed artwork, metric panels and comparison controls more prominently. Production improved evidence and readability. The candidate combines the verified structure with the stronger original presentation.

## Preview and release status

The candidate lives on `codex/portfolio-original-design`. The production domain stays on `912cbe4` until explicit visual approval.

From the repository, use Node 22.19+ or 24 and run:

```sh
npm ci
npm run check
python3 scripts/validate-export.py
npx --no-install wrangler dev --local --ip 127.0.0.1 --port 4185
```

Open `http://127.0.0.1:4185/`. Captures are Git-ignored under `.portfolio-local/visual-review/`. The original worktree is `/tmp/portfolio-original-318c841`.
