# The Build page, in the new look (SR7)

Jake, today: the whole point of the site is to get people building
zones. The Build page is where every "Build a zone" button lands, so it
has to say, on its first screen, what you type, that it is open and
free, and that your friends walk in by a link.

- The grid and the template's shard.json are generated blocks, like
  the live site's. The grid is new: drawn to scale from facts.json in
  gold line, with the names laid over it as text so they wrap and stay
  readable on a phone. It lives in `tools/grid.ts` so The MMO page can
  put `<!--gen:grid-->` wherever it wants the same drawing.
- The live site's shard.json drawing sits inside its vite config and
  cannot be imported, so `tools/shardfile.ts` is a port of it.
- `vite.config.ts` got one import swap through `tools/blocks.ts`: its
  lint caps it at ten imports, and another lane was editing it at the
  same time, so the smaller the hunk the better.

## The page itself

- Ordered for the shortest path to the first command and to the
  upload: the hero holds `npx @wildshard/cli new my-zone` with a Copy
  button, then the three steps, then "Upload your zone" beside the
  grid, ending on the link to share. What a zone gets, Mirror Salt,
  the template with its shard.json, the budgets and where to go next
  follow.
- The live page's example session (illustrative, not a real log), the
  You / Your agent boxes and the tools list sent nobody to build, so
  they went; the tools' CLI, format and one-shot lines moved into
  "Where to go next".
- The commands and their titles are home's copy entries reused by
  heading, so the two pages cannot drift apart; the e2e checks them.
- Other lanes' half-done copy broke the shared build, so I built and
  shot from a `git archive` of HEAD plus my files under tmp/.
