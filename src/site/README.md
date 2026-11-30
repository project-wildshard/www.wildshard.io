# site/: wildshard.io

> Written by: Claude
>
> **State:** 2026-11-30, live: the site at wildshard.io since the
> cut-over (site-redo SR11). A push to main that changes this folder
> deploys it (`.github/workflows/site-deploy.yml`, `tools/deploy.sh`).

Version A's look, which Jake picked on 2026-11-30. Home (`index.html`)
is the worked example: copy its shape.

## One set of files a page

Several lanes may build pages at once in one shared checkout, and a
pathspec commit takes a whole file, so every page has its own files and
no lane edits a list another lane edits. Pages are found on disk: any
`.html` outside `parts/`, `copy/`, `pages/`, `pictures/`, `tools/`,
`public/` and `dist/`.

A lane adding the page `play` creates these, and only these:

| File | What it holds |
|---|---|
| `play/index.html` | the template: slots and markup, no words |
| `copy/play.md` | its words, one `## Heading` each |
| `pages/play.css` | its styles |
| `pictures/play.json` | its own pictures, if any |
| `src/e2e/site/play.spec.ts` | its e2e, run at 1440 and 402 |

A page lane never edits these on its own; they are shared:

| Shared file | Why |
|---|---|
| `style.css` | tokens, fonts, bar, band, footer, shared blocks |
| `parts/*.html` | the head, bar, closing band and footer |
| `copy/shared.md` | the bar's, band's, footer's and zones' words |
| `pictures/shared.json` | the ten zones' pictures and the map |
| `prompts.json` | the zone sentences, each a real brief line |
| `tools/`, `vite.config.ts` | the build |

## The template

- The `<head>` holds `<!--part:head-->`, then
  `<link rel="stylesheet" href="/pages/play.css" />`, a title slot
  such as `{{Play · browser title}}` whose entry ends
  " · Project Wildshard", and the description.
- The body opens with `<!--part:bar-->` and ends with
  `<!--part:close-->` and `<!--part:foot-->`. Never copy the bar, the
  band or the footer. The bar marks its link to the current page.
- Game links are `%PLAY_URL%`, `%EXPLORE_URL%` and `%STAGING_URL%`.
- Build blocks from `style.css`: `.sec` with an `.art` picture and a
  `.veil` (`.left`, `.right`, `.even`), `.wrap.two` with `.txt` and
  `.pic`, `.frame`, `.cap`, `.head`, `.h2`, `.who`, `.quiet`,
  `.btn.gold` (play), `.btn.teal` (build), `.btn.line`.

## Words

Every word is a `## Heading` entry in `copy/<page>.md`; the template
holds `{{Heading}}` (text), `{{@Heading}}` (an attribute) or
`{{list:Heading}}` (one `<li>` a line). Headings are one set across all
the files: reuse an entry from `copy/shared.md` or another page by its
heading, never define it twice (the build stops, naming both files).
An entry no page uses also stops the build. Numbers are `{=name}` from
`facts.json` (`pnpm site:facts` refreshes it); `{=ZonesWord}` starts a
sentence. The retired-word gate (`tools/words.ts`) runs over every copy
file and `prompts.json`.

## Pictures

A picture is `%pic:name%` in the template and a line in
`pictures/<page>.json`: `"name": "/media/file.webp"`, its file in
`public/media/`. Zones use the shared names `still/<slug>` and
`tile/<slug>`. A clean room picture is
`{ "file": …, "cleanroom": true, "showcase": "<showcase slug>" }`, and
the template puts `%picnote:name%` beside it: the caption "Clean room
game · in development", linked to its showcase page. An uncaptioned
picture must be a capture from the MMO. A zone's sentence is
`%prompt:<slug>%`, from `prompts.json`.

## Build, test and look

```sh
pnpm site:build                            # into src/site/dist/
pnpm exec vite preview --config src/site/vite.config.ts --port 4610
node --test src/site/tools/site.test.ts
pnpm exec playwright test --config src/e2e/playwright.config.ts \
  --project site-1440 --project site-402
```

Look at every visible change in a headless Chromium at 1440 and 402
wide (`--mute-audio --use-mock-keychain --password-store=basic`), full
page, after scrolling so the lazy pictures load, beside the approved
design. Scratch goes in `tmp/<lane>/`.

## The build and the deploy

`tools/sources.ts` finds the pages and reads the copy set;
`tools/copy.ts` fills the slots and `tools/facts.ts` the numbers;
`tools/assemble.ts` adds the parts, pictures, sentences and game links;
`tools/zones.ts` draws home's picker and wall, `tools/grid.ts` the
grid, `tools/mmo.ts` the journey from `journey.json`, and
`tools/trailers.ts` both trailers from `media.json`.
`tools/site.test.ts` builds the site and checks the footer, the titles,
the words and the pictures.

`tools/deploy.sh` builds a clean export of HEAD and uploads it to the
Cloudflare Worker `wildshard-www` (`wrangler.jsonc`, `worker.ts`); the
build writes `/version.json`, which the deploy reads back from the live
site. The share cards (`public/og-<page>.jpg`) and the icons are drawn
by `node art/og/make-og.mjs`. The zone stills in `public/media/shots/`
come from `pnpm site:shots` and `pnpm site:shots:cleanroom`.
