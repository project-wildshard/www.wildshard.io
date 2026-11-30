# Project Wildshard · the Build page's copy (build/index.html)

<!--
The Build page's words, in the order the page shows them (meta site-redo SR7). copy/shared.md says how these files
work. Lines marked "live" are the live site's src/site/COPY.md, word for word: those were fact-checked. The three
commands and their short titles are home's (copy/home.md), reused by heading, so the two pages can never disagree.

Never say (J536): that a zone can be copied or reused; "convert your one-shot". Uploading reads "Upload your zone".
-->

# The page

<!-- live -->

## Build page · title

Build a zone · Project Wildshard

<!-- live -->

## Build page · description

Build a zone of the Wildshard MMO with Claude Code: start from a working zone, walk it in the real game, check it against a phone's budgets, and share it with a link.

# The hero: the headline, one line, and the first command ready to copy

<!-- live -->

## Build · title

Build a zone. We run the MMO.

<!-- live -->

## Build · intro

Your zone is a three.js world in a repo of your own, written with Claude Code. Wildshard runs everything around it: the server, the other players, chat, voice, sign-in, phones, hosting and a link to share.

<!-- Open and free today, and friends by a link (Jake, 2026-11-27); the free part is the live "Is it free?" answer -->

## Build · hero line

**Open to everyone today, and free.** Upload with any email and you get a link: your friends walk in and play it with you.

## Build · copy

Copy

## Build · copied

Copied

## Build · copy label

Copy the command

## Build · see steps

The three steps

# The three commands (the commands and their titles are home's)

## Build · steps label

Three commands, all open today

<!-- live -->

## Build · steps title

From a prompt to a link.

<!-- live -->

## Build · step 2 text

Open the repo in Claude Code. The `wildshard` skills teach it the loop; `GUIDE.md` has every command, every budget and every refusal with its fix.

<!-- live, with the cell's size from facts.json -->

## Build · step 3 text

Say what you want, and pick at every stage. Claude writes it as three.js: the scene that fills the {=cellSize} m cell, creatures, quests and talks. Write it the way you'd write a three.js one-shot; bringing whole one-shot games across is next.

<!-- live -->

## Build · agent note

Every new zone comes with Claude skills that know the loop, the format and the budgets; other coding agents read the same guide. In our experience **Claude Opus 5.5** builds the best zones today.

<!-- The live step texts, cut to one line each -->

## Build · new line

A repo of your own: Mossgate Hollow as one three.js scene, its quests and proof tape, the guide and the Claude skills. The install is about 700 MB.

## Build · dev line

Opens the real game with your zone in it, on desktop or your phone, and reloads as you save. The first run fetches the game once (about 300 MB).

## Build · upload line

Asks for your email the first time and mails you a link. Open it, and your zone takes the nearest open plot with a link to share.

# Uploading (id="upload"): it ends on the link to share

## Build · upload label

Anyone with an email

<!-- live -->

## Author · title

Upload your zone.

<!-- live -->

## Author · step 2 title

Upload it

<!-- live -->

## Author · step 2 text

`npx @wildshard/cli upload` from the zone's folder.

<!-- live -->

## Author · step 3 title

Sign in with your email

<!-- live -->

## Author · step 3 text

Open the link we mail you. The upload goes on by itself and prints your zone's links.

<!-- live -->

## Author · cap

**Three zones an email.** Upload a new version whenever you like: it replaces the old one. The team can take a zone down.

# The grid beside it (tools/grid.ts draws it; The MMO page may reuse these)

<!-- live -->

## Build · grid description

A 5 by 5 map of the grid: the live zones by name and the open plots

<!-- live -->

## Build · grid note

The live grid · a new zone takes the nearest open plot

## Grid · open plot

open plot

<!-- live: each zone's short label on the grid (MAP_LABEL in src/site/tools/zones.ts) -->

## Map · Driftwood

Driftwood

## Map · Pine

Pine

## Map · Nalati

Nalati

## Map · Dunes

Dunes

## Map · Sky Reach

Sky Reach

## Map · Nine Dragon

9 Dragon

## Map · Brasscap

Brasscap

## Map · Glowfen

Glowfen

## Map · Mirror Salt

Mirror Salt

## Map · Mossgate

Mossgate

# What you write and what we run

<!-- live -->

## Build · grow title

What your zone gets.

<!-- live -->

## Build · grow intro

You build the zone; we run the MMO around it.

<!-- The live Grow · points, each under its own head, with the seats from facts.json -->

## Build · runs

