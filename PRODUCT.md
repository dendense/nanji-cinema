# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Denslab (the studio's own designers and developers) evaluating whether Dens-UI can carry an expressive, cinematic marketing surface, not only dashboards and app screens. The imagined visitor inside the study is a film-goer in Japan who has heard of 映画『汝、星のごとく』 and opens the site on a phone or laptop to decide whether the film is for them.

## Product Purpose

A local design study: a one-page, cinematic redesign of the official site for 映画『汝、星のごとく』 (dir. 藤井道人, starring 横浜流星 and 広瀬すず, now showing), built from a faithful clone of https://nanji.toho-movie.jp/. Success means the visitor feels the story first (fifteen years of love and choice between the Setouchi islands and Tokyo), then reaches the trailer and theater listings, in far less scroll than the official page, and that every control is a Dens-UI component.

## Positioning

The same film, the same real assets and copy, retold as a short cinematic sequence instead of a long brochure page. What the study proves is Dens-UI's reach: the component library adapts to a film's own palette rather than imposing its dashboard look.

## Operating Context

Runs locally in the `ai-website-cloner` Next.js app. The faithful clone of the source homepage is the baseline and stays recoverable. The film's photography, key art, logo, billing block and trailers (YouTube) are the material. Viewed on desktop and phone.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript strict.
- Dens-UI is the component library: components are copied in as source (shadcn model, from the sibling `dens-ui` repo / its registry) and re-tokened to the film's palette. Its Mars Green / Hermès orange theme is not used here.
- One page, minimal scroll. Content is trimmed to essentials: story, cast names and roles, trailers, theme song, original novel credit, billing and legal footer. Long cast/staff/song/author comments are dropped.
- Subpages (news, media, production notes, Imabari, SNS campaign) are not built; links point to the official site.
- Published on GitHub Pages (https://dendense.github.io/nanji-cinema/) by the user's decision on 2026-11-28, accepting the copyright risk; content and imagery belong to the film's production committee and Toho. The page labels itself an unofficial Denslab study. The 1:1 clone at `/clone` is never published (removed in the Pages workflow).

## Brand Commitments

- Film identity: title logo 『汝、星のごとく』, Japanese-first copy, catchphrases 「愛する人のために、人生を誤りたい。」 and 「迷うたびに、星（あなた）を求めた」, ©2026「汝、星のごとく」製作委員会 ©凪良ゆう／講談社 must appear.
- Dens-UI components are the UI vocabulary (buttons, tabs, dialogs, badges, video player and so on).

## Evidence on Hand

Real assets from the source site in `public/sites/nanji/` (key art, hero photography, mobile poster variants, story stills, cast chart and portraits, song and novel images, billing, logo). Real copy in `src/components/sites/nanji/content.tsx`. Eleven real YouTube trailer IDs. Theater listings at eigakan.org. No box-office numbers, reviews or awards beyond the source's own claims (Busan IFF official selection, 本屋大賞 for the novel) may be added.

## Product Principles

1. Story before inventory: the page opens on feeling, not on a menu of sections.
2. Less scroll, more depth on demand: the essentials are on the page; nothing is buried.
3. The film's material is the hero; UI recedes into Dens-UI components wearing the film's colours.
4. Truthful to the source: real copy, real assets, no invented claims.

## Accessibility & Inclusion

Japanese text set for legibility (line length, ruby where the source uses it), keyboard-operable controls with visible focus, `prefers-reduced-motion` respected for all cinematic motion, captions/alt text kept from the source.
