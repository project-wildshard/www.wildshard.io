# wildshard.io rebuilt from scratch

> Written by: Claude

> **State:** in progress: version A is live on wildshard.io since 2026-11-30,
> build c2c869a, and three rows are open. SR19 is waiting on Jake: three calls
> from the board. SR3: four zones wait on explore loading them before they can
> be reshot. SR20 is a small tidy nobody has started.

## Why

Jake, 2026-11-30: "how would you re-implement and cleanroom redo the entire
website from scratch", "I want new CSS / new design (maybe a claude artifact
first to iterate together ?)", "the current wbsite is pure placeholder slop
from claude opus agent." He keeps: a home page that is half for players and
half for builders, a play page, a build page, an MMO page, a map page, a
full footer with every link, socials at the top, and new media.

## What the site is for

Jake, 2026-11-30, when he approved the build: "the whole point of this
marketing website is to bait and encourage people to build cool zones
on wildshard. That's what i care most about", "getting people to build
zones, and play the MMO in multiplayer", "we want to keep it doubled
down on play + build". So:

- Building comes first. Every page carries Build a zone and Play free,
  in the bar and in a closing band, and the build path is never more
  than one click away.
- The hero keeps two equal doors, Play and Build, under "The MMO whose
  world is built by its players." (J535 (1), J536 (1): the words lean
  to builders, the hero is not Build-led).
- The bait is the prompt. Wherever a zone is shown, the real opening
  prompt its clean room game was built from is shown with it, word
  for word, not hidden behind a hover (Jake, 2026-11-30: real first
  prompts only, "use the cleanrooms they are cool"; SR16). Every clean
  room opened with the same pasted brief, which says to read the
  zone's description first, so each zone shows that description's
  first sentence (`prompts.json`). Mirror Salt and Glowfen have no
  typed prompt: they show the agent's pitch a random draw picked
  (J395), and the page calls it a pitch.
- The builders' pitch ends on the link (Jake, 2026-11-27: "anyone can
  build zones, anyone can play them with their friends, anyone can
  share the zones, we will host the zones"): upload, get a link to
  share, friends walk in with you, hosted free.
