---
name: Bryan Cheng Hengze
description: A personal portfolio of AI, data and payment systems, illustrated with original line drawings.
colors:
  ground: '#131416'
  ink: '#f2f1ed'
  body: '#c5c6c7'
  muted: '#a4a6a9'
  line: '#2c2e31'
  edge: '#393b3e'
  surface: '#1e2023'
  hover: '#292c30'
  accent: '#f3bd92'
  ground-light: '#faf9f6'
  ink-light: '#212325'
  body-light: '#46484a'
  muted-light: '#606367'
  line-light: '#e1e0dc'
  edge-light: '#d1d0cc'
  surface-light: '#f0efeb'
  hover-light: '#e7e6e2'
  accent-light: '#914113'
  scrim: rgb(0 0 0 / 60%)
typography:
  display:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 2.25rem
    fontWeight: 430
    lineHeight: 1.12
    letterSpacing: '-.028em'
  headline:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 1.5rem
    fontWeight: 455
    lineHeight: 1.2
    letterSpacing: '-.018em'
  phone-page:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 1.875rem
    fontWeight: 430
    lineHeight: 1.12
    letterSpacing: '-.028em'
  phone-name:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 1.6875rem
    fontWeight: 430
    lineHeight: 1.12
    letterSpacing: '-.028em'
  small-name:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 1.5rem
    fontWeight: 430
    lineHeight: 1.12
    letterSpacing: '-.028em'
  phone-heading:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 1.3125rem
    fontWeight: 455
    lineHeight: 1.2
    letterSpacing: '-.018em'
  mark:
    fontFamily: '"Newsreader Variable", Georgia, serif'
    fontSize: 1.75rem
    fontWeight: 530
    lineHeight: 1
    letterSpacing: '-.04em'
  title:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: 1.0625rem
    fontWeight: 570
    lineHeight: 1.35
    letterSpacing: '-.016em'
  outcome:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: 1.125rem
    fontWeight: 510
    lineHeight: 1.45
    letterSpacing: '-.012em'
  tablet-outcome:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: 1.0625rem
    fontWeight: 510
    lineHeight: 1.45
    letterSpacing: '-.012em'
  phone-outcome:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: 1rem
    fontWeight: 510
    lineHeight: 1.45
    letterSpacing: '-.012em'
  event:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: 1rem
    fontWeight: 540
    lineHeight: 1.4
    letterSpacing: '-.012em'
  body:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: .9375rem
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: '-.006em'
  label:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: .875rem
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: '-.006em'
  action:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: .875rem
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: '-.006em'
  field:
    fontFamily: '"Figtree Variable", system-ui, sans-serif'
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: '-.006em'
rounded:
  control: .375rem
  media: .5rem
spacing:
  frame: min(56rem, 100% - 2 * clamp(18px, 5.2vw, 56px))
  gutter: clamp(1.25rem, 3vw, 2rem)
  header-height: clamp(60px, 4.25rem, 88px)
  target: clamp(44px, 2.75rem, 56px)
  section-space: 3.25rem
  header-height-mobile: clamp(56px, 3.75rem, 76px)
  section-space-tablet: 2.5rem
  section-space-phone: 2.25rem
