# Design system

Warm paper, forest green and ink set the editorial palette. The opening pairs a large name with a real portrait and direct links. The first project gets a technical flow alongside its summary. The remaining projects form a ranked reading list with compact screenshot crops on larger screens. Case studies put the problem, architecture and engineering decisions before retained outcomes.

| Element | Decision |
| --- | --- |
| Light palette | Paper `#f8f6ee`, surface `#fffdf6`, ink `#22271f`, muted `#53584b`, forest `#315d43`. |
| Dark palette | Background `#1b201b`, surface `#242b23`, ink `#f6f2e7`, muted `#c0c7b8`, accent `#b3d4ab`. System preference and explicit theme choice. |
| Typography | Self-hosted Bricolage Grotesque for reading and display, JetBrains Mono for compact labels and code. Fluid type tokens in the base stylesheet. |
| Layout | Shared container up to 88rem, fluid gutters and section spacing. Four columns at small sizes and twelve from 768px. Editorial lead splits at 850px and navigation expands at 920px. |
| Controls | Underline for inline actions, filled accent for the primary action, visible focus rings. Search fields and primary navigation controls use a 44px minimum where possible. |
| Motion | Native scrolling, reduced-motion preference, no global reveal animation. Existing local component transitions follow the site preference. |
| Architecture | Ordered HTML lists with text describing transitions. Nodes stack vertically, so the text remains selectable and readable without panning or zooming. |
| Image use | Project capture or labeled diagram. Descriptive case-study alt text, decorative repeated thumbnails, fixed aspect ratios and WebP. |

Core styles are in [editorial.css](../../src/app/editorial.css) with inherited typography and layout primitives in [globals.css](../../src/app/globals.css).
