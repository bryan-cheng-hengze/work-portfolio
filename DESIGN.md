---
name: Bryan Cheng Hengze
description: A personal portfolio of AI, data and payment systems, built around one cinematic wave that moves like water and animated line drawings.
colors:
  deep: '#0b0e14'
  ground: '#0f131b'
  surface: '#171d28'
  raised: '#1f2735'
  line: '#232c3a'
  edge: '#36425a'
  field-edge: '#69768f'
  ink: '#f3f6fb'
  body: '#b7c0d0'
  muted: '#919db2'
  accent: '#8fb4ff'
  on-accent: '#0a1833'
  deep-light: '#f3f7fd'
  ground-light: '#fbfcfe'
  surface-light: '#edf3fc'
  raised-light: '#ffffff'
  line-light: '#dbe4f2'
  edge-light: '#bccbe3'
  field-edge-light: '#7383a3'
  ink-light: '#0a1530'
  body-light: '#42506e'
  muted-light: '#566382'
  accent-light: '#0d49cf'
  on-accent-light: '#ffffff'
typography:
  name:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: min(var(--frame-width) / 12.3, 16svh)
    fontWeight: 540
    lineHeight: .94
    letterSpacing: '-.045em'
  page:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: clamp(min(2.625rem, 18vw), 1.6rem + 4.6vw, 5.5rem)
    fontWeight: 560
  heading:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: clamp(2rem, 1.5rem + 2.2vw, 3.5rem)
    fontWeight: 560
  title:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: clamp(1.375rem, 1.2rem + .75vw, 1.875rem)
    fontWeight: 560
    lineHeight: 1.15
    letterSpacing: '-.025em'
  lead:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: clamp(1.1875rem, 1.1rem + .35vw, 1.375rem)
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: .9375rem
    fontWeight: 540
rounded:
  panel: clamp(1.25rem, 1rem + .8vw, 1.75rem)
  tile: .875rem
  control: 99rem
spacing:
  frame: min(max(80rem, 64vw), 100% - 2 * clamp(20px, 5vw, 64px))
  header-height: clamp(64px, 4.5rem, 88px)
  section: clamp(4.5rem, 3rem + 6vw, 8.5rem)
  target: clamp(44px, 2.75rem, 56px)
components:
  button-accent:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    typography: '{typography.label}'
    rounded: '{rounded.control}'
    height: '{spacing.target}'
  button-solid:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.ground}'
    typography: '{typography.label}'
    rounded: '{rounded.control}'
  button-quiet:
    textColor: '{colors.ink}'
    typography: '{typography.label}'
    rounded: '{rounded.control}'
  text-link:
    textColor: '{colors.ink}'
    typography: '{typography.label}'
  project-panel:
    textColor: '#f5f7f9'
    typography: '{typography.title}'
    rounded: '{rounded.panel}'
  filter-active:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.ground}'
    rounded: '{rounded.control}'
  search:
    textColor: '{colors.ink}'
    typography: '{typography.body}'
    rounded: '{rounded.tile}'
---

# Design System: Bryan Cheng Hengze

## Overview

**Creative north star**

“The wave”

The homepage opens on a wide wave made of thin blue and white fins. It is calm, and it hints at Bryan’s field without drawing it: many separate signals that move as one. The mouse pushes through the wave like a hand through water, and the wave answers with real physics. The same blue marks every first action, active state and highlight on the site.

**Key characteristics**

- The name stands large beside a live scene that fills the first screen.
- The wave moves with the mouse: a broad swell rolls ahead of it and carries on.
- Each selected project fills the screen, and the next one slides over it.
- Every page ends on a closing shot of the same wave.
- Visitors can follow Bryan’s rise from intern to associate manager and explore each role.

## Colors

Dark mode is the default. It uses blue-black values: `deep` behind the introduction and the footer, `ground` for the page and `surface` for quiet blocks. Light mode uses blue-tinted whites in the same roles. The choice is saved on the device. Printed pages always use the light colors. Avoid orange, which reads as another company’s brand.

