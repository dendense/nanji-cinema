---
name: 汝、星のごとく — Denslab cinematic study
description: Six full-screen scenes in the blue and white of the film's banner, cut together by a dissolve to haze, every photograph shown whole.
colors:
  night-blue: "#0f2740"
  evening-blue: "#2b5f94"
  deep-hoodie-blue: "#1d4a75"
  hoodie-blue: "#5087b0"
  sky: "#c9dfec"
  mist: "#dce8f2"
  haze-white: "#f5f9fc"
  pale-surface: "#eaf2f8"
  paper-white: "#ffffff"
  slate-ink: "#4b6378"
  hairline: "#d3e1ec"
  input-line: "#c2d5e4"
typography:
  display:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "clamp(34px, min(5.2vw, 9svh), 66px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.24em"
  catchphrase:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "clamp(16px, 1.7vw, 23px)"
    fontWeight: 500
    lineHeight: 1.9
    letterSpacing: "0.26em"
  headline:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "clamp(22px, 2.6vw, 36px)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.14em"
  body:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "clamp(14px, 1.15vw, 17px)"
    fontWeight: 500
    lineHeight: 2.05
    letterSpacing: "0.08em"
  title:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.08em"
  nav:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "13.5px"
    fontWeight: 600
    letterSpacing: "0.14em"
  label:
    fontFamily: "Zen Kaku Gothic New, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  hairline: "2px"
spacing:
  bar: "60px"
  bar-phone: "54px"
  page-gutter: "clamp(16px, 4vw, 64px)"
  photo-gap: "clamp(8px, 1vw, 14px)"
  mat: "clamp(5px, 0.55vw, 9px)"
  scene-gap: "clamp(20px, 3.4vw, 60px)"
components:
  button-primary:
    backgroundColor: "{colors.evening-blue}"
    textColor: "{colors.paper-white}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    height: "56px"
    padding: "0 32px"
  button-primary-sm:
    backgroundColor: "{colors.evening-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    height: "32px"
    padding: "0 16px"
  button-on-night:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.night-blue}"
    rounded: "{rounded.none}"
    height: "56px"
    padding: "0 32px"
  button-on-night-hover:
    backgroundColor: "{colors.sky}"
  button-outline:
    textColor: "{colors.evening-blue}"
    rounded: "{rounded.none}"
    height: "32px"
    padding: "0 14px"
  button-outline-hover:
    backgroundColor: "{colors.sky}"
  badge-outline:
    textColor: "{colors.evening-blue}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
  badge-night:
    backgroundColor: "{colors.night-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "2px 10px"
  tooltip:
    backgroundColor: "{colors.night-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  photo-mat:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "{spacing.mat}"
---

# Design System: 汝、星のごとく — Denslab cinematic study

## Overview

**Creative North Star: "The Hazy Sky Cut"**

The site is the film retold as six full-screen scenes (序, 物語, 予告, 登場人物, 主題歌・原作, 劇場へ) that dissolve into one another like cuts in a trailer. There is no long scroll and no book metaphor: a slim top bar, one stage, a slim bottom bar, and between scenes a dissolve into white haze. The palette is the banner's sky, sampled from the key art: haze and paper whites as ground, a ladder of blues for type and action, one night-blue scene for the trailer.

The photographs carry the film. Every still, portrait and key art is shown whole at its native aspect ratio, framed by a paper-white mat and a hairline the way a print is framed, never cropped, masked or set as a cover background. Lettering is Mincho, light and widely tracked; the title runs vertically in evening blue, as Japanese reads on the banner. The Dens-UI components (Button, Tabs, Badge, Tooltip, Kbd) recede: square-cornered, blue on white, wearing the film's colours instead of the library's own.

The world rejects a cropped full-bleed key-art hero over a long stack of sections, and it rejects the book/manuscript presentation the user turned down.

**Key Characteristics:**
- Six fixed-height scenes, one stage, scene cuts driven by wheel, swipe, keys and nav.
- Blue and white only: haze white ground, evening blue actions, night blue type and the one dark scene.
- Photographs whole, matted in paper white with a 1px hairline.
- Mincho lettering, light display weight, wide tracking, vertical title and catchphrase.
- Square Dens-UI components, flat except for the raised primary action.

## Colors

A cool, airy sky: two whites, a pale sky fill, and blues from hoodie to night, with no warm accent.

### Primary
- **Evening Blue** (`evening-blue`): primary Button fill, the active scene in the nav and progress bar, the title and catchphrase lettering, outline Button and Badge text. The one colour that says "act here" or "you are here".

### Secondary
- **Hoodie Blue** (`hoodie-blue`): focus outlines (2px, offset 2px), link underlines, selection tint (30%), outline Badge border, Dens-UI `info` and `ring`.
- **Deep Hoodie Blue** (`deep-hoodie-blue`): text on sky-tinted soft fills (Dens-UI `soft-foreground`).

