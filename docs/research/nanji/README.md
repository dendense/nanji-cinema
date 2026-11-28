# nanji.toho-movie.jp — clone brief

Source: https://nanji.toho-movie.jp/ (映画『汝、星のごとく』公式サイト), captured 2026-11-28.
Static, hand-built page: vanilla JS (`js/top.js`, `js/top_slide.js`), separate PC/SP stylesheets
switching at 768/769px. Fonts: Google Fonts Noto Sans JP 100–900 + Noto Serif JP 200–900.

## Route map

| Source | Local | Owner |
| --- | --- | --- |
| `/` (index.html) | `/` | `src/app/page.tsx` → `src/components/sites/nanji/NanjiPage.tsx` |
| `news.html`, `media.html`, `productionnotes.html`, `imabari/`, `snscp/` | not cloned — links point at the source | — |

## Files

- `src/components/sites/nanji/nanji.css` — source CSS merged verbatim (common + menu3 + top4_pc in
  `min-width:769px` + top4_sp in `max-width:768px`), URLs rewritten to `/sites/nanji/…`, plus a
  short reset that undoes Tailwind preflight (box-sizing, inline img, UA heading sizes).
- `src/components/sites/nanji/content.tsx` — nav, banners, trailers, cast/staff/song/original text.
- `src/components/sites/nanji/use-fade.ts` — ports of the source's fadeIn/fadeOut, slideToggle,
  smoothScrollTo.
- `public/sites/nanji/` — all 75 assets the page loads (HTML `src`/`srcset` + CSS `url()`), same
  folder tree as the source (`images/top3`, `images/cast`, …).

## Sections (PC 1440px: offset / height)

mainAll 0/763 · movieAll 763/862 · intro_all 1625/1448 · story_all 3074/955 · cast_all 4029/952 ·
staff_all 4981/680 · song_all 5661/595 · original_all 6255/623 · footer 6879/932 — total 7810.
SP 390px total 6262; 1920px total 8735. Clone matches all three exactly.

## Behaviour (rules, from top.js / top_slide.js)

- Loader: white overlay, 1s hold, 1s fade-out. Hero layers use CSS keyframes (scale 10s, fades 2.5–5s delays).
- Menu: hamburger toggles; buttons fade 100ms, panel 300ms. In-page ("menuOff") links also toggle it.
- In-page anchors: 700ms ease-in-out scroll, hash stripped from URL.
- `.ef-fade*`: IntersectionObserver threshold 0.1, class `fade` added/removed both directions.
- Trailer tabs: swap YouTube embed id, active tab #5b809f.
- SP hero: 7 cross-fading slides (1s), 6s autoplay, tap left 30% = previous, else next; timer resets on tap.
- Cast: 9 transparent hotspots over one chart image → fixed white overlay fades in 700ms, then
  content 700ms; `html` overflow locked while open.
- SP accordions: staff / song / original headings slide their text 700ms (PC: always open, not clickable).
- Page-top button: fades in past 500px scroll.

## Intentional differences

- Dropped `oncontextmenu="return false"` (right-click block), `@media print { body { display:none } }`,
  and Google Tag Manager.
- Fixed a source CSS typo (`#bnrPcAll2,,#bnrPcAll3`) — no visual effect (its parent is hidden on SP).
- Menu/cast/hotspot divs gained `role="button"` + labels; no visual change.