- **A server** Runs the fights, loot and quests for everyone in your zone.
- **Other players** Up to {=seats} in each zone at once, walking in from the road, with world chat, nearby chat and voice.
- **Sign-in** By email link or passkey, guests welcome, one name like Name#1234 everywhere.
- **Phones and desktops** From the Home Screen, and a loaded zone even offline.
- **Hosting** A cook that makes every texture ready for a phone, and roads to the zones next door.
- **A link to share** play.wildshard.io/slug/your-zone, hosted free.

# One pitch to a zone (Mirror Salt)

<!-- live -->

## Build · chain title

One pitch to a zone, the next day.

<!-- Mirror Salt has no typed prompt: its sentence is the agent's pitch a random draw picked (J395), so it says so -->

## Build · chain pitch

From the pitch that was picked:

<!-- live -->

## Build · chain points

- **The Salt Cup** for The Marshal: a licence run, then three heats to the Canyon Drop against Sorrel Vane.
- **Land-sails** and a two-seat salt buggy, built for racing on a mirror of salt water.
- **Salt skaters, brine crabs and dust hounds**, the Brine King, and the Salt Colossus at the end.
- **Ten lost race pennants** hidden across the flat.

<!-- live -->

## Build · chain play link

Play Mirror Salt ↗

<!-- live -->

## Build · chain tag

In engine · Mirror Salt

# The template and its shard.json

## Build · template label

Where every zone starts

<!-- live -->

## Build · template title

Mossgate Hollow, the template.

<!-- The live line, without "a copy of" (J536) -->

## Build · template intro

Every new zone starts from Mossgate Hollow: a complete zone you can play, with a quest, fights and a boss. It builds, checks and walks on day one.

<!-- live -->

## Build · template files

- `src/shard.config.ts` who the zone is: its name and its rules
- `src/generators/world.ts` the ground and places, as one three.js scene
- `src/generators/play.ts` braziers, gates, a lever, a chest, a lift
- `src/generators/quests.ts` the quests and the talks
- `src/behaviour/` small scripts, run in a sandbox
- `src/proof.json` the proof tape `check` plays
- `GUIDE.md` and the skills: every command, budget and fix

<!-- live -->

## Build · template note

Mossgate has one of everything on purpose: keep what you need and delete the rest.

<!-- live -->

## Together · shardfile title

Mossgate Hollow · shard.json (excerpt)

<!-- live -->

## Together · shardfile note

Read from Mossgate Hollow's live shardfile: the template every new zone starts from.

# The budgets, short (the deep version is The MMO page)

## Build · budgets label

Before it goes live

<!-- live -->

## Build · budgets title

Checked every change.

<!-- The live line; the command itself is in the box under it -->

## Build · budgets intro

A zone runs on a phone, next to its neighbours. The check below measures it every time and says what to fix.

<!-- live -->

## Build · budgets

- **{=downloadHard}** the most a zone may download; {=downloadFine} is fine.
- **{=memoryLoading}** of phone memory while a zone loads, engine included; {=memoryPlaying} while you play is the target.
- **Every road in** from all four edges, walked with no screen.
- **Scripts** in a sandbox, with a fuel limit on every call.

<!-- live -->

## Build · validate command

npx @wildshard/cli check .

<!-- live -->

## Build · validate text

Over a hard limit, nothing is written. `npx @wildshard/cli check . --json` gives your agent the same verdict, each refusal with its rule, its fix and the guide's section.

<!-- live -->

## Build · mmo deep link

The shardfile, the sandbox and the grid, in depth →

# Where to go next

## Build · next title

Where to go next.

<!-- live -->

## Build · tool 4 name

The format reference

<!-- live -->

## Build · tool 4 line

Every part of a shardfile, documented, at format.wildshard.io.

## Build · template link line

Mossgate Hollow's source on GitHub: read how a whole zone is put together.

<!-- live -->

## Build · tool 1 name

The wildshard CLI

<!-- live -->

## Build · tool 1 line

`new`, `dev`, `watch`, `check`, `upload`: a zone from the template, the real game as you save, one verdict, a link.

## Build · discord name

The Discord

## Build · discord line

Builders and the team in one place: ask anything, and show what you made.

<!-- What comes next is in development: bringing whole one-shot games across (J536) -->

## Build · coming tag

Next · in development

<!-- live -->

## Build · tool 5 name

Bring a one-shot across

<!-- live -->

## Build · tool 5 line

A game Claude one-shot in three.js, brought into a zone with its mechanics working: the cleanroom saga's next phase.