**Accent**

Blue is the only accent. Use it for the first action on a page, the active state and focus. It is deep in light mode and pale in dark mode, so that text keeps its contrast. Highlights in the scene are sky blue too, because white light on blue looks purple.

**Project panels**

Each project keeps its own blue in both themes and everywhere its drawing appears. Alternate brighter and deeper blues across the gallery. Set them with `data-project` in [App.css](src/App.css). `--panel` is the ground, `--panel-ink` the lines and supporting text, `--panel-mid` the fine lines and `--panel-hot` the highlight.

**The scene**

The scene has its own day and night colors at the top of [wave.ts](src/scene/wave.ts). They run from the lowest fins to the highest. The scene fades to `deep` behind the words, and the menu gets a shade when scrolling brings the wave behind it.

## Typography

Hanken Grotesk sets everything, from the name to the form labels. Weight, size and spacing carry the hierarchy. Keep headings at 560 and tighten the letter spacing as they grow.

[index.html](index.html) preloads the one font file. Sizes are in rem, so they follow the visitor’s text setting. Page titles also have a limit in vw, which keeps “Experience” whole at 200% on a phone. The name on the homepage takes two lines and is sized from the frame and the height of the screen.

## Layout

Center an 80rem frame with side margins of at least 20px. On screens wider than 2000px the frame grows to 64% of the width. Space sections with `--section`. The layout follows the width of `#root` through container queries, so enlarged text moves to a simpler layout too.

| Container width | Change |
| --- | --- |
| 64rem and below | Section introductions sit above their content. The homepage actions sit below the introduction. Tools, disciplines and the roadmap have two columns. |
| 48rem and below | Navigation moves into a sheet. Project panels stack and scroll normally. The roadmap has one column. A compact career chart sits above an expandable list of roles, newest first. |
| 36rem and below | Skill and tool lists use one column. The disciplines become a list with thumbnails. Filters fill the row. |
| 22rem and below | Facts, steps, recognition and filters wrap for enlarged text. The thumbnails go. |

The introduction fills the screen and stays pinned until the work covers it. The camera starts moving with the scroll. After 12% of a screen, Selected work slides over the wave with its heading already visible. When the introduction is taller than the screen, it scrolls to its end first.

The selected projects stick below the header and stack. Screens shorter than 38rem show them in a normal column.

## Motion

Every movement explains something. Most of it is CSS. Scripts only draw the scene and mark what has entered the screen.

| Movement | What it tells the visitor | Timing |
| --- | --- | --- |
| Opening scene | The wave rises from the left and then sways. The camera leans towards the mouse. | Rises in 3.4s |
| Water | The wave answers the visitor. It follows the direction and speed of the mouse or a finger. | Settles in about 4s |
| Camera | Scrolling takes the camera low over the wave and leads to the work. | Follows the scroll |
| Opening sequence | Where to look: the light crosses the name, then the role and actions arrive. | Name 2.6s, the rest from 1.1s |
| Project stack | One project ends and the next begins. | Follows the scroll |
| Scroll entrances | New content has arrived. Plays once. | .8s |
| Statement | Words brighten as they are read. | Follows the scroll |
| Career chart | The line rises with each new grade. | 1.5s for the staircase, .85s for the mobile chart |
| Project drawings | What the system does. They assemble on arrival and respond to hover. | About 1s |
| System steps | The order of the work. A line draws from step to step. | 1.3s in total |
| Project to article | The same panel travels to the top of its article. | .55s |
| Theme | The new theme spreads from the button. | .65s |
| Filters and disclosures | What moved, opened or left. | .45–.55s |

Use `--out` for arrivals and `--in-out` for the theme change. Animate opacity, transforms, clip-path and drawn strokes. The timeline disclosure is the one exception and animates a grid row.

**Rules**

- With reduced motion, everything appears at once. A still image takes the place of the scene, and the page scrolls normally.
- The scene stops when it is off screen, or when the page covers all of it but the still sky. It has no pause button; the system’s reduced motion setting turns it off.
- Without a graphics chip, or if the scene fails, the same still image appears.
- Going Back shows the page as it was left. Entrances do not replay.
- Content stays visible without scripts and in print.

