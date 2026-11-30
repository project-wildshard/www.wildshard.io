# The MMO page in site-next

> Written by: Claude

2026-11-30, meta site-redo SR8, lane `opus-www-mmo`.

The MMO page is the third of Jake's three pillars on the site ("make the
MMO actually fucking work lol"): it shows a builder and a player that the
MMO around a zone is real. So it opens on what the MMO is (one world, one
grid, roads, other players), then everything a zone gets, then the grid
and the road between two zones, and only then the questions and the
journey, which send nobody anywhere and so sit at the bottom.

What I kept from the live page: its fact-checked lines, word for word,
moved under new headings where the section changed. What I dropped: the
status line above the fold (Jake: "its slop"), the terminal pane, the four
layers diagram, the sandbox stats and the "honest road" (the journey's
"next" entries say the same with sources). The sandbox, the budgets and
the layers survive as three questions in the FAQ, so the answers are
still one click away.

The grid is the Build lane's `<!--gen:grid-->` (tools/grid.ts): one
drawing for both pages. I added the measures beside it as text, since
the drawing has no dimension lines. On a phone the grid keeps 480 px and
scrolls inside its frame, starting from the middle, where the ten zones
are; the open plots at the edges are what you lose.

The seam between two zones is drawn by `tools/mmo.ts` from the verge and
road facts. The zones' edges in it are a fixed crop, not to scale; the
verges and the road are.

The journey's dates come from SR17's `journey.json` through
`journeyFacts` in the same tool, merged into the facts in
`vite.config.ts`, so `{=datePhone}` and the rest read like any number.
`journey-copy.md` is gone; its words are in `copy/mmo.md` and the journey
test reads them there.

The page itself landed in a second commit, after the hook: the build
had to know the journey's dates before a page could ask for them. The
grid's small label above the heading reads "How zones become one
world", the live page's question, so it doesn't repeat "The grid."