components:
  text-link:
    typography: '{typography.action}'
    textColor: '{colors.body}'
  text-link-accent:
    typography: '{typography.action}'
    textColor: '{colors.accent}'
  text-link-hover:
    textColor: '{colors.accent}'
  button-primary:
    typography: '{typography.action}'
    textColor: '{colors.ground}'
    backgroundColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: .55rem 1rem
  button-primary-hover:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.ground}'
  icon-button:
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    size: '{spacing.target}'
  navigation:
    backgroundColor: '{colors.ground}'
    textColor: '{colors.body}'
    height: '{spacing.header-height}'
  menu:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.media}'
    padding: .25rem
  menu-item-hover:
    backgroundColor: '{colors.hover}'
    rounded: '{rounded.control}'
    padding: .5rem .8rem
  project-cover:
    rounded: '{rounded.media}'
  project-caption:
    textColor: '{colors.ink}'
    typography: '{typography.title}'
  project-result:
    textColor: '{colors.body}'
    typography: '{typography.body}'
  project-outcome:
    textColor: '{colors.body}'
    typography: '{typography.outcome}'
  milestone:
    textColor: '{colors.ink}'
    typography: '{typography.event}'
    padding: .85rem 0
  experience-row:
    textColor: '{colors.ink}'
    typography: '{typography.event}'
    padding: .85rem 0
  filter:
    textColor: '{colors.muted}'
    typography: '{typography.label}'
  filter-active:
    textColor: '{colors.ink}'
  search:
    textColor: '{colors.ink}'
    typography: '{typography.field}'
    rounded: '{rounded.control}'
    padding: .6rem 2.75rem .6rem 3rem
  category-select:
    textColor: '{colors.ink}'
    typography: '{typography.field}'
    rounded: '{rounded.control}'
    padding: .6rem 2.75rem .6rem 1rem
---

# Design System: Bryan Cheng Hengze

## Overview

**Creative north star**

“Bryan’s work in payments”

Introduce Bryan by name, show what changed for the people who use his systems and make his experience easy to inspect. A hiring manager can download the résumé immediately. A prospective client can look at the public websites, read a specific result and reach Bryan from any page.

**Key characteristics**

- The name, role and portrait sit together at the start of the page.
- Each engineering project pairs a custom line drawing with one verified result.
- All 12 dates stay visible in the homepage timeline. Experience lets visitors compare entries.

## Colors

