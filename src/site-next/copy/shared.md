# Project Wildshard · the new site's shared copy

<!--
Every piece of text on the new wildshard.io (meta site-redo, src/site-next/) lives in copy/*.md: one file a page
(home.md, play.md, build.md, mmo.md, map.md) and this one, for what every page shares: the bar, the closing band,
the footer and the ten zones. The build reads them all as one set.

- Each `## Heading` is one piece of text on a page. Rewrite the text under it however you like.
  Keep the heading exactly as it is: the page finds the text by its heading. The build stops and tells you
  if a heading is missing, renamed, in two files, or used by no page.
- Inline formatting works: **bold**, `code`, and [links](https://wildshard.io).
- A number from facts.json goes in as {=name}: {=seats}, {=zonesWord}, {=ZonesWord} at the start of a sentence.
- Notes like this block (an HTML comment) are never shown; add your own anywhere.
- Lines that say the same as the live site's src/site/COPY.md are copied from it word for word: those were
  fact-checked (meta WWW-REFRESH, WEBSITE-POLISH). A fix to one goes in both until the cut-over (SR11).
- A page lane writes only its own file. This one changes only for the bar, the band, the footer or the zones.
- The sentence shown with each zone is not here: it is in prompts.json (SR16 replaces those with real prompts).
-->

<!--
Glossary: one word for each thing, the word the game uses (J535; meta WWW-REFRESH WW2).

- zone: a place on the grid you walk into and play (the game's ENTER ZONE and Zone Select). Never "shard".
- shardfile: the one file a creator builds and uploads for a zone. One shard format for everyone (J364).
- the grid: the 5 × 5 of cells the zones and open plots sit on, with roads between them.
- open plot: a cell no zone holds yet; a placeholder for the next zone. Never featured as content.
- Enter the MMO, Zone Select: the two ways in from the title screen (J387).
- creator: whoever builds a zone; an author is the same person once uploads open.
- cleanroom: a zone rebuilt as a standalone game first, to find its quality bar (the cleanroom saga).

Never say (J536): that a zone can be copied or reused; "convert your one-shot" (say: write it the way you'd write
a three.js one-shot; bringing whole one-shot games across is next, in development); anything from a clean room game
without "in development". Uploading reads "Upload your zone" (J540).

Retired words: src/site/tools/words.ts lists them, with what to say instead, and tools/site-next.test.ts finds
any of them in copy/*.md and prompts.json.
-->

# The bar (parts/bar.html, on every page)

## Bar · name

Wildshard

## Nav · label

Pages

## Nav · play

Play

## Nav · build

Build

## Nav · mmo

The MMO

## Nav · map

Map

## Bar · socials label

Wildshard elsewhere

## Social · Discord

Discord

## Social · X

X

## Social · GitHub

GitHub

## Bar · build tab

Build a zone

## Bar · play tab

Play free

# The closing band (parts/close.html, every page ends on it)

## Close · image description

Mirror Salt in the game: race arches standing in a mirror of salt water at dusk

## Close · title

Walk in, or build your own.

## Close · play

Play free now

## Close · build

Build a zone

# The footer (parts/foot.html, on every page)

## Hero · tagline

The MMO whose world is built by its players.

## Foot · play

Play

## Foot · play now

Play now

## Foot · explore

Explore on your own

## Foot · zones

All {=zonesWord} zones

## Foot · map

The map

## Foot · showcase

Showcase

## Foot · build

Build

## Foot · build a zone

Build a zone

## Foot · upload

Upload your zone

## Foot · format

The shardfile format

## Foot · template

The zone template

## Foot · cli

The CLI on npm

## Foot · mmo

The MMO

## Foot · how it works

How it works

## Foot · questions

Questions

## Foot · trailer

Trailer

## Foot · test world

The test world

## Foot · sites label

Every Wildshard site

## Foot · sites

Every site

## Foot · site play

play.wildshard.io

## Foot · site explore

explore.wildshard.io

## Foot · site staging

staging.wildshard.io

## Foot · site showcase

showcase.wildshard.io

## Foot · site format

format.wildshard.io

## Foot · site drafts

drafts.wildshard.io

## Foot · community

Community

## Foot · x

@Raynos on X

## Foot · write

Write to us

## Foot · fine

Project Wildshard, 2026

# The ten zones (home's hero and wall; the Play page). Names as the live site has them; each still description
# says what its picture in pictures/shared.json shows, so a new picture brings a new line.

## Pictures · clean room

Clean room game · in development

## Nalati Grasslands · name

Nalati Grasslands

## Nalati Grasslands · still description

Nalati Grasslands in the game: riders on a painted steppe under snow mountains

## Nine Dragon Stack · name

Nine Dragon Stack

## Nine Dragon Stack · still description

Nine Dragon Stack in the game: a red gate over a neon square

## Sky Reach · name

Sky Reach

## Sky Reach · still description

Sky Reach's clean room game, in development: grassy islands floating over a sea of pink cloud

## Driftwood Isle · name

Driftwood Isle

## Driftwood Isle · still description

Driftwood Isle's clean room game, in development: a green island with a pier and a lighthouse in a bright sea

## Pine Hollow · name

Pine Hollow

## Pine Hollow · still description

Pine Hollow in the game: the Antler King by a fire at night

## Signal Dunes · name

Signal Dunes

## Signal Dunes · still description

Signal Dunes in the game: a signal tower on a dune at dusk

## Brasscap Mesa · name

Brasscap Mesa

## Brasscap Mesa · still description

Brasscap Mesa in the game: a figure in a wide hat on the depot porch, the canyon trail beyond

## Mirror Salt · name

Mirror Salt

## Mirror Salt · still description

Mirror Salt in the game: race arches standing in a mirror of salt water at dusk

## Glowfen · name

Glowfen

## Glowfen · still description

Glowfen in the game: fireflies over still black water under a full moon

## Mossgate Hollow · name

Mossgate Hollow

## Mossgate Hollow · still description

Mossgate Hollow in the game: a mossy stone cottage and a stepping-stone path at sunset
