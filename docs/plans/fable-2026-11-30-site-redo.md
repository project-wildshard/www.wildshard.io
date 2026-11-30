# wildshard.io rebuilt from scratch

> Written by: Claude

> **State:** in progress, 2026-11-30: Jake approved direction D and the rewrite
> ("D is the right approach", "But yes thats approved"). Ask: A3. Open: SR13
> waits on Jake to pick a colour theme and okay the bigger look; SR4 and SR5
> start on that okay; SR2 follows.

## Why

Jake, 2026-11-30: "how would you re-implement and cleanroom redo the entire
website from scratch", "I want new CSS / new design (maybe a claude artifact
first to iterate together ?)", "the current wbsite is pure placeholder slop
from claude opus agent." He keeps: a home page that is half for players and
half for builders, a play page, a build page, an MMO page, a map page, a
full footer with every link, socials at the top, and new media.

## Context a fresh executor needs

Surveyed 2026-11-30 at `fd2127c`.

- The site is `src/site/`: five page templates (`index.html`, `play/`,
  `build/`, `mmo/`, `map/`), one `style.css` (863 lines), `COPY.md`
  (every word, about 1,050 lines), `facts.json`, `media.json` and
  `public/media/` (33 images). Home is 13,880 px tall at 1440 wide.
- The look to replace: navy ground, Rajdhani, terminal panes, corner
  brackets, a violet accent.
- The design canvas: <https://claude.ai/artifact/VNvMhVzn2AUzA5gSGuGeFd>.
  It holds direction D only (Jake dropped A, B and C): the picture
  fills the hero, a coloured panel cuts in at an angle for the builder
  half, the name splits across the seam, and the live 5 x 5 grid sits
  on the seam as the picker (a zone swaps the picture and its sentence;
  an open plot shows the builder's side). Below it: ten zones as one
  strip that opens on hover, Play it and Build it side by side, what
  the MMO gives a zone, the map, the full footer.
- Jake on the look, 2026-11-30: "All the D variants still have so much
  white & black" and "lets go a bit bigger and bit more Oomph", after
  the sites of Guild Wars 2, Black Desert, World of Warcraft, Crimson
  Desert, Where Winds Meet and Genshin Impact. So: no white or black
  grounds, and pictures that fill their section.
- Jake on the first full-colour round, 2026-11-30: "i see the amazingly
  bright colors from far and want to kill you" and "its not a fucking
  spots energy drink". The product is "a fucking cool open ended MMO
  anyone can build with claude code for game devs and game players and
  nerds". So: deep grounds, one gold accent, no candy colours, no
  all-capitals poster face. Headlines are Bricolage Grotesque; the
  sentences and commands are in a mono face (Martian Mono).
- Colours are twelve tokens (two grounds, their text colours, a play
  colour, a line colour). The canvas source is in meta
  `tmp/fable-www-redo/canvas/project/Seam.dc.html` until SR2 closes.
- What stays: the Vite static build, the Cloudflare Worker and its
  deploy gate, `facts.json` and its refresh, one copy file filled into
  templates, the retired-words test. What goes: every template, the
  stylesheet, the fonts, every image, and most of `COPY.md`.

## Rows

| Row | Work | Done when |
|---|---|---|
| SR1 | Jake picks a direction | done: artboard D, the combo of A and B (Jake, 2026-11-30: "D is the right approach") |
| SR13 | A custom colour theme (Jake: "we want to change the color theme and make a custom theme"). D is on the canvas in four deep colour themes: Lagoon, Garnet, Amethyst, Bronze | waiting on Jake: his pick, or the colours he names, is in this plan and in the tokens |
| SR2 | Design Play, Build, The MMO and Map on the canvas in that direction, each at 1440 and 402 wide | Jake has approved each artboard |
| SR3 | New media: `tools/capture.ts` shoots one 16:9 still and one square tile per zone from fixed cameras, and a short loop for four zones | ten stills, ten tiles and four loops in `public/media/`, each named by zone, made by one command |
| SR4 | `src/site-next/`: tokens, one stylesheet, the header and footer as one shared partial | `site:build:next` builds; the footer link test passes for every link in Seams |
| SR5 | Home in `site-next` | e2e: no sideways scroll at 1440 and 402; both halves reach their first link above 900 px |
| SR6 | Play page | e2e as SR5; every zone links to play, showcase and source |
| SR7 | Build page | e2e as SR5; the three commands match `COPY.md`'s |
| SR8 | The MMO page, with the questions | e2e as SR5 |
| SR9 | Map page: the zoom tiles in the new frame | e2e: zoom and drag still work |
| SR10 | 404, favicon, five share images from the new media | `art/og/make-og.mjs` output matches the new look |
| SR11 | Cut over: `site-next` becomes `site`; the old templates, stylesheet, fonts, images and unused copy go | `pnpm check` green; no file from the old look is left |
| SR12 | Ship and verify end to end | wildshard.io serves the new pages at 1440 and 402; every footer link answers |

Milestones: design (SR1 to SR3, SR13), build (SR4 to SR10), cut over (SR11, SR12).
SR4 and SR5 start when Jake okays the bigger look: the home layout moved
twice on 2026-11-30, and a look is his call. Colours are tokens, so a later
theme change moves values only.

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

## Open decisions for Jake

1. The colour theme (SR13): Lagoon, Garnet, Amethyst, Bronze or colours
   he names. Recommended: Lagoon.
2. Media: captures from the MMO only, or the clean room games too,
   each labelled. Recommended: both, labelled.
3. Which sites the footer lists: staging and drafts in or out.
   Recommended: staging in, drafts out.
4. The twelve-step journey on today's home page: keep it on The MMO
   page or drop it. Recommended: drop it.