- The zones must look worth building beside (Jake, 2026-11-27: "no
  one would give a shit to build if the example zones is dog shit.
  Like, both pillars are important"): the strongest stills lead.
- Playing means multiplayer: other players, chat, voice, 32 to a zone.
  Say it wherever Play is offered.
- A section that sends nobody to build or to play is cut or moved down.

## Recent work this build keeps

Jake, 2026-11-30: "Remember that there were recent commits and plans".
The 29 site commits of 27 to 29 November (meta WWW-REFRESH,
WEBSITE-POLISH, OPEN-UPLOADS, showcase SC9, all archived as done) fixed
the facts and the words. The look and the layout are new; these stay:

- `COPY.md` stays the home of every word, and its fact-checked lines
  are reused, not rewritten: the ten zones' lines, the controls, the
  budgets, the questions, the dated journey, the cleanroom saga.
  Entries are regrouped for the new pages; a line is dropped only with
  its section.
- Every number comes from `facts.json` through `{=name}`: 32 players
  in each zone, the grid, the dates.
- Uploads are open, with no waitlist: `npx @wildshard/cli new my-zone`,
  `npx @wildshard/cli dev`, `npx @wildshard/cli upload`, then the
  mailed sign-in link; an upload goes to both worlds, three zones an
  email. Every command a builder types starts `npx @wildshard/cli`.
- The retired-word gate and the glossary at the top of `COPY.md`.
- What the copy never says (J536): that a zone can be copied or
  reused; "convert your one-shot" (it says "write it the way you'd
  write a three.js one-shot", and that bringing whole one-shot games
  across is next, in development). The upload button reads "Upload
  your zone" (J540 (5)).
- The clean room games are shown, pictures and prompts (Jake,
  2026-11-30: "use the cleanrooms they are cool"). A clean room
  picture says it is the zone's clean room, in development, and links
  its showcase page (J535 (4)); an unlabelled picture is a capture
  from the MMO, in engine. No concept art.
- The eight clean room zones link to their showcase page; Mirror Salt
  and Glowfen have none. The play links keep the slugs the API serves
  (`far-reach`, `sunscar-dunes`).
- No status line above the fold (Jake, 2026-11-28: "its slop"). The
  bar stays one short row on a phone.
- Every title ends " · Project Wildshard"; a template holds no words
  of its own.
- Both trailers through `media.json`; the map with its original names,
  its zoom buttons clear of the title and its wheel hint; the Discord
  invite `discord.gg/NUxGxDeEza`.

## Context a fresh executor needs

Surveyed 2026-11-30 at `fd2127c`.

- The site is `src/site/`: five page templates (`index.html`, `play/`,
  `build/`, `mmo/`, `map/`), one `style.css` (863 lines), `COPY.md`
  (every word, about 1,050 lines), `facts.json`, `media.json` and
  `public/media/` (33 images). Home is 13,880 px tall at 1440 wide.
- The look to replace: navy ground, Rajdhani, terminal panes, corner
  brackets, a violet accent.
- The design canvas: <https://claude.ai/artifact/VNvMhVzn2AUzA5gSGuGeFd>.
  It holds one home page, redone from scratch on 2026-11-30 from
  screenshots of the six MMO sites Jake sent (Guild Wars 2, Black
  Desert, World of Warcraft, Crimson Desert, Where Winds Meet, Genshin
  Impact). What those sites share, and what the page copies: one
  full-bleed picture carries the colour; a centred name, one line and
  two buttons sit on it; the chrome is a deep night blue with cream
  text, one gold button and one teal button; every section sits on a
  game picture, with no flat colour fields.
- Jake picked version A of three: "A is best, approved go and build it
  all". It is the only artboard left on the canvas.
- Version A, top to bottom: a bar with the pages, the socials and a gold
  Play tab; the hero, with ten zone thumbnails that swap the picture
  and show the sentence that made that zone; for players; for builders
  (the three CLI steps); ten zones edge to edge; what the MMO gives a
  zone; the map; a closing picture with both buttons; the full footer.
- Rejected on the way, in Jake's words: direction D (a split hero) on
  white and black ("so much white & black"), on bright grounds ("its
  not a fucking spots energy drink") and on deep two-colour grounds
  ("the fuck is with these colors"). The product is "a fucking cool
  open ended MMO anyone can build with claude code for game devs and
  game players and nerds".
- Type: Marcellus for headlines, Alegreya Sans for text, IBM Plex Mono
  for sentences and commands. Colours are seven tokens: night, cream,
  tan, mute, gold, teal, rule.
- The canvas source is meta `tmp/fable-www-redo/canvas/project/Home.dc.html`
  until SR5 closes: the stylesheet is in its `<helmet>`, the page is
  the markup under it, and `{{ }}` and `<sc-for>` are the canvas's own
  templating. Renders of it are in `tmp/fable-www-redo/preview/`. `preview.py` and `shot.sh` beside it render it to a
  plain page and a screenshot, so a change is looked at before Jake
  sees it.
- What stays: the Vite static build, the Cloudflare Worker and its
  deploy gate, `facts.json` and its refresh, `COPY.md` filled into
  templates, every test. What goes: every template, the stylesheet,
  the fonts and the old pictures.

## Rows

| Row | Work | Done when |
|---|---|---|
| SR1 | Jake picks a direction | done: superseded by SR13 |
| SR13 | The look | done: Jake picked version A (2026-11-30: "A is best, approved go and build it all") |
| SR2 | Design the four other pages on the canvas | dropped (Jake, 2026-11-30: "Build all the pages etc"): they are built straight in A's look, to "Page layouts" below |
| SR3 | New media: one command shoots a 16:9 still at 2560 wide and a square tile per zone from fixed cameras, and a short loop for four zones | ten stills, ten tiles and four loops, each named by zone, made by one command; a test fails on a missing zone. Now: 6 of 10 zones in engine (b3d9a78 tool, 78051f0 pictures, `pnpm site:shots`), plus nine clean room stills (`pnpm site:shots:cleanroom`, D3). Mirror Salt, Glowfen, Mossgate and Pine Hollow are blocked on explore's load stall (meta QA 11-30 row 5): reshoot each with `--only <slug>` and drop its `blocked` mark. No loops yet |
| SR4 | `src/site-next/`: the base | done 07b1526 |
| SR5 | Home in `site-next` | done 7adc7aa |
| SR6 | Play page | done 248e1c5 |
| SR7 | Build page | done d772606 |
| SR8 | The MMO page, with the questions | done 67bfcc0 |
| SR9 | Map page: the zoom tiles in the new frame | done ba974e0 |
| SR10 | 404, favicon, five share images in the new look | done 583c638 |
| SR15 | Audit (Jake, 2026-11-30: "review & audit historical intent from sessions related to the website in meta & the website repo"): his own words about the site from the meta sessions of 5 to 30 November, the three archived site plans and his decisions, checked against this plan | done: the findings are under "Audit", the plan carries the fixes and the two build lanes have them |
| SR16 | The real first prompts | done d8c373b: `src/site-next/prompts.json`, its record in `support/site-redo-prompts.md` |
| SR18 | Frame the real sentences | done 150b74f (home; Play frames its own in SR6) |
| SR17 | The journey redone | done 0e6ace3 |
| SR14 | A board of every built page at 1440 and 402 wide, opened for Jake; the cut-over does not wait on it | done: board https://claude.ai/artifact/NekybL4uPMP8mS7dNpRp7Y |
| SR11 | Cut over: `site-next` becomes `site` | done ca49964 |
| SR12 | Ship and verify end to end | done c2c869a: wildshard.io at 1440 and 402, footer links answered |
| SR19 | Three calls from the board (https://claude.ai/artifact/NekybL4uPMP8mS7dNpRp7Y, "Yours to call"), waiting on Jake: (1) the opening line above the zone wall names PS5 on a public page: keep or drop the name; (2) the zone briefs' "Think Dune, Zelda…" sentences are left off the site: keep them off or show them; (3) the phone bar shows Play, Build and The MMO, with Map a swipe away: leave it or make room | each call has Jake's word in this row, and whatever he changes is in `src/site/` with its e2e check green at 1440 and 402. Nothing is built on a default here (a look call is his) |
| SR20 | Tidy what the cut-over left: `facts.json` still holds a `timeline` block and `tools/facts.ts` a `timelineText()` that no page reads (the journey's dates come from `journey.json` through `tools/mmo.ts`); the clean room caption's `.note` rule is written twice, in `pages/home.css` and `pages/play.css` | the `timeline` block, `timelineText()` and their tests are gone, with `{=weeksWord}` and every `{=date…}` still filled from `journey.json`; the shared part of `.note` is once in `style.css`; `pnpm test` and the site e2e pass and the built pages are byte-identical apart from the stylesheet |
| SR21 | Swap the dead Discord invite (Jake, 2026-12-01: "The discord link on the website is dead, swap it for the working one", "https://discord.gg/NUxGxDeEza") | every page links `discord.gg/NUxGxDeEza`, the old `NUxGxDeEza` is gone from `src/site/`, and `pnpm test` passes |

Lanes: one for SR4 and SR5; one for SR3; then one a page for SR6 to SR9
(SR10 goes to whichever page lane ends first); SR14, SR11 and SR12 last.

## Page layouts

Every page uses the home page's parts and nothing new: the bar, a
full-width zone picture behind each section, darkened only behind the
text, a thin gold line between sections, Marcellus headings in tan,
gold and teal buttons, pictures in the thin gold frame, the footer.
No flat colour fields, no cards with corner brackets, no terminal
window. Each page works at 402 wide: the bar's links wrap under the
name, columns stack, wide rows scroll sideways inside themselves.

- Home: version A, with the builders' section moved up to sit right
  under the hero and the players' section after it. The bar ends in
  two tabs, Build a zone (teal) and Play free (gold). The framed
  picture beside "For players" is the trailer (`id="trailer"`: a plain
  `<video>` with its poster, no autoplay), so the footer's Trailer
  link lands on it; the October trailer sits in a smaller frame
  below it, labelled "Alpha 1 · October" (J520 (7), J535 (3)). Each of
  the ten zone pictures shows its sentence.
- Play: a short hero (about 560 px) on Driftwood Isle with the three
  ways in: Play now, the multiplayer world, as the one big button;
  Explore (alone, a builder's tool) and the test world as two small
  links. Then one band a zone,
  ten in all, each on its own wide picture: the name, the sentence
  that made it in mono, what you carry, fight and find, and three
  links (play it, its showcase page where it has one, its source).
  Text sides alternate. After the zones, one band for how you play:
  the phone and desktop controls and the Home Screen how-to, reusing
  their `COPY.md` lines.
- Build: a short hero on Mossgate Hollow, the template. The three
  commands as numbered steps in a frame; the excerpt of the template's
  `shard.json` in a frame; the grid with its open plots; uploading
  (`id="upload"`, headed "Upload your zone", ending on the link to
  share); the budgets a zone is checked against; the format site, the
  template and the CLI on npm.
- The MMO: a short hero on Signal Dunes at dusk. What the MMO gives a
  zone, in full; the grid drawn to scale from `facts.json`, in gold
  line on the night ground; how a road joins two zones; the questions
  (`id="faq"`) as rows that open; the dated journey and the cleanroom
  saga, kept short, at the end, the saga labelled "in development".
- Map: no hero. The zoom-and-drag map in a gold frame filling most of
  the screen, a heading and the concept-art note above it.
- 404: one picture, one line, both buttons.
- Every page ends in the same closing band: one picture, "Walk in,
  or build your own.", Build a zone and Play free.

## Seams

- `site-deploy` ships every push that touches `src/site/`, so the new
  site grows in `src/site-next/`, which nothing deploys, until SR11.
- The footer carries: Play now, Explore, the ten zones, the map, the
  showcase, Build, Upload, format.wildshard.io, the zone template, the
  CLI on npm, The MMO, the questions, the trailer, staging, drafts,
  Discord, X (@Raynos), GitHub and a way to write to us.
- A copy fix on the live site during the build lands in `src/site/`
  and is carried into `site-next` by whoever makes it.

## Verification

`src/e2e/` gains one spec per page at 1440 and 402 wide: no sideways
scroll, the header and footer links resolve, the play and build links
are present. SR12 repeats it against wildshard.io.

## Sync

- `docs/design.md`: rewritten in SR11 for the new layout.
- `src/site/README.md`: rewritten in SR11.
- `docs/prd.md`: none: the requirements do not change.
- `AGENTS.md`: none: no rule changes.

## Decisions

- D1 (Jake, 2026-11-30): the look is version A. "A is best, approved go
  and build it all."
- D2 (Jake, 2026-11-30): no design round for the other pages. "Build
  all the pages etc."
- D3 (Jake, 2026-11-30: "use the cleanrooms they are cool"): the site
  shows the clean room games, each picture labelled as the zone's
  clean room, in development; unlabelled pictures are MMO captures.
  It replaces the audit's "MMO captures only".
- D4 (Jake, 2026-11-30): the footer lists every site, staging and
  drafts included.
- D5 (Jake, 2026-11-30): the journey and the cleanroom saga leave home
  for the end of The MMO page, and the journey is redone from the
  record (SR17).
- D6 (Jake, 2026-11-30): the site exists to get people to build zones
  and to play the MMO in multiplayer; see "What the site is for".
- D7 (Jake, 2026-11-30): on home the builders' section sits above the
  players'. The hero's two doors stay equal.
- D8 (Jake, 2026-11-30): zone sentences are real first prompts only
  (SR16). It replaces the audit's "examples of what to type".
- D9, a default (SR4): the bar stays at the top as you scroll. On a
  phone it is one row: the mark, the page links scrolling sideways
  inside the bar, and both tabs; the socials are in the footer there.
- D10, a default (SR4): "a way to write to us" is the mailto address
  the live site uses; the design's `/contact/` page does not exist.
- D11, a default (SR4): the footer's ten zones are one link, "All ten
  zones", to `/play/`, as version A's footer has it.
- D12, a default (SR4): `site-next` reads `facts.json` and
  `media.json` from `src/site/` in place, so one refresh reaches both
  until SR11.
- D13, a default (SR4): the closing band sits on Mirror Salt, an MMO
  capture, and Driftwood Isle and Sky Reach use the MMO captures from
  `src/site/public/media/` until SR3's stills land.
  D3 later brought back the two clean room pictures, captioned; the
  band stays on Mirror Salt.
- D14, a default (SR5): each page has its own files, so four page lanes
  share one checkout: `copy/<page>.md`, `pages/<page>.css`,
  `pictures/<page>.json` and its template, found on disk; the shared
  ones are listed in `src/site-next/README.md`. Copy headings are one
  set across the files, and a heading in two files stops the build.
- D15, a default (SR5): a clean room picture carries `cleanroom: true`
  and its showcase slug in the pictures file, and the build adds the
  caption "Clean room game · in development", linked to that page.
- D16, a default (SR5): on home the Mossgate card links to `/build/`,
  since it is the template, and the other nine to their zone in play.
- D17, a default (SR5): the builders' second button is "Upload your
  zone", to `/build/#upload`; the shardfile format link is in the
  footer.
- D18, a default (SR5): Alpha 1 · October sits under the alpha 2
  trailer in a smaller frame, on a dark panel so it reads on the beach.
- D19, a default (SR7): Build runs hero (the first command, with
  Copy), the three steps, Upload your zone beside the grid, what a zone
  gets, Mirror Salt, the template and its shard.json, the budgets, where
  next. The live example session, the You and Your agent boxes and the
  tools list are cut; the CLI, format and one-shot lines go to where next.
- D20, a default (SR7): the grid to scale is `<!--gen:grid-->` from
  `tools/grid.ts` (through `tools/blocks.ts`), its names as HTML over
  the SVG so they wrap on a phone; the shard.json excerpt is a port in
  `tools/shardfile.ts`, as the live one sits inside its vite config.
- D19, a default (SR6): Play's hero sits on the Driftwood pier, an MMO
  capture, so the Driftwood band's clean room still is not shown twice;
  a row of the ten zone names under it links to their bands.
- D20, a default (SR6): a zone band shows its look, name, sentence and
  the live carry, fight and find lines, not its one-line text (Mossgate
  keeps its line, which says it is the template, and adds Build a
  zone); the showcase button reads "Its clean room game".
- D21, a default (SR6): the controls band sits on Glowfen's still, dark
  enough for small print, though Glowfen has its own band above.
- D22, a default (SR8): The MMO page draws the grid with the Build
  page's block (short zone names, no dimension lines) and gives the
  four measures as text beside it; on a phone the grid keeps 480 px
  and scrolls inside its frame, starting from the middle.
- D23, a default (SR8): the live MMO page's budgets, sandbox and layers
  sections become three questions in the FAQ; its status line,
  terminal, layer stack and "honest road" are dropped (the journey's
  next entries carry the road ahead).
- D24, a default (SR8): the journey's dates reach the copy as facts
  from `journey.json` (`tools/mmo.ts`, through `tools/blocks.ts`), and
  `journey-copy.md` is gone; its words are in `copy/mmo.md`.
- D25, a default (SR9): the map's tiles stay in `src/site/public/map/`;
  `src/site-next/public/map` is a symlink to them, which Vite's copy
  follows into `dist/`. The cut-over moves the folder there in place
  of the link.
- D26, a default (SR9): the map page drops the live legend and the
  most-played list (they send nobody to play or build); the intro
  sits under the map beside Play and Build. On a phone the map opens
  filling its frame's height, and the zoom buttons sit bottom right.
- D27, a default (SR10): a page's share card is `og-<page>.jpg`
  (`og-home.jpg` for home) in `public/`; the build adds its tags when
  the file exists (`tools/share.ts`). `art/og/make-og-next.mjs` draws
  the five from each page's headline copy entry and a named picture;
  the map's card is the concept map, labelled as one.
- D28, a default (SR10): the favicon is the shard in three facets so it
  reads at 16 px; the 180 px Home Screen icon keeps all five.
- D29, a default (SR10): the 404 sits on Signal Dunes and is its own
  closing band, so it carries no second one.

## Audit

SR15, 2026-11-30. Read: every message Jake typed about the site in the
meta sessions of 5 to 30 November (295 messages; the www sessions hold
only reviews and the tweet batches), the three archived site plans,
his numbered decisions and this repo's asks. What it changed here:

- The zone sentences were written for the design and the hero said
  each zone "began as" its sentence. Only Mirror Salt has a recorded
  pitch. Fixed: D8.
- The October trailer had no place. Fixed: home, below the alpha 2
  trailer.
- The Play row asked for a showcase link on all ten zones; two have
  none. Fixed in SR6.
- The plan was silent on J536 (3) (never "copied or reused"), on
  "convert your one-shot", on "Upload your zone" and on the "in
  development" label. Fixed under "Recent work this build keeps".
- Clean room frames stood for Driftwood Isle and Sky Reach in the
  approved design. Fixed: D3; SR3's in-engine stills replace them.
- The share link, friends and free hosting were missing from the
  builders' pitch. Fixed under "What the site is for".
- The controls, the Home Screen how-to and the budgets had no place.
  Fixed: Play and Build.
- Asked of Jake the same hour: D3, D4, D5, D7 and D8 are his picks.

Kept as it was: the five pages, the full footer and the socials in the
bar, the retired words, open uploads and the npx commands, 32 players
in each zone from `facts.json`, the Discord invite, the showcase
links, no status line above the fold, one plan for the site, main
only. Not done here: `words.ts` does not list "third-party", "trusted"
or "hybrid" (J364); SR11 adds them when the old copy goes.