Add an entrance by spreading `reveal(order)` from [motion.ts](src/lib/motion.ts) onto an element. Use `.enter` or `.unmask` with `step(order)` for the opening of a page.

## Shapes

Use three radii. Panels and large blocks use `panel`, fields and icon tiles use `tile`, and buttons and filters are fully round. Interactive targets are at least 44px.

## Components

### Opening scene

[wave.ts](src/scene/wave.ts) draws 128 thin fins with WebGL 2 and no library. Their tops follow one shape, which sways around the view that Bryan chose. [gl.ts](src/scene/gl.ts) holds the camera, lamps and color finish. [scene.ts](src/scene/scene.ts) keeps the time, the scroll and the mouse. [worker.ts](src/scene/worker.ts) draws the wave on a separate thread.

The top of `.hero-space` marks the start of the camera move and its bottom lines up with Selected work. A CSS view timeline follows this marker to fade the text and shade the menu. [OpeningScene.tsx](src/scene/OpeningScene.tsx) observes the same marker to update the camera and handles the fade in browsers without view timelines.

“Explore work” leaves a strip of still sky open under the menu, so the drawing stops there once the wave has come to rest. The top 18% of the picture is always sky, or 12.5% on a tall screen. Check these limits in OpeningScene.tsx after changing the shape or the camera.

The full picture takes hundreds of megabytes of graphics memory. So a small one takes its place when the tab has been hidden, or the opening more than a screen away, for 2 seconds. The full one returns in about two frames, and one screen early when scrolling. The small one has the same shape, theme and camera, so the change is hard to see.

It starts after the text and lowers its resolution when frames run late. Screen readers skip it, because it is decoration.

**Water**

[water.ts](src/scene/water.ts) moves the wave under the mouse. It follows the linear theory of water waves, with lengths in meters and the gravity of Earth:

- The mouse pushes a broad paddle that stands across the way it goes. So it raises one long, round swell instead of a peak. The paddle has momentum, as if a spring pulled it along. Water rises where it arrives and falls where it was, so the amount of water stays the same.
- Long waves travel faster than short ones. The swell rolls on after the mouse stops, and smaller waves follow it.
- Water that rises has come together from both sides, so the fins also move sideways.
- A mouse at rest draws the water up a little, as the moon raises the tide. When it leaves, that water falls and ripples out.
- Friction calms the water, and thick water calms short ripples first.

Change its character with the constants at the top of the file. `lift` sets how high the swell is, `wide` and `thick` how broad it is, and `friction` how long it lasts. A small `thick` makes the crest pointed, which Bryan did not like. Keep it at .8 or more, because the water is calculated every 42 cm and filled in between. Each wave has an exact solution, so any values stay stable at any frame rate. `swell` in [wave.ts](src/scene/wave.ts) exists twice, in the shader and in TypeScript, to find the spot under the mouse. Change both together.

**Still images**

The images in `src/assets/scene` are frames of the same scene. The wide and tall ones replace it when it can’t run. The closing ones sit behind Get in touch: 3840 pixels wide for sharp and 4K screens, 1920 for plain ones and a tall crop for phones. The browser downloads only the one it needs. Export them again after changing the shape, light or colors. Render them at least that large and save them as AVIF, because an enlarged image looks soft beside the text.

### Navigation and contact

Home, Projects, Experience and About stay in the header. There is no logo, so Home is the way back. More opens Skills, Tools and Roadmap. A marker slides to the current page. On phones, a sheet lists every page with contact and résumé actions. Escape closes a menu and returns focus to its button.

Use one label for each action: “Explore work”, “Get in touch” and “Résumé”. The email address, with a copy button, is in the footer of every page. When copying is blocked, the address is selected instead.

Move focus to the destination after navigation. Back returns it to the link that was used.

### Projects

