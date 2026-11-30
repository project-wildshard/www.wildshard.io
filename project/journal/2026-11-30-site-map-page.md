# 2026-11-30 · the map page, the 404, the icon and the share cards

> Written by: Claude (lane opus-www-map, meta site-redo SR9 and SR10)

## The map page (SR9)

The live map viewer was good and already carried last week's fixes, so
the code stayed and only its chrome moved to version A: the heading in
Marcellus over a darkened Glowfen night, the map in the thin gold frame
filling most of the screen (at 1440 × 900 it is 680 px tall), the zoom
buttons in night squares down the right edge, the "Concept" label on
the map itself and the wheel hint under it. On a phone the map opens
filling its frame's height, centred, so there is something to drag at
once; Fit still shows it whole. The buttons move to the bottom right
there, under the thumb and clear of the map's title.

The legend and the most-played list did not come along: the plan cuts a
section that sends nobody to play or to build. Under the map there is
one row instead: what the drawing is, the ten zones you can play today,
and the room for yours.

The tiles are 10 MB in 444 files under `src/site/public/map/`. Rather
than a second copy in git, `src/site-next/public/map` is a symlink to
them. Vite's copy follows it (statSync), so `dist/` gets real files,
and preview and dev serve them. At the cut-over the folder moves into
the new `public/` and the link goes: one move.

The viewer now writes its scale and offset to `data-view`, which is
what the e2e reads to prove zoom in, zoom out and drag each change the
view.

Other lanes' half-written pages in the shared checkout break a build
of the whole tree, so this lane built from `git archive HEAD` plus its
own files under `tmp/`.

## Share images (SR10)

Four of the five pages belong to other lanes, so no template names its
own share image. `tools/share.ts` maps a page to `og-<name>.jpg`
(`home` for `index.html`, the folder name otherwise) and, when that
file is in `public/`, the build adds `og:image`, its size and the
`twitter:card` tags before `</head>`. A page needs nothing but its
`og:title`, `og:description` and `og:url`; the 404 has no image and so
gets no tags. The config is a shared file, so its two-line hook went
in a commit of its own.

The cards themselves come from `art/og/make-og-next.mjs`, a sibling of
the live site's `make-og.mjs`: a zone picture full-bleed, the shard and
the gold WILDSHARD in Marcellus as the hero has it, and one line. The
line is a copy heading (home's tagline, each page's title), read from
`copy/*.md`, and the picture a name from `pictures/*.json`, so the
media lane's sharper stills reach the cards on the next run. The map's
card is the concept map, carrying the same "Concept" label as the
page. A test fails when a page has no 1200 × 630 card.

## The icon and the 404 (SR10)

`public/favicon.svg` was still the old site's grid of cyan squares.
The bar's five-facet shard turns to mush at 16 px, so the favicon is
the same shard in three facets (light, gold, shadow), larger in its
night square. The Home Screen icon keeps all five facets at 180 px,
where they read. Both PNGs come from the same script.

The 404 is one full-height picture (the empty dunes under the signal
tower: "Nothing in this cell yet."), the live site's line and both
doors. It is its own closing band, so the base's test now lets the
404 show both doors in place of the band.
