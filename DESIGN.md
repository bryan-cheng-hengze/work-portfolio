---
name: Bryan Cheng Hengze
description: A personal portfolio of AI, data and payment systems, built around one moving signal and animated line drawings.
colors:
  deep: '#0a0d11'
  ground: '#0f1317'
  surface: '#171c21'
  raised: '#20272d'
  line: '#242b32'
  edge: '#36404a'
  field-edge: '#66727d'
  ink: '#f2f4f6'
  body: '#bac2ca'
  muted: '#929ca6'
  signal: '#9db4c9'
  accent: '#ff9667'
  on-accent: '#1f0f07'
  deep-light: '#e6ebef'
  ground-light: '#f7f8f9'
  surface-light: '#edf0f3'
  raised-light: '#ffffff'
  line-light: '#dde3e8'
  edge-light: '#c3ccd4'
  field-edge-light: '#7d8994'
  ink-light: '#11161b'
  body-light: '#414b55'
  muted-light: '#59646f'
  signal-light: '#54697d'
  accent-light: '#ab3c0d'
  on-accent-light: '#ffffff'
typography:
  name:
    fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif'
    fontSize: clamp(3.25rem, 1.35rem + 5.9vw, 7.125rem)
    fontWeight: 560
    lineHeight: .94
    letterSpacing: '-.055em'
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
  frame: min(80rem, 100% - 2 * clamp(20px, 5vw, 64px))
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

“The signal”

Bryan’s work finds the one unusual event in a steady stream of payments. The homepage opens on that idea: rows of calm traffic move beside his name, a peak rises, and it is picked out in orange. The same orange marks every first action, active state and highlight on the site.

**Key characteristics**

- The name, role and first actions open the page, with the selected work already in view.
- Each project is a full panel with its own color and an animated line drawing.
- Bryan’s promotions form a staircase that visitors can step through.

## Colors

Dark mode is the default. It uses cool near-black grounds: `deep` behind the introduction and the footer, `ground` for the page and `surface` for quiet blocks. Light mode uses cool off-white values in the same roles. The choice is saved on the device.

**Accent**

Orange is the only accent. Use it for the first action on a page, the active state, focus and the flagged peak. It becomes a dark rust in light mode so that text keeps its contrast.

**Project panels**

A panel keeps its own colors in both themes: blue for AIOps, umber for streaming, green for reporting and violet for access control. Set them with `data-project` in [App.css](src/App.css). `--panel` is the ground, `--panel-ink` the lines and supporting text, `--panel-mid` the fine lines and `--panel-hot` the highlight.

## Typography

Hanken Grotesk sets everything, from the name to the form labels. Weight, size and spacing carry the hierarchy. Keep headings at 560 and tighten the letter spacing as they grow.

[index.html](index.html) preloads the one font file. Sizes are in rem, so they follow the visitor’s text setting. The largest styles also have a limit in vw, which keeps “Cheng Hengze” and “Experience” whole at 200% on a phone.

## Layout

Center an 80rem frame with side margins of at least 20px. Space sections with `--section`. The layout follows the width of `#root` through container queries, so enlarged text moves to a simpler layout too.

| Container width | Change |
| --- | --- |
| 64rem and below | Section introductions sit above their content. The tool list has two columns. |
| 48rem and below | Navigation moves into a sheet. The signal field moves below the text. Project panels stack. The career chart keeps its steps and shows its titles below. |
| 36rem and below | Skill and tool lists use one column. Filters fill the row. |
| 22rem and below | Skill rows, recognition and filters wrap for enlarged text. |

The introduction stays pinned while the page slides over it. When it is taller than the screen, it scrolls to its end first.

## Motion

Every movement explains something. Most of it is CSS. Scripts only draw the signal field and mark what has entered the screen.

