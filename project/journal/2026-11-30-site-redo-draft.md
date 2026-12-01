# The site, from scratch: a draft and a canvas (A3)

Jake called the site "pure placeholder slop" and asked how a clean
rebuild would go, with a design to iterate on first.

- Looked at the live pages before writing anything: home is 13,880 px
  tall, and the look is navy, Rajdhani, terminal panes and corner
  brackets on every box.
- Built three home page directions on one design canvas from the real
  copy and captures, so he picks from pictures and not from a list.
- The draft plan keeps the plumbing (the build, the Worker, the facts,
  one copy file) and replaces everything a visitor sees. The new site
  grows in `src/site-next/` because every push to `src/site/` deploys.
- Nothing is built until he reviews the plan and picks a direction.

## Later the same day: direction D, bigger, in full colour

Jake picked a combo of the first two directions, then steered three
times: drop the other directions, less white and black, and "a bit
bigger and bit more Oomph" after six MMO sites.

- The canvas now holds only D. The picture fills the hero and a
  coloured panel cuts in at an angle for the builder half; the live
  grid sits on the seam and swaps the picture and its sentence.
- No white or black grounds: every theme is two coloured grounds and
  a play colour, as twelve tokens. Four themes are up for his pick.
- The build waits on his okay of the look. The layout moved twice in
  an hour, and a look is his call.

## Later again: the bright themes were wrong

Jake on the full-colour round: "its not a fucking spots energy drink".
The site is for game devs, players and nerds.

- The four themes are now deep grounds with one gold accent, and the
  game pictures carry the brightness.
- The all-capitals poster face is out; headlines are Bricolage
  Grotesque and the sentences are in a mono face.

## Evening: redone from scratch, from the real sites

Three colour rounds failed because each was picked blind. Jake: "cant
you just redo it again from scratch based on the real reference MMO
sites".

- Screenshotted the six MMO sites he sent. They agree: one full-bleed
  picture carries the colour, a centred name and two buttons sit on it,
  and no section is a flat colour field.
- The home page on the canvas is rebuilt that way, with our own zone
  pictures behind every section.
- A small script now renders the canvas source to a plain page and a
  screenshot, so every change is looked at before he sees it.

## Three versions to pick from

Jake called the redone page better and asked for three versions.

- A is the page he saw: one landscape, the name in the middle.
- B puts all ten zones side by side as the hero, on a warm brown
  ground, with players and builders as two tall pictures.
- C puts the headline on the left of a night city, in a modern face,
  and uses cards below.
- Each was rendered and looked at before it went on the canvas.

## Approved: build it all

Jake picked version A and said to build the whole site, pages included,
with no design round for the other four.

- The plan now holds a short layout for each page, made only from the
  home page's parts, so every lane builds the same look.
- The trailer goes in the frame beside "For players" on home; the
  approved page had a footer link to it and nowhere for it to land.
- A board of every built page opens for him before the cut-over, and
  the cut-over does not wait on it.
- Jake, as the build started: the site exists to bait people into
  building zones, and to get them playing in multiplayer. So builders
  come first on home, every zone shows the sentence that made it, and
  every page ends on Build and Play.
- He also reminded us of last week's site work. The facts and words
  from those 29 commits stay; only the look and the layout are new.
- Jake asked for an audit of what he has said about the site before.
  The www sessions hold nothing on it; the steer is all in meta, 295
  messages over 22 days. Three readers are going through them and the
  written decisions, and the plan takes what they find.
- The audit is in the plan. The worst find was mine: the design said
  each zone began as its sentence, and I wrote nine of those
  sentences. They are now framed as what you would type. The October
  trailer gets its smaller frame back, clean room frames no longer
  stand for a zone, and the builders' pitch ends on the link to share.

## The base for the new site (SR4)

The new site now builds from `src/site-next/`, which nothing deploys.

- The bar, the closing band and the footer are one file each in
  `parts/`, and the build pulls them into every page, so the four page
  lanes never copy them.
- It reuses the live site's tools and its facts and media files where
  they are rather than copying them, so a fact refresh reaches both.
- The fonts are self-hosted, so the built site asks no one else for
  anything. A test checks that, and that the footer has every link
  the plan's Seams list.