### Tertiary
- **Night Blue** (`night-blue`): body type on light scenes, and the full ground of the 予告 scene, where bars, tabs and type invert to white. Also the Tooltip and the PG12 Badge.

### Neutral
- **Haze White** (`haze-white`): the page and stage ground, and the colour the dissolve veil passes through.
- **Paper White** (`paper-white`): photo mats, card surfaces, text on blue.
- **Sky** (`sky`): hover fill for outline and on-night Buttons; the outer edge of the veil gradient.
- **Mist** (`mist`) and **Pale Surface** (`pale-surface`): Dens-UI secondary and surface fills (Kbd).
- **Slate Ink** (`slate-ink`): muted text: labels, captions, credits terms, inactive nav, legal.
- **Hairline** (`hairline`): photo mat borders, the 1px rule between blocks, Dens-UI borders.
- **Input Line** (`input-line`): inactive progress segments, outline Button border default.

### Named Rules
**The Banner Sky Rule.** Every colour on the page is a white or a blue from the key art. No warm accent, no gradient beyond the veil's white-to-sky haze.

**The One Night Rule.** Exactly one scene (予告) is night blue. On it the bars invert: type, active nav underline and progress turn white, inactive nav to white at 62%, labels and captions to white at 70%, Kbd loses its fill. Every other scene stays on haze white.

## Typography

**Display Font:** Shippori Mincho B1 (with serif)
**Body Font:** Shippori Mincho B1 for narration; Zen Kaku Gothic New (with sans-serif) for labels, captions, UI text
**Label Font:** Zen Kaku Gothic New

**Character:** A literary Mincho carries the film's voice; a quiet Gothic does the bookkeeping. `palt` proportional spacing is on throughout.

### Hierarchy
- **Display** (500, `clamp(34px, min(5.2vw, 9svh), 66px)`, 1.2, 0.24em, vertical-rl): the title 汝、星のごとく only, in evening blue, sized so the whole title fits the stage in one column.
- **Catchphrase** (500, `clamp(16px, 1.7vw, 23px)`, 1.9, 0.26em, vertical-rl): 「愛する人のために、人生を誤りたい。」 beside the title, evening blue.
- **Headline** (700, `clamp(22px, 2.6vw, 36px)`, 1.35, 0.14em, balanced): one per scene (瀬戸内と東京。…, 大ヒット上映中).
- **Body** (500, `clamp(14px, 1.15vw, 17px)`, 2.05, 0.08em): narration and leads, pretty-wrapped.
- **Title** (700, 14px; leads `clamp(16px, 1.5vw, 21px)`): cast role names with ruby; actor names beneath in Gothic 11.5px/13px, slate ink.
- **Nav** (600, 13.5px, 0.14em): scene names in the top bar; the wordmark is Mincho 700, 17px, 0.14em.
- **Label** (400, 12px, 0.14em): captions, credits terms, notes, links, legal (11px, 1.8).

### Named Rules
**The Light Title Rule.** The display title is set light (500) with wide tracking in evening blue, like the banner's airy lettering. Never bold, never night blue.

**The Vertical Voice Rule.** Title and catchphrase run vertically (vertical-rl); two-digit numbers inside vertical or display Japanese use text-combine-upright (15).

**The No Eyebrow Rule.** No small label sits above a heading. A scene opens on its headline or its photograph.

## Layout

A three-row grid fills the viewport (`100svh`): top bar (`bar`, 60px; 54px on phones), the stage, bottom bar. The page itself never scrolls. Each scene is absolutely stacked in the stage, padded by `page-gutter` horizontally, centred vertically, and capped at 1320–1500px wide. On phones a scene taller than the screen scrolls inside itself (thin scrollbar, contained overscroll).

Scenes are two-column grids on desktop (art and text) that collapse to one column below 860px, where the scene nav and key hints hide. The opening puts the key art at its own ratio in the left column (width derived from stage height × 1.765) with the vertical title and catchphrase to its right; on phones the title moves above the art.

Photo groups are justified rows: each photo's flex-grow equals its aspect ratio, so a row shares one height and every image stays whole; rows are sized from the stage height. Below 860px rows become a two-up grid where wide frames span both columns. Supporting cast is seven across on desktop, a centred 4 + 3 on phones.

### Named Rules
**The Whole Photograph Rule.** Images are sized by width with `height: auto` and their real width/height attributes; layout adapts to the photograph, never the reverse. No `object-fit: cover`, no fixed-ratio crop boxes, no masks. The only `contain` is the 16:9 trailer poster inside the 16:9 player.

## Elevation & Depth