| Movement | What it tells the visitor | Timing |
| --- | --- | --- |
| Signal field | Steady traffic, then one flagged peak. It follows a mouse. | A new peak every 6.5s |
| Opening sequence | Where to look: name, role, actions. | .9s, staggered by 80–90ms |
| Scroll entrances | New content has arrived. Plays once. | .8s |
| Statement | Words brighten as they are read. | Follows the scroll |
| Career staircase | Each promotion builds on the one before. | 1.5s in total |
| Project drawings | What the system does. They assemble on arrival and respond to hover. | About 1s |
| Project to article | The same panel travels to the top of its article. | .55s |
| Theme | The new theme spreads from the button. | .65s |
| Filters and disclosures | What moved, opened or left. | .45–.55s |

Use `--out` for arrivals and `--in-out` for the theme change. Animate opacity, transforms, clip-path and drawn strokes. The timeline disclosure is the one exception and animates a grid row.

**Rules**

- With reduced motion, everything appears at once and the field shows one settled frame.
- The field has a pause button, remembers it, and stops when it is off screen.
- Going Back shows the page as it was left. Entrances do not replay.
- Content stays visible without scripts and in print.

Add an entrance by spreading `reveal(order)` from [motion.ts](src/lib/motion.ts) onto an element. Use `.enter` or `.unmask` with `step(order)` for the opening of a page.

## Shapes

Use three radii. Panels and large blocks use `panel`, fields and icon tiles use `tile`, and buttons and filters are fully round. Interactive targets are at least 44px.

## Components

### Navigation and contact

Projects, Experience and About stay in the header. More opens Skills, Tools and Roadmap. A marker slides to the current page. On phones, a sheet lists every page with contact and résumé actions. Escape closes a menu and returns focus to its button.

Use one label for each action: “Explore work”, “Get in touch” and “Résumé”. The email address, with a copy button, is in the footer of every page. When copying is blocked, the address is selected instead.

Move focus to the destination after navigation. Back returns it to the link that was used.

### Projects

Each drawing in [ProjectArt.tsx](src/components/ProjectArt.tsx) fills an 800 × 440 viewBox. A flagged peak identifies incident response, converging streams show the pipeline, stacked sheets stand for reporting and a keyhole marks access control. The drawings explain ideas. They must not look like screenshots of private systems.

**Project evidence**

Show the first outcome on Home, in the project index and at the top of the article. Keep the supporting outcomes for “My contribution”.

**Project links**

The whole panel is one link, with the title as its name and the result as its description. If a photograph or logo fails to load, remove its frame and let the text use the space.

**Disclosure**

For Security & RBAC Modernization, use “Disclosure” and “Confidential”. Keep the delivery stage private. For Kyra Technologies and Aurora Legacy, keep only their existing names, industries, logos and links.

### Experience

The homepage staircase is a tab list with six roles. Each step is as high as its grade. Arrow keys, Home and End move between roles. Awards and education follow it, so all 12 milestones appear on Home.

The Experience page lists the same milestones with filters for roles, awards and education. It remembers the entries a visitor opened when the filter changes.

### Directories

Search and a native category selector share the URL. Show a live count and offer a reset when nothing matches. Escape clears the query and keeps the category. “R” finds the language, and matches React inside Frontend development.

Link related projects only when the technology is named in the project’s record. Pair each skill score with a written proficiency.

Brand icons are vendored from Simple Icons in [brand-icons.ts](src/data/brand-icons.ts). Use a Lucide icon when a brand has no usable mark.

## Do's and Don'ts

### Do

- Let the work lead. Bryan’s photo appears once, small, on About.
- Describe Bryan’s own contribution in the first person. Keep team outcomes distinct.
- Test Back, keyboard focus, reduced motion, missing images and 200% text after a layout change.

### Don't

- Add a second accent color or another typeface.
- Invent screenshots, metrics, client claims or technical details.
- Put a photo of Bryan on the homepage or in the link preview image.
- Hide dates, actions or results until hover.
- Add movement that has no meaning, or a scroll listener.
