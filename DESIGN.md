---
name: Adam Grady
description: A drive across South Dakota, from morning in the Black Hills to night in Sioux Falls.
colors:
  sky: '#bcd6dc'
  spruce: '#4d8177'
  pine: '#1c4a40'
  needle: '#0f2e28'
  ink: '#12332c'
  wheat: '#e6bb52'
  straw: '#f4cf58'
  post: '#6d4f35'
  barn: '#a63d33'
  sign: '#fffaf0'
  plum: '#4b3565'
  night: '#232648'
  suburb: '#2d4a58'
  river: '#264a68'
  lamp: '#f6c795'
  cream: '#fff8e6'
  mist: '#f1f6f4'
  fog: '#dde9e5'
  moss: '#3d5f57'
  asphalt: '#414b57'
  shoulder: '#ecdcb0'
  control-line: '#9dbcb3'
typography:
  display:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(3.25rem, 5.7vw, 6rem)'
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: '-0.025em'
  page-title:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '4.5rem'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.02em'
  headline:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '3.75rem'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: '-0.015em'
  subhead:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: '-0.015em'
  title:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 700
    lineHeight: 1.375
  lead:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 400
  body:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: 'Overpass, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 700
    lineHeight: 1.25
  code:
    fontFamily: 'Geist Mono, ui-monospace, monospace'
    fontWeight: 500
rounded:
  code: '3px'
  control: '5px'
  panel: '6px'
spacing:
  page-gutter: 'clamp(1.25rem, 5vw, 5rem)'
  page-max: '84rem'
  road: 'clamp(2.5rem, 5.8vw, 5.25rem)'
  header: '4.5rem'
components:
  button-pine:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.cream}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: '0.95rem 1.75rem 0.7rem'
  button-pine-hover:
    backgroundColor: '{colors.pine}'
  button-lamp:
    backgroundColor: '{colors.lamp}'
    textColor: '{colors.night}'
    typography: '{typography.button}'
    rounded: '{rounded.control}'
    padding: '0.95rem 1.75rem 0.7rem'
  button-lamp-hover:
    backgroundColor: '{colors.cream}'
  billboard:
    backgroundColor: '{colors.sign}'
    textColor: '{colors.ink}'
    padding: '1.5rem 1.75rem 1.25rem'
  input:
    backgroundColor: '#ffffff'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '0.625rem 1rem 0.375rem'
  starter-question:
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '0.625rem 1rem 0.375rem'
  starter-question-hover:
    backgroundColor: '{colors.fog}'
  chat-message-user:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.cream}'
    rounded: '{rounded.control}'
    padding: '0.625rem 1rem 0.5rem'
  chat-message-reply:
    backgroundColor: '{colors.fog}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '0.625rem 1rem 0.5rem'
  code-board:
    backgroundColor: '{colors.needle}'
    textColor: '{colors.cream}'
    rounded: '{rounded.control}'
    padding: '1.25rem'
---

# Design System: Adam Grady

## Overview

**Creative North Star: "The Drive Across South Dakota"**

The landing page is a drive from west to east. It starts on a morning in the Black Hills, crosses the prairie at midday, reaches dusk, and ends at night in Sioux Falls. Each part of the page is a place on that drive. The ground fills the page from edge to edge, and the content sits on it.

One road links the whole page, seen from one viewpoint. You look down at the land from the west. The hills are furthest away at the top, and the falls are nearest at the bottom. Things lower on the page stand in front of things above them. The sky appears once, at the top.

Everything is drawn flat: solid shapes in layers, with a darker side for shade. The lettering is Overpass, which is drawn from US road signs. Reading pages are quieter. They keep a strip of sky and land at the top, then give the rest of the page to the text.

**Key Characteristics:**

- One road, one viewpoint, one drive from morning to night.
- Flat, rolling layers of colour that fill whole sections.
- Road sign lettering at every size.
- Projects on wooden billboards, with real screenshots.
- A small pickup that drives the road as you scroll.
- Calm reading pages under a strip of the same land.

## Colors

The colours follow the time of day and the land: pale sky, pine, wheat, rose, plum, then deep blue.

Most are custom properties in `src/styles/global.css`. Asphalt, Shoulder and Control Line are written as plain hex values where they are used. The in-between colours of the land live in the `Layer` lists beside each section, and artwork colours live in `scripts/generate-scene.mjs`.

### Primary