Dark mode opens on charcoal (#131416) with warm white headings (#f2f1ed), silver body text (#c5c6c7) and pewter metadata (#a4a6a9). Light mode uses warm paper (#faf9f6), near-black headings (#212325), gray copy (#46484a) and darker labels (#606367). Save an explicit choice locally when storage is available.

**Accent**

Reserve the warm accent for the first work link, active states, focus and feedback. Keep each drawing’s own palette in both themes.

Apricot (#f3bd92) becomes rust (#914113) in light mode. Use a two-pixel focus outline with a four-pixel offset. Mix 65% muted text color with 35% edge color for form borders. Use the quieter dividers only to group rows.

## Typography

Newsreader gives the name, BC mark and section headings the character of a byline. Its fallbacks are Georgia and serif. Figtree sets the role, descriptions, project titles and controls, with a system sans serif fallback. Sizes below are in CSS pixels at a 16px browser default.

| Use | Wide screen | 390px phone | Weight |
| --- | ---: | ---: | ---: |
| Name on Home | 36 | 27 | 430 |
| Interior page title | 36 | 30 | 430 |
| Section heading | 24 | 21 | 455 |
| BC mark | 28 | 24 | 530 |
| Project title on a preview | 17 | 16 | 570 |
| Lead result in an article | 18 | 16 | 510 |
| Body copy | 15 | 15 | 400 |
| Project result on Home | 15 | 14 | 400 |
| Milestone title | 16 | 15 | 540 |
| Dates and highlights | 14 | 14 | 400 |
| Text links | 14 | 14 | 500 |
| Form fields | 16 | 16 | 400 |

**Type scale**

Size headings in rem. A wider monitor adds space around the page. A larger user font setting increases the text.

Use a line height of 1.56 for paragraphs and 1.45 for the lead result. Limit the desktop introduction to 55ch and article paragraphs to 62ch. The name steps down to 1.5rem on small phones. Keep dates at .875rem.

## Layout

Center a 56rem column. Allow at least 18px on each side. Let the margins widen naturally once the column reaches its maximum width. The 68px sticky header and footer share the same edges as the portrait and work list.

Place the portrait beside the introduction. Give each selected project a landscape illustration on the left, a name and result in the middle and an arrow on the right. Use two columns of larger illustrations in the project index.

The layout follows the width of the portfolio container and the visitor’s text settings.

| Container width | Change |
| --- | --- |
| 55rem and below | Stack section labels and details. |
| 48rem and below | Switch to the mobile menu, reduce the header to 60px and stack the article with a 17px result. |
| 40rem and below | Put the portrait beside the name, let the introduction span the column, move featured thumbnails to the right and stack the project index. |
| 32rem and below | Tighten the introduction and keep numeric skill ratings visible. |
| 23.5rem and below | Place both work links below the heading. Use a 24px name and 15px featured titles. |
| Under 22.5rem | Hide the small directional arrow on featured rows. |
| Under 20rem | Stack pictures and captions to let enlarged text wrap. |
| Under 15rem | Allow hyphenation on long project titles. |

## Elevation & Depth

Fine rules and whitespace separate sections. The desktop menu uses a surface fill and border. The mobile dialog dims the page with a 60% black backdrop. Keep the page, work list and timeline free of shadows.

The selected drawing moves between a preview and its article over 360ms. The page fades over 180ms. Keep the header in place. When the visitor prefers reduced motion, skip the transition and preserve immediate feedback through color, labels and disclosure state.

## Shapes

Use 6px corners for fields and 8px corners for media at default settings. Small circles connect the timeline and the open entry has a solid marker. Preserve at least 44px for primary touch controls even when a glyph measures only 18px.

## Components

### Navigation and contact

Keep Projects, Experience and About together in the header. More opens Skills, Tools and Roadmap. On phones, put Home and the three main pages first. Separate the secondary links with a rule. Escape returns to the trigger. If the layout changes while a menu is open, close it and focus the visible menu button.

Explore work jumps to the selected projects. The résumé link downloads the PDF. Keep contact in the header and the address in the footer. Reserve space for copy feedback. Select the address for manual copying when clipboard access fails.

Move keyboard focus to the destination. Back restores the originating link or menu control, including after a jump to contact, and restores previously expanded entries.

### Projects

Draw in an 800 × 440 SVG viewBox. A signal spike identifies incident response, converging paths show streaming, layers represent reporting and a keyhole marks access control. Adjust line weights at 255px and simplify the artwork again at 145px. These drawings explain concepts without displaying private data.

**Project evidence**

Use the same first outcome on Home, in the project index and above the article. Save Bryan’s account of the work and the supporting outcomes for “My contribution”.

Let visitors reach Public websites directly from Selected work. All projects opens the index. Give the drawing 47% of the available width beside the article title on desktop.

**Project links**

Give each project one keyboard stop. Use its title as the accessible name and the adjacent result as its description.

Let the name, description and image activate the same link. If an image fails, remove the empty figure and give the text its space.

**Disclosure**

For Security & RBAC Modernization, use “Disclosure” and “Confidential”. Keep the delivery stage private. For Kyra Technologies and Aurora Legacy, retain only their existing names, industries, images and links.

### Experience

Keep Milestones & growth on the homepage with the current role open. Allow one expanded entry at a time. Keep the date and title below the sticky header even when large text pushes the highlights below the viewport. On Experience, put the count beside the title, offer filters for roles, awards and education, and remember the entries visitors open or close as they switch filters.

### Directories

Use search and a native category selector together. Keep filters in the URL and preserve focus while typing. Show a live count and give empty states a reset action. Escape clears the query and preserves the category. Resolve one-letter searches inside the chosen category. R finds the language across all categories and matches React within Frontend development.

**Directory matches**

Show related work for an exact name or a single result. Credit a project only when the technology appears by name in its record.

Kafka links to AIOps and streaming. Searching SQL keeps NoSQL, MySQL and KSQL visible while identifying the reporting project under “Projects using SQL”. Distinguish the wider experience totals on About from the selections listed on Skills and Tools. Pair each skill score with a written proficiency.

## Do's and Don'ts

### Do

- Use the same approved portrait on Home and About.
- Use the first person to describe Bryan’s own contribution. Keep team outcomes distinct.
- Test keyboard focus after Back, touch targets, missing media and text at 200%.

### Don't

- Avoid panoramic banners, oversized slogans and decorative badges.
- Avoid invented product screenshots, metrics, client claims or technical details.
- Avoid hiding dates, actions or results until hover.