Flat and tonal. Depth comes from paper-white mats and hairlines on haze white, and from the night scene against the light ones. Shadows are reserved for the trailer player and the one primary action on a scene.

### Shadow Vocabulary
- **Raised** (`0 2px 6px rgb(15 39 64 / 0.08), 0 24px 50px -22px rgb(15 39 64 / 0.4)`): the large primary Button (上映劇場を探す, the trailer play Button).
- **Player** (`0 30px 70px -30px rgb(0 0 0 / 0.8)`): the trailer frame on night blue.
- **Panel** (`0 1px 2px rgb(15 39 64 / 0.06), 0 14px 34px -18px rgb(15 39 64 / 0.28)`): Dens-UI panel elevation, available but not used on scene content.

### Named Rules
**The Mat Not Shadow Rule.** A photograph is lifted by its paper-white mat and hairline, not by a drop shadow.

## Shapes

Square. Dens-UI's base radius is re-tokened to 2px and every component on the page is forced to `rounded-none`: Buttons, Badges, Tooltip, Kbd. Mats and rules are 1px hairlines in `hairline`. Lines replace containers: the active scene and active tab are a 2px underline, progress is 2px segments (22px, the current one 44px). The only circular form in the library, the status dot, is unused.

## Components

### Buttons
- **Shape:** square (0).
- **Primary:** evening blue, white text, Mincho with 0.14–0.16em tracking. Small (32px tall, 16px sides) in the top bar as 上映劇場; large (56px, 32px sides, 15–16px) with the Raised shadow as the scene's one main action. Hover lightens to 90%.
- **On night:** paper white with night-blue text, hover to sky; used for the top-bar Button and the play Button on the night scene.
- **Outline:** transparent, evening-blue border and text, no shadow, hover sky (原作情報).
- **Ghost icon:** 32px square chevrons in the bottom bar for prev/next; white with 10% white hover on night.
- **Focus:** Dens-UI ring (hoodie blue, 2px, offset 2px).

### Chips
- **Badge outline:** transparent, hoodie-blue border, evening-blue text, 0.06em tracking (festival selection).
- **Badge night:** night-blue fill, white text, 0.1em (PG12).

### Navigation
- **Top bar:** Mincho wordmark left, scene names centre (slate ink, hover night blue, active evening blue with a 2px underline), primary Button right. On the night scene all of it turns white.
- **Bottom bar:** progress segments left, Kbd ↑↓ hints with "またはスクロールで次のシーンへ", prev/next ghost Buttons right. Hidden hints on phones.

### Tabs (trailer)
Dens-UI line Tabs on night blue: Mincho 14px, 0.12em, white at 66%, active white with a white underline over a 22% white rule; wraps and centres under the player.

### Tooltip (cast memo)
Night-blue, square, white Mincho 13px, max 18rem; appears on hover or focus of a portrait, which brightens slightly (brightness 1.06, saturate 1.06, 500ms).

### Photo Mat (signature)
A figure with a paper-white padding of `mat`, a 1px hairline border and the image at full width, height auto; caption below in 12px label type. Used for every content photograph.

### Scene Cut (signature)
The outgoing scene blurs (10px), scales to 1.015 and fades over 650ms; a white veil (radial white → haze → sky) peaks at 85% midway through 1000ms; the incoming scene clears from 14px blur over 900ms while its elements rise 22px in reading order (220ms + 95ms per step, ease `cubic-bezier(0.16, 1, 0.3, 1)`), rising from below going forward and from above going back. With reduced motion: a 160ms linear crossfade, no rise, no veil.

## Do's and Don'ts

### Do:
- **Do** show every photograph whole: real width/height, `height: auto`, paper-white mat (`mat`) and 1px `hairline` border.
- **Do** build photo groups as justified rows with flex-grow equal to each image's aspect ratio.
- **Do** set the title light (500), widely tracked (0.24em), vertical, in evening blue.
- **Do** keep components square (`rounded-none`) and in the film's blues and whites.
- **Do** colour Dens-UI components with the `text-[color:var(--…)]` form so tailwind-merge keeps the size utility and the colour both.
- **Do** scope plain-link styling to `a:not([data-slot])` so Dens-UI components keep their own colours.
- **Do** change scenes with the dissolve-to-haze cut and give it a 160ms crossfade under reduced motion.
- **Do** invert the bars to white on the one night-blue scene.

### Don't:
- **Don't** crop, mask or `object-fit: cover` a photograph, or set one as a full-bleed background.
- **Don't** turn the page into a book, manuscript or long scrolling brochure.
- **Don't** introduce a warm accent or a colour outside the banner's whites and blues.
- **Don't** put an eyebrow label above a heading.
- **Don't** bold the display title.
- **Don't** add a second night scene or round the components.
