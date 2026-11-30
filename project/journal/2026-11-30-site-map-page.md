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
