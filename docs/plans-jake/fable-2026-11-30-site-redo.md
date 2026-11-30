# wildshard.io rebuilt from scratch

> Written by: Claude

> **State:** building, 2026-11-30: Jake picked version A and approved the whole
> build ("A is best, approved go and build it all", "Build all the pages
> etc"). Ask: A3. SR4 and SR5 (the base and home) and SR3 (media) build
> now; the four pages follow SR4; then the cut-over.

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
- The bait is that a zone starts as one sentence. Wherever a zone is
  shown, the sentence that made it is shown with it, not hidden behind
  a hover.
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
- The eight clean room zones link to their showcase page; Mirror Salt
  and Glowfen have none. The play links keep the slugs the API serves
  (`far-reach`, `sunscar-dunes`).
- No status line above the fold (Jake, 2026-11-28: "its slop"). The
  bar stays one short row on a phone.
- Every title ends " · Project Wildshard"; a template holds no words
  of its own.
- Both trailers through `media.json`; the map with its original names,
  its zoom buttons clear of the title and its wheel hint; the Discord
  invite `discord.gg/dTqw9mdBVX`.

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
| SR3 | New media: one command shoots a 16:9 still at 2560 wide and a square tile per zone from fixed cameras, and a short loop for four zones | ten stills, ten tiles and four loops, each named by zone, made by one command; a test fails on a missing zone |
| SR4 | `src/site-next/`: tokens, one stylesheet, self-hosted fonts, the header and footer as one shared partial, its own `COPY.md` and build | `pnpm site:build:next` builds; a test finds every link in Seams in the built footer |
| SR5 | Home in `site-next`, as version A, with the trailer in the players' frame | e2e at 1440 and 402: no sideways scroll; Play and Build links above 900 px; picking a zone swaps the picture and the sentence |
| SR6 | Play page | e2e as SR5; every zone links to play, showcase and source |
| SR7 | Build page | e2e as SR5; the three commands match `COPY.md`'s |
| SR8 | The MMO page, with the questions | e2e as SR5; the grid is drawn from `facts.json` |
| SR9 | Map page: the zoom tiles in the new frame | e2e: zoom and drag still work |
| SR10 | 404, favicon, five share images in the new look | `art/og/make-og.mjs` output matches the new look |
| SR15 | Audit (Jake, 2026-11-30: "review & audit historical intent from sessions related to the website in meta & the website repo"): his own words about the site from the meta sessions of 5 to 30 November, the three archived site plans and his decisions, checked against this plan | every contradiction is fixed in this plan and sent to the build lanes; the findings are under "Audit" |
| SR14 | A board of every built page at 1440 and 402 wide, opened for Jake; the cut-over does not wait on it | the board is published and open in his Chrome |
| SR11 | Cut over: `site-next` becomes `site`; the old templates, stylesheet, fonts, images and unused copy go | `pnpm check` green; no file from the old look is left |
| SR12 | Ship and verify end to end | wildshard.io serves the new pages at 1440 and 402; every footer link answers |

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
  link lands on it. Each of the ten zone pictures shows its sentence.
- Play: a short hero (about 560 px) on Driftwood Isle with the three
  ways in (Play now, Explore, the test world). Then one band a zone,
  ten in all, each on its own wide picture: the name, the sentence
  that made it in mono, what you carry, fight and find, and three
  links (play it, its showcase page, its source). Text sides alternate.
- Build: a short hero on Mossgate Hollow, the template. The three
  commands as numbered steps in a frame; the excerpt of the template's
  `shard.json` in a frame; the grid with its open plots; uploading
  (`id="upload"`); the format site, the template and the CLI on npm.
- The MMO: a short hero on Signal Dunes at dusk. What the MMO gives a
  zone, in full; the grid drawn to scale from `facts.json`, in gold
  line on the night ground; how a road joins two zones; the questions
  (`id="faq"`) as rows that open; the dated journey and the cleanroom
  saga, kept short, at the end.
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
- D3, a default Jake can overturn: media is captures from the MMO and
  frames from the clean room games, each labelled.
- D4, a default: the footer lists every site as version A shows it,
  staging and drafts included.
- D5, a default: the dated journey and the cleanroom saga leave home
  and sit, shorter, at the end of The MMO page.
- D6 (Jake, 2026-11-30): the site exists to get people to build zones
  and to play the MMO in multiplayer; see "What the site is for".
