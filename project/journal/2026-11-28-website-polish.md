# Website polish: the bugs from Jake's pass over the live site

> Written by: Claude (opus-www-polish)

Meta WEBSITE-POLISH (2026-11-28). Jake on the live site after
WWW-REFRESH: "Ok there's lots of bugs lol".

- One top bar on every page, home and the 404 included, and Map in
  it and in every footer.
- /build/'s file list: only the first `code` of a line is the file
  name, so "the proof tape `check` plays" reads as one sentence; one
  file a row, the note beside it. A lone last card spans its row.
- Every inline `code` is JetBrains Mono and never breaks inside.
- The /play/ phone drawing's corners were `13cqw` on the container
  itself, which reads the viewport (a box is never its own
  container): a pill at 1440. Percent radii now.
- /mmo/'s zone names are 56 units in 500 m cells, not 74.
- Home zone cards share subgrid rows on a desk, so paired images and
  titles start level.
- Facts: a test-world upload takes the nearest free cell
  (api-server grid-spiral.ts), which is the ring around today's
  5 x 5, said once that way on /build/ and /mmo/. "Rebuilt in
  October" now says the first six on 23 Oct, the four since built so.
- Where it's going shows all ten zones, five across.
- The 404's prompt and every title live in COPY.md;
  tools/pages.test.ts fails a template with words of its own and a
  title without " · Project Wildshard".
- Alpha 1: preload metadata, so a click starts it in Chromium (with
  preload none the click did nothing), with a line beside it.
- /map/: zoom buttons stack down the right edge, clear of the title;
  a mouse sees "scroll the wheel to zoom".
- Not changed: the far-reach and sunscar-dunes play links are the
  slugs the API's catalogue serves. The Signal Dunes cut chat box
  did not reproduce: the still and every frame of both loops are
  clean.
