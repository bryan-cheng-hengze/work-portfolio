# Bryan Cheng Hengze’s portfolio

The portfolio uses React, TypeScript and Vite. It opens in dark mode and remembers a visitor’s manual theme choice. The [design guide](DESIGN.md) documents the colors, typography, motion and components. The [Impeccable component examples](.impeccable/design.json) use the same tokens.

## Local development

Run `npm ci` to install the locked dependencies, then `npm run dev` to start Vite.

- `npm run lint` checks the source.
- `npm run build` checks TypeScript, creates the production site in `dist/` and writes every page to a file of its own.
- `npm run preview` serves an existing production build locally.
- `npm run resume` prints the résumé to the PDF that the site offers.

## Built pages

A visitor can read a page before the app has loaded. [prerender.tsx](src/prerender.tsx) draws each page during the build and saves it, for example as `dist/projects/aiops/index.html`. [main.tsx](src/main.tsx) then brings it to life. `npm run dev` skips this, so check a change to the first screen with a build.

The first drawing must be the same in the build and in the browser. Leave out anything that depends on the visitor or the date until an effect has run, as [Footer.tsx](src/components/Footer.tsx) does. Guard code that needs the browser at import with `import.meta.env.SSR`.

Unknown addresses and filtered lists stay empty until the app draws them. The script in [index.html](index.html) names the filters, so add a new one there.

## Return visits

[sw.js](src/sw.js) is a service worker. It keeps one copy of the site in the visitor’s browser, so a return visit works without a connection. The copy leaves out pictures and the résumé. Pages still come from the network first, so a new version shows at once. The copy only steps in when there is no answer within half a second. After a deploy, a visitor on such a slow connection sees the old version once more. The build adds the list of files to `dist/sw.js`. It only runs on the deployed site, never on localhost.

To remove it, set `keepCopy` to `false` in [App.tsx](src/App.tsx) and deploy. The worker then deletes its copy and itself on each visitor’s next visit. Don’t delete `sw.js` instead, because that leaves the worker in place.

## Motion

The homepage opens on a wave of thin fins that moves like water under the mouse. [wave.ts](src/scene/wave.ts) draws it live with WebGL 2, in a worker of its own, and [water.ts](src/scene/water.ts) calculates the water. It starts after the text, stops when nothing in view moves and lowers its resolution on slower devices. A still image from `src/assets/scene` replaces it when the system asks for less motion or has no graphics chip. The [design guide](DESIGN.md#opening-scene) explains its parts and how to tune the water. Everything else uses CSS and the browser’s view transitions, with the helpers in [motion.ts](src/lib/motion.ts). Browsers without a feature show the finished state.

## Search and filters

Search and filters live in the URL. For example, `/skills?q=automation` matches a whole category, `/skills?q=R` finds the language and `/journey?type=awards` opens the filtered timeline. Escape clears the search and keeps the selected category. Switching Experience filters preserves the rows the reader opened or closed.

Skills links each discipline to a project when browsing by category. Text searches return skills or tools only. Keep the tools used on individual projects out of the site and its source data.

## Editing the portfolio

The files in [src/data](src/data/) hold the disciplines, projects, contact links, career facts and milestones, skills, tools, goals and navigation. The homepage and Experience page both read [events.ts](src/data/events.ts). Keep its entries in reverse chronological order. A role’s `grade` sets its height on the career chart. The mobile chart counts grade increases after the first full-time role as promotions. Give each role a short `summary` of one contribution from its highlights.

[disciplines.ts](src/data/disciplines.ts) lists the six fields of the role. It fills “One role, six disciplines” on the homepage, the discipline filter on Projects and the first six groups on Skills. Use those exact names in each project's `disciplines` so filtered links like `/projects?discipline=Machine+learning` keep working.

The first four entries in [projects.ts](src/data/projects.ts) appear on the homepage. Write one short, verified `result`. The homepage, project index and article all use it. The article adds the `problem`, the `contribution` with its `work`, and a `flow` of four steps. Keep existing slugs stable so bookmarked links still work.

Use `audience` to identify the people the work serves. Only include a delivery `status` when it is confirmed and public. For a pilot, make that clear in the result as well so someone reading only the card sees it.

Treat this repository and the site as public. Describe what a system does and what changed. Leave out internal product names, partners, customers, amounts, volumes, detection rates and links to private systems. Write “built” for Bryan’s own work and “helped” for shared work.

The Public websites link on Home jumps to `/projects#websites`. Keep the existing names, industries, logos and links for Kyra Technologies and Aurora Legacy. The Security & RBAC Modernization article displays “Confidential” under “Disclosure”. Keep its delivery stage private.

The project drawings are inline SVGs in [ProjectArt.tsx](src/components/ProjectArt.tsx) and [ProjectDiagrams.tsx](src/components/ProjectDiagrams.tsx). Use an 800 × 440 viewBox, register each slug in `ProjectArt` and set its panel colors in [App.css](src/App.css). Omit private product data. [ProjectCard](src/components/ProjectCard.tsx) gives each project a single link with the result as its accessible description.

The About page shows a small copy of [the approved portrait](src/assets/cinema/portrait.webp). The homepage and the link preview image have no photo, so the work leads. The [portrait edit history](src/assets/cinema/portrait.webp.json) sits beside the image. The original photo remains at `src/assets/profile.jpg`.

## Résumé

Edit [resume.html](resume/resume.html) and run `npm run resume`. It needs Google Chrome, or another Chromium named in `CHROME`, and replaces [the PDF](<src/assets/Bryan Cheng Hengze - Resume.pdf>). The command stops if the résumé grows past two pages. Keep its roles, dates and results the same as in [events.ts](src/data/events.ts) and [projects.ts](src/data/projects.ts).

## Hosting

The host must serve a built page such as `projects/aiops/index.html` at `/projects/aiops`, and `index.html` at any other address without a dot. Asset and PDF requests resolve directly. Vercel looks for a file first, and [vercel.json](vercel.json) sends the rest to `index.html`. Set the same rule on any other host. `npm run preview` finds a built page only with a slash at the end, as in `/projects/aiops/`, and always falls back to `index.html`. So it can’t show that a rule is missing: open a page directly on the deployed site.

Every file in `/assets` has a hash of its content in its name, so browsers may keep it for a year without asking again. A missing one must not be kept, because a rollback can bring it back. On Vercel, a `headers` rule would also mark the 404, so [vercel.json](vercel.json) uses `routes`, whose order matters. On any other host, send `Cache-Control: public, max-age=31536000, immutable` for files that exist in `/assets` and `no-store` for a 404 there. Files in `public/` have no hash, so never give them the year.

If the site moves to another address, change it in [resume.html](resume/resume.html) and run `npm run resume`.

Link previews use [social-card.jpg](public/social-card.jpg), which needs a full address. Vercel, Netlify and Cloudflare Pages supply it during the build. On any other host, build with `SITE_URL=https://your-domain npm run build`.