- **Ink** (#12332c): Text on light ground, the main button, your own chat messages, and the focus outline. It is a very dark green, not black.
- **Pine** (#1c4a40): The ground of the foothills, the mobile menu, the next-page band, and the main button on hover.
- **Wheat** (#e6bb52): The ground of the prairie.
- **Plum** (#4b3565): The ground at dusk, behind the work history.

### Secondary

- **Morning Sky** (#bcd6dc): The top of every page. It warms to #f4e0bd at the horizon.
- **Suburb** (#2d4a58): Where the ground arrives at the edge of the city.
- **Night** (#232648): The header over the city and the falls, and text on the lamp button.
- **River** (#264a68): The water under the falls, and the footer that continues it.

### Tertiary

- **Straw** (#f4cf58): The centre line of the road, small headings on pine, the current item in the mobile menu, and text selection.
- **Lamp** (#f6c795): Dates and labels on plum, and the contact button at night.
- **Barn Red** (#a63d33): The barn, the truck, error text and the text cursor in fields.
- **Post Brown** (#6d4f35): Billboard frames and posts, and the frame of the chat window.
- **Spruce** (#4d8177): Scrollbar, list bullets and large part numbers. Use Moss for small text.
- **Asphalt** (#414b57) and **Shoulder** (#ecdcb0): The road and its edges.

### Neutral

- **Cream** (#fff8e6): Text on pine, plum, night and river. Also the outer focus ring.
- **Sign** (#fffaf0): The face of billboards and chat panels.
- **Mist** (#f1f6f4): The background of reading pages, and the header there once you scroll.
- **Fog** (#dde9e5): Quiet panels, inline code, chat replies, and the space behind a loading screenshot.
- **Moss** (#3d5f57): Secondary text on light ground, and the border of the chat field.
- **Control Line** (#9dbcb3): The border of starter questions, and table heading lines.
- **Needle** (#0f2e28): The dark board behind code, trees and diagrams.

### Named Rules

**The Time of Day Rule.** Colours run west to east in order: pine, wheat, rose, plum, then night blue. Each section starts on the colour the section above ended on.

**The Ground Decides Rule.** Text is ink on sky, wheat, sign and mist. Text is cream on pine, plum, night and river. Straw and lamp are for small headings and labels on dark ground.

## Typography

**Display and Body Font:** Overpass (with ui-sans-serif, system-ui, sans-serif)
**Code Font:** Geist Mono (with ui-monospace, monospace)

Overpass is drawn from Highway Gothic, the lettering on US road signs. One family does every job, and weight and size do the sorting. Both fonts are served from `public/fonts`.

### Hierarchy

- **Display** (700, clamp(3.25rem, 5.7vw, 6rem), 1.04, -0.025em): The home page tagline, on two lines. Below 48rem it is clamp(2.6rem, 10.5vw, 3.75rem).
- **Page title** (700, 4.5rem, 1.05, -0.02em): Blog, project and 404 titles, and the projects heading on wide screens. It drops to 3rem on phones. Post titles are longer, so they are 3.75rem, and 2.25rem on phones.
- **Headline** (700, 3.75rem, 1.1, -0.015em): Work history and contact headings. It steps down through 3rem to 2.25rem.
- **Subhead** (700, 2.25rem, 1.1, -0.015em): Second headings within a section.
- **Title** (700, 1.5rem, 1.375): Jobs, posts and panel headings. Billboard titles are 1.875rem.
- **Lead** (400, 1.25rem): The sentence under a page title, up to about 60 characters wide.
- **Body** (400, 1.125rem, 1.55): Everything else. Paragraphs stay under 65 characters or so. Write-ups are capped at 42rem.
- **Code** (Geist Mono): Code blocks, inline code and file trees.

### Named Rules

**The One Sign Face Rule.** Overpass is for everything. Geist Mono is for code only.

**The Nudge Rule.** Overpass sits high in its line box. Anything with lettering inside a box gets more padding above than below. Use `sign-text` (0.3em above, 0.1em below) or uneven padding like the buttons have.

## Layout

Content sits in one column width (`page-width`): up to 84rem, with a gutter of clamp(1.25rem, 5vw, 5rem). The land behind it always runs edge to edge. The main break is at 64rem. Above it, text and road sit side by side. Below it, the road moves towards the right edge and the text leaves room for it with right padding (3.5rem in most sections).

The hero fills at least one screen. The tagline is at the top left in the sky, and the hills fill the bottom. On the prairie, billboards alternate either side of the road in two columns, offset by half a board, with a gap of two and a half road widths. On phones they stack in one column and the road weaves behind them.

Work history, skills and education share one list layout: an 11.5rem label column and a wide text column. It becomes one column below 48rem.

Reading pages use a 42rem text column and a side column. The side column sticks 6rem from the top on wide screens.

The road width is one shared value, `--road`, at clamp(2.5rem, 5.8vw, 5.25rem). Gaps beside the road, the truck and the city street are sized from it.

### Named Rules

**The One Road Rule.** There is one road. Each section's road starts at the same place across the page where the one above ends, and it enters and leaves vertically. This holds for both the `wide` and `narrow` versions in `src/lib/scene/roads.ts`. The road only ever heads down the page.

**The Land All the Way Down Rule.** The sky is only at the top of a page. Below it, every section is ground, down to the river and the footer. There is no sky at the bottom, even behind the city.

## Elevation & Depth

There are no drop shadows. Depth comes from overlap and from flat layers of colour. Lower things cover higher things. Trees, buildings and the barn have a lit side and a darker side, both flat.

On the landing page the stacking order is land, road, truck, content, then header. Dialogs open over a dark green backdrop, rgb(18 51 44 / 0.72).

### Shadow Vocabulary

- **Focus ring** (`outline: 3px solid #12332c; outline-offset: 2px; box-shadow: 0 0 0 7px #fff8e6`): The only box shadow. It makes two solid rings, one dark and one light, so focus shows on every ground.

### Named Rules

**The Flat Paint Rule.** Land is drawn in solid bands with rolling edges. A change of colour is a new layer, not a blend.

## Shapes

The land is made of long, soft curves that run the full width. Things people built have straight edges. Billboards and screenshots have square corners. Buttons, fields, messages and code boards have slightly rounded corners (5px). Panels and the chat window use 6px, and inline code uses 3px.

Billboard frames are thick: 9px on phones and 11px on wide screens. The chat window has a 10px frame in the same brown. Form controls have a 2px border. The road has a pale shoulder, and its centre line is dashed 26 on and 20 off.

## Components

### Buttons

Solid and plain, like a small sign.

- **Shape:** Slightly rounded (5px), padding 0.95rem above, 0.7rem below and 1.75rem at the sides, bold 1.125rem lettering.
- **Pine:** Ink with cream text, for light ground. It turns pine on hover.
- **Lamp:** Lamp with night text, for dark ground. It turns cream on hover.
- **States:** Colour changes over 150ms. Focus uses the two rings. Disabled buttons are at 60% opacity.
- **Use:** One button per group. Everything beside it is a text link.

### Text links

Underlined, and semibold unless the link is a heading. The underline is 2px and grows to 4px on hover over 150ms. Links take the colour of the text around them. Standalone links get extra vertical padding so they are easier to tap.

### Navigation

The header is fixed and 4.5rem tall. It has no background at the top of a page. After 24px of scrolling it takes the colour of the land beneath it. Each landing page section names its colour with `data-header` (`sky`, `pine`, `wheat`, `plum` or `night`), and the header reads it. Pages without one use mist. The change takes 200ms.

Links underline on hover. The current one has a 4px underline. Below 48rem the links move into a pine panel that opens from the menu button, with the current item in straw.

### Inputs

White, with a 2px border, 5px corners and a barn red text cursor. The search field's border is ink and the chat field's is moss. Every field has a label, visible or for screen readers.

### Billboards

A project on a roadside sign. A brown frame holds a 16:10 screenshot and a cream face with the title, a short summary and two text links. Two posts stand under it. Project pages use the same frame around the screenshot, without the posts.

The screenshots are real. They are in `public/shots` at 640 and 1280 pixels wide, and each file carries its origin in EXIF. The screenshot moves from the billboard to the project page when you open it.

### Project chat

A chat about one project. On the home page it opens in a window framed like a billboard. On project pages it sits in a cream panel. It starts with three outlined questions. Your messages are ink and sit on the right. Replies are fog and sit on the left. Errors are barn red text with a way to try again or send an email. A line under the field says that an AI answers and that questions are logged.

### Code boards

Code blocks, file trees and diagrams sit on needle with 5px corners. They scroll sideways on small screens instead of shrinking.

### Land

`Land` draws the ground or sky behind a section. It takes a list of colours and how far down each one starts, and draws them as rolling layers. It stretches to fit the content. `PageTop` uses it for the top of every other page: the hills for the blog, and a strip of prairie for projects and the 404 page.

### Road

`Road` draws a section's road from `src/lib/scene/roads.ts`. There is a `wide` and a `narrow` shape for each section. Positions are percentages, so the road bends to fit any height while its width stays the same. A short patch covers the line where two sections meet.

### Truck

A red pickup drives in the right-hand lane as you scroll. It stays at the same height on screen and turns with the road. Its headlights fade on over 500ms from dusk onwards. It drives out from behind the trees at the start and parks at the end. It is decoration, so screen readers skip it. It is hidden for `prefers-reduced-motion`, which also turns off every animation and transition.

### Scene artwork

The hills, trees, farm, city and falls are SVG files in `public/scene`. `scripts/generate-scene.mjs` draws them. Run `pnpm generate:scene` after changing it. The drawing is seeded, so it comes out the same each time.

The share image, `public/og-image.png`, uses the same hills under the tagline. Run `pnpm generate:og` to make it again, after the scene if the hills changed.

## Do's and Don'ts

### Do:

- **Do** start each section's road where the one above ends, in both the `wide` and `narrow` shapes, and keep it vertical at both ends.
- **Do** start a section's land on the last colour of the section above.
- **Do** give each new landing page section a `data-road` and a `data-header`.
- **Do** draw new scenery in `scripts/generate-scene.mjs`, from the same viewpoint, and run `pnpm generate:scene`.
- **Do** use real project screenshots, and write their origin into EXIF.
- **Do** size anything that touches the road from `--road`.
- **Do** keep text clear of the road on every screen size.
- **Do** keep the two-ring focus style on every control.

### Don't:

- **Don't** put sky at the bottom of a page.
- **Don't** add a second road or change the viewpoint partway down.
- **Don't** edit the files in `public/scene` by hand. The next run replaces them.
- **Don't** use Geist Mono for anything but code.
- **Don't** add drop shadows or glows. Use overlap and flat layers.
- **Don't** show the truck when someone has asked for reduced motion.
- **Don't** use spruce for small text on mist. Use moss (#3d5f57).