- Every picture path sits in one manifest, `pictures.json`, so the
  sharper shots from the media lane drop in by changing one line each.
- The audit of Jake's decisions came in mid-build: the Driftwood Isle
  and Sky Reach pictures were clean room frames, so they are the MMO
  captures for now, and the closing band is on Mirror Salt.
- On a phone the bar stays one row: the mark, the page links scrolling
  inside the bar, and both tabs.
- Jake answered the audit's four questions: builders first, staging
  and drafts in the footer, the journey redone from the record at the
  end of The MMO page, and real first prompts from the clean rooms in
  place of the sentences I wrote. Two research rows follow, SR16 and
  SR17.

## SR5: home in site-next, and one set of files a page

> Written by: Claude (lane opus-www-base), 2026-11-30.

- Home is version A with builders straight under the hero (D7), then
  players. The players' frame holds the alpha 2 trailer as a plain
  video with its poster and no autoplay; Alpha 1 · October sits below
  it in a smaller frame on a dark panel, so it reads on the bright
  beach.
- The hero's ten thumbnails swap the picture, the zone's name, its
  sentence and the Play door's zone with a few lines of plain script.
  With script off each thumbnail is a link to that zone's card, and
  the page still reads.
- The wall shows every zone's sentence with no hover. The sentences
  live in one file, `prompts.json`, which home and Play both read; the
  SR16 lane has already swapped in the real ones from the record.
- The clean room pictures are back for Sky Reach and Driftwood Isle,
  each with a small caption, "Clean room game · in development",
  linked to its showcase page. The caption follows a `cleanroom` flag
  on the picture, so a picture without it must be an MMO capture.
- So four page lanes can build at once in one checkout, every page now
  has its own files: `copy/<page>.md`, `pages/<page>.css`,
  `pictures/<page>.json` and its template, found on disk. Headings are
  one set across the copy files, and a heading in two files stops the
  build. `src/site-next/README.md` says which files a lane makes and
  which it leaves alone.
- e2e runs home at 1440 and 402: no sideways scroll, a Play and a
  Build link in the first 900 px, picking a zone swaps the picture and
  the sentence, the clean room caption shows, and script off still
  reads.
- The prompts lane found no zone ever had a typed prompt of its own.
  Each clean room was opened with one shared brief and a zone
  description Claude wrote from Jake's shorter lines. Home now says
  that: the line every brief opens with sits above the wall, each zone
  shows its description's line, and Mirror Salt and Glowfen say
  "pitch, picked at random". The words all eight descriptions open
  with ("A single hand-made MMO zone, played alone:") are cut.
- The media lane's sharper stills are in: Nine Dragon, Brasscap and
  Signal Dunes from the MMO, Sky Reach and Driftwood from their clean
  rooms, the closing band on Sky Reach in engine. Four zones would
  not load on explore, so they keep last week's pictures. Vite linked
  each page's stylesheet before the shared one, which flattened a
  home section; the build now puts the shared one first.

SR14: the review board is published as a claude.ai artifact and opened
in Jake's Chrome: https://claude.ai/artifact/NekybL4uPMP8mS7dNpRp7Y
- The cut-over: `src/site-next/` is now `src/site/`, so the next push
  ships version A to wildshard.io. The old pages, `COPY.md`, the old
  stylesheet, fonts, pictures and share cards are gone. The old tests
  that read those pages now read the new ones (game links, map labels,
  seat lines); the claim-grid picture and the three-links block went
  with the pages that drew them. The build writes `/version.json`
  again, which the deploy reads back. The word gate also refuses
  "third-party", "trusted" and "hybrid" (J364).
- Version A is live on wildshard.io (build c2c869a, deployed by the
  site-deploy workflow). Six pages pass at 1440 and 402 wide: no
  sideways scroll, every picture loaded, both trailers play, every
  footer link answers (npm refuses curl with a 403). The ship check
  first read red because it expected the line as the h1; the h1 is
  the name, as in the approved design, with the line under it.
- Exit sweep: two rows hold what was left. SR19 is Jake's three
  calls from the board (the PS5 name, the "Think Dune, Zelda…"
  sentences, Map in the phone bar). SR20 is the tidy: the unused
  timeline block in facts.json and the caption rule written twice.
  The deploy gate's test now names a copy file that exists.
