---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/components/sites/nanji-cinema"]
---

# Surface: nanji one-page redesign (`/`)

Scope: one-page cinematic redesign of 映画『汝、星のごとく』, a local Denslab study. Visitor mode: Experience (the story leads; trailer and theaters follow). Build path: code-led (no image generation). The faithful clone lives at `/clone` and stays untouched.

Audience and job: a film-goer deciding whether this love story is for them, on phone or laptop. Success: they feel the 15 years first, then press play on a trailer or open theater listings. Content trimmed to essentials (story, cast names and roles, trailers, theme song, original novel, key staff, billing, legal). Every control is a Dens-UI component (Button, Tabs, Badge, Tooltip, Kbd) re-tokened to the film's blue and white.

Revision (user, 2026-11-28, verbatim): 「Revisi jangan dibuat seperti buku, buat animasi transisi saja, palete website dibuat biru dan putih seperti banner filmnya, buat semua foto ditampilkan tanpa crop」 — replaces the manga-manuscript book direction.

## Direction contract

THESIS: The film as six full-screen scenes that dissolve into one another like cuts in the trailer: no long scroll, no book. Each scene holds one beat of the story with its real photographs shown whole, never cropped. It refuses the category default of a cropped full-bleed key-art hero above a long stack of sections.

OWN-WORLD: The banner's sky: haze white #f5f9fc and paper white #ffffff grounds, sky #c9dfec, hoodie blue #5087b0, evening blue #2b5f94 for actions and the active scene, night blue #0f2740 for type and the one dark scene (trailer). Shippori Mincho B1 sets titles and narration (vertical where Japanese reads vertically); Zen Kaku Gothic New sets labels. Photographs keep their native aspect ratio, framed by white margins and hairline rules, never by masks. Dens-UI components square-cornered, blue on white.

STORY: 序 (key art whole, title, catchphrase) → 物語 (the 15 years: five stills in justified rows with narration) → 予告 (player with Dens-UI Tabs, intro line) → 登場人物 (nine portraits whole, names and roles, memo on hover) → 主題歌・原作 (song photo, novel cover, staff, festival badge) → 劇場へ (seascape whole, theater action, billing, legal). The visitor feels the story, believes the cast, and goes to the theaters.

FIRST VIEWPORT: Desktop: the full key art at its own 16:9-ish ratio fills the left two-thirds of a haze-white stage; the title 汝、星のごとく and 「愛する人のために、人生を誤りたい。」 run vertically to its right. A slim top bar carries the wordmark, scene names, and the evening-blue 上映劇場 Button; a bottom bar carries scene progress, ↑↓ Kbd hints, and prev/next. Phone: the same scene stacked, image full width.

FORM: Pinned by the user (seed: none (pinned)) — 「jangan dibuat seperti buku, buat animasi transisi saja, palete website dibuat biru dan putih seperti banner filmnya, buat semua foto ditampilkan tanpa crop」. Signature interaction: the dissolve-to-white scene cut (outgoing scene blurs and fades into haze while the incoming scene's elements rise in, in reading order), driven by wheel, swipe, keys, scene nav. Reduced motion: a short plain crossfade.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Trailer thumbnails come from YouTube (i.ytimg.com); the player loads only on play.
- Long comments, cast profiles and subpages are out of scope by the user's choice.
- On phones a scene taller than the screen scrolls inside itself; the scene changes at its scroll edge.
