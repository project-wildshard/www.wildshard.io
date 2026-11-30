# site-next/: the new wildshard.io

> Written by: Claude
>
> **State:** 2026-11-30, building (meta site-redo SR4 on): nothing deploys
> this folder; SR11 makes it `src/site/`.

Version A's look, which Jake picked on 2026-11-30. Build it with
`pnpm site:build:next` (into `dist/`); look at it with
`pnpm exec vite preview --config src/site-next/vite.config.ts --port 4610`.

## Adding a page

1. Write the template, such as `play/index.html`, and add its path to
   `PAGES` in `tools/pages.ts`. Copy the shape of `index.html`: the
   `<head>` holds `<!--part:head-->`, a `{{… · browser title}}` title
   that ends " · Project Wildshard" and the description; the body opens
   with `<!--part:bar-->` and ends with `<!--part:close-->` and
   `<!--part:foot-->`. Never copy the bar, the band or the footer.
2. Every word goes in `COPY.md` under a `## Heading`, and the template
   holds only `{{Heading}}` slots. Reuse the live site's fact-checked
   lines from `src/site/COPY.md` word for word. Numbers are
   `{=name}` from `src/site/facts.json`.
3. Every picture is a `%pic:name%` in the template and one line in
   `pictures.json`. Zones go by the slug the API serves
   (`still/<slug>`, `tile/<slug>`). The files sit in `public/media/`.
4. Style it from `style.css`'s parts: `.sec` with an `.art` picture and
   a `.veil`, `.wrap.two` with `.txt` and `.pic`, `.frame`, `.head`,
   `.h2`, `.who`, `.btn.gold` (play), `.btn.teal` (build), `.btn.line`.
5. Add an e2e spec in `src/e2e/site-next/`; it runs at 1440 and 402
   wide.

## What it reuses

The live site's tools in `../site/tools/` (copy, facts, games,
trailers, words, pages) and its `facts.json` and `media.json`, read in
place so there is one copy of each. `tools/assemble.ts` adds the parts,
the pictures and the game links. `tools/site-next.test.ts` builds the
site and checks the footer, the titles and the words.
