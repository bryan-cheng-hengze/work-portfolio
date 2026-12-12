# Bryan Cheng Hengze’s portfolio

A React and TypeScript portfolio built with Vite. It opens in dark mode and remembers a visitor’s manual theme choice. The [design guide](DESIGN.md) documents the typography, illustrations and interactions. Newsreader sets Bryan’s name and section headings. Figtree sets project titles, body copy and controls. The [Impeccable component examples](.impeccable/design.json) use the same tokens.

## Local development

Run `npm ci` to install the locked dependencies, then `npm run dev` to start Vite.

- `npm run lint` checks the source.
- `npm run build` checks TypeScript and creates the production site in `dist/`.
- `npm run preview` serves an existing production build locally.

## Search and filters

Search and filters live in the URL. For example, `/skills?q=backend` matches a whole category, `/skills?q=R` finds the language and `/journey?type=awards` opens the filtered timeline. Escape clears the search and keeps the selected category. Switching Experience filters preserves the rows the reader opened or closed.

The directories link to relevant projects for an exact name or a single result. The link uses an exact match in the project's `technologies` array. For example, `/skills?q=SQL` includes partial matches in the list and links to the reporting project under “Projects using SQL”.

## Editing the portfolio

The files in [src/data](src/data/) hold project summaries, contact links, career milestones, skills, tools, learning goals and navigation. The homepage and Experience page both read [events.ts](src/data/events.ts). Keep its entries in reverse chronological order.

The first three entries in [projects.ts](src/data/projects.ts) appear on the homepage. Write one short, verified result in `outcomes[0]`. The homepage, project index and article all use it. The article pairs `summary` with the remaining outcomes under “My contribution”. Use `shortTitle` for the compact title. Keep existing slugs stable so bookmarked links still work.

The Public websites link on Home jumps to `/projects#websites`. Keep the existing names, industries, logos and links for Kyra Technologies and Aurora Legacy. The Security & RBAC Modernization article displays “Confidential” under “Disclosure”. Keep its delivery stage private.

Each [project illustration](src/assets/diagrams/) is an SVG with an 800 × 440 viewBox. Use the same drawing on the homepage, project index and article. Keep it legible at thumbnail size and omit private product data. [ProjectCover](src/components/ProjectCover.tsx) gives each project a single link with the result as its accessible description. Visitors who prefer reduced motion skip the page transition.

The homepage and About page share [the approved portrait](src/assets/cinema/portrait.webp) with its natural charcoal background. Both pages crop the image in CSS without recoloring it. The [portrait edit history](src/assets/cinema/portrait.webp.json) sits beside the image. The original photo remains at `src/assets/profile.jpg`.

The app uses browser history. Configure static hosting to serve `index.html` for application routes such as `/projects/aiops`, while allowing asset and PDF requests to resolve directly.