Show all case studies by default. A native discipline selector filters the work and keeps the choice in the URL. Show the matching count beside it. When the count is odd, the first panel spans both columns. Keep the public websites available in every view.

Each drawing registered in [ProjectArt.tsx](src/components/ProjectArt.tsx) fills an 800 × 440 viewBox. A flagged peak identifies incident response. One question finds its way through a web of sources for the AI assistants. A few raised flags stand out in a field of payments for fraud detection. Converging streams show the pipeline, stacked sheets stand for reporting, loops that end in a check mark show automation and a keyhole marks access control.

In [ProjectDiagrams.tsx](src/components/ProjectDiagrams.tsx), parallel paths show background processing, a timeline connects project handoffs and a lens picks out one unusual response. Two curves show a price difference, a funnel narrows prospects and a seal marks verification. Draw illustrative patterns. Never reproduce private screens or plot company data.

**Project evidence**

Show the `result` on Home, in the project index and at the top of the article. The article then follows one order: the problem, “My contribution”, and “How it works” in four steps. Keep every article general enough for the public, and end it with an offer to talk.

**Project links**

The whole panel is one link, with the title as its name and the result as its description. If a photograph or logo fails to load, remove its frame and let the text use the space.

**Disclosure**

Describe each project through its outcome and disciplines. Name its audience when useful. Show a delivery stage only when it is public and confirmed. Identify a pilot on both the card and the article. Keep the specific tools and services behind each project private, including in project data and examples.

For Security & RBAC Modernization, use “Disclosure” and “Confidential”. Keep the delivery stage private. For Kyra Technologies and Aurora Legacy, keep only their existing names, industries, logos and links.

### Range and facts

“One role, six disciplines” on Home shows how wide the job is. Each field borrows the drawing of the project that shows it best and links to it. The whole field is the link.

The facts under the statement hold four short career numbers. Use only facts that are safe to publish and that an interviewer can check. Set the value in blue and the label below it.

### Experience

The homepage charts six roles from left to right. Each role has equal space and its height reflects its grade. The move from DevSecOps to AIOps stays level. On wide screens each step is a tab.

On narrow screens a line echoes the opening wave. Up arrows mark promotions on the line and in the list below. Each row shows the date, role and one contribution. Tapping a point, year or row opens the grade and full highlights. Readers can open several roles to compare them. Arrow keys, Home and End move between roles in both layouts. Awards and education follow, so all 12 milestones appear on Home.

The Experience page lists the same milestones with filters for roles, awards and education. It remembers the entries a visitor opened when the filter changes.

### Directories

Search and a native category selector share the URL. Show a live count and offer a reset when nothing matches. Escape clears the query and keeps the category. “R” finds the language, and “automation” finds the whole field.

Link disciplines to projects when browsing Skills. Keep search results independent of projects. Say in one line what Bryan does with each skill or tool. There are no scores, because a percentage can’t be checked.

The roadmap has four horizons. The line of time is bright for what is reached, and a dot marks today.

Brand icons are vendored from Simple Icons in [brand-icons.ts](src/data/brand-icons.ts). Use a Lucide icon when a brand has no usable mark.

### Résumé

[resume.html](resume/resume.html) prints to two A4 pages in the site’s typeface and blue. It has one column, plain headings and real text, so applicant tracking systems can read it. It uses static font files, because a variable font prints as outlines.

## Do's and Don'ts

### Do

- Let the work lead. Bryan’s photo appears once, small, on About.
- Describe Bryan’s own contribution in the first person. Write “helped” for shared work.
- Test Back, keyboard focus, reduced motion, missing images and 200% text after a layout change.

### Don't

- Add a second accent color or another typeface.
- Invent screenshots, metrics, client claims or technical details.
- Name internal products, partners, amounts, volumes or detection rates.
- Put a photo of Bryan on the homepage or in the link preview image.
- Let the wave pass at full strength behind text.
- Use orange, or white highlights that turn the blue purple.
- Hide dates, actions or results until hover.
- Add movement that has no meaning, or a scroll listener.
