# Project Wildshard · The MMO page's copy (mmo/index.html)

<!--
The MMO page's words, in the order the page shows them (meta site-redo SR8). copy/shared.md says how these files
work; the bar, the closing band, the footer and the zones' names are there.

Lines the live site's src/site/COPY.md already had are copied word for word: they were fact-checked (meta
WWW-REFRESH, fact-checks.md, 2026-11-27). Its headings are kept where the line stays the same thing (the FAQ, the
journey); elsewhere a line moves under a "The MMO · " heading. Every number is {=name} from facts.json.
-->

# The page

## The MMO · browser title

The MMO · Project Wildshard

## The MMO · description

How the MMO around a zone works: one grid of zones joined by roads, up to {=seats} players in each, chat, voice, sign-in and hosting. Then the questions, and the journey so far.

# The hero: what the MMO is

## The MMO · label

The MMO

## The MMO · title

One world. One grid. Other players in every zone.

## The MMO · lede

Every zone sits on one grid, joined to the zones next door by roads, on one server. Walk in and you're not alone: up to {=seats} players share a zone, with chat and voice.

# What the MMO gives a zone, in full

## The MMO · gives label

What a zone gets

## The MMO · gives title

Everything an MMO needs, run for your zone.

<!-- The list: the live site's lines (MMO · together points, MMO · flow 3 text, MMO · own points, MMO · budgets step 3 text, home's gives), word for word; the check command is written the way a builder types it. -->

## The MMO · gives

- **Rooms** Up to {=seats} players in each zone at once.
- **Chat and voice** World chat, nearby chat and voice. Voice is peer to peer, within a zone, up to 8 at once.
- **Sign-in** Guests welcome. Sign in by email link or passkey to keep a name like Name#1234.
- **Phones** Every zone is checked against a phone's budgets before it goes live. A download of {=downloadFine} is fine and {=downloadHard} is the most.
- **The cook** `npx @wildshard/cli check .` runs the format's checks and the budgets on your machine. The API runs them again, and its cook makes every texture ready for a phone.
- **Hosting** An upload goes on the test world and the live world together. Every zone has its own address, hosted free.
- **The server** The server decides everything shared: creatures, combat, loot, quests. A hit is settled against where you saw the target.
- **Roads** Your zone joins the grid, with a road in on every side.
- **One ledger** A zone's coins and bag stay in it; catalogue items and achievements travel with you, and a reward is granted once.

# The grid, drawn to scale

## The MMO · grid label

How zones become one world

## The MMO · grid title

The grid.

<!-- The live site's line, word for word -->

## The MMO · grid intro

Every zone is a {=cellSize} m cube, built alone, then placed on the grid. Between cells runs a {=gap} m gap with a {=road} m road down its middle: centres sit {=pitch} m apart.

## The MMO · grid measures

- **{=cellSize} m** a zone, built alone
- **{=gap} m** the gap between two zones
- **{=road} m** the road down the gap's middle
- **{=pitch} m** from one zone's centre to the next

## The MMO · grid frame

**Each zone owns its frame.** Inside, it sets the sky, sun, fog, grade and post.

## The MMO · grid caption

Today's grid, to scale: {=zonesWord} zones and {=plots} open plots, live.

# How a road joins two zones

## The MMO · road label

Roads and gates

## The MMO · road title

How a road joins two zones.

<!-- The live site's line (MMO · together intro), word for word -->

## The MMO · road intro

Live since 12 Nov: one world on one server. Every zone's simulation runs there, and the server decides what's shared.

<!-- The first, second and fourth lines are the live site's (MMO · grid points, MMO · budgets step 4, MMO · together points) -->

## The MMO · road points

- **The road is free; zones have gates.** At a zone's road entrance a 10 m buffer counts down from 5, "Preparing to enter". Step out and it resets; at 0 the loading screen opens.
- **Four roads in.** An 8 m entrance mid-edge at road height: on the ground, over water, a lift or a portal. Miss one and the zone is refused.
- **One server, one grid.** Every zone is on the same grid and the same server: walk the road, and the next zone is there with its own players in it.
- **A full zone is full.** Up to {=seats} players in a zone at once. A full zone queues you, with your place in line and a wait, and holds a freed seat for the head of the line.

## The MMO · seam description

A seam, to scale: a zone's edge, a {=verge} metre verge, the {=road} metre road, a {=verge} metre verge, the next zone

## The MMO · seam zone

zone

## The MMO · seam verge

{=verge} m verge

## The MMO · seam road

{=road} m road

## The MMO · seam next

next zone

## The MMO · seam gate

gate · 5

## The MMO · seam note

The platform builds each verge from both neighbours' edges, so the seam always meets

# The questions (the live site's FAQ, word for word; the last four are its MMO page's questions)

## The MMO · faq label

Questions

## The MMO · faq title

What people ask.

## FAQ · 1 question

What can I play today?

## FAQ · 1 answer

The MMO: {=zonesWord} zones on one grid, with up to {=seats} players in each zone at once, in any desktop or phone browser. Play as a guest with no account, or sign in with an email link or a passkey to keep your name. Every zone also has its own link to share.

## FAQ · 2 question

Is it free?

## FAQ · 2 answer

Playing is free, in your browser. Building is free too: the SDK is on npm, and you bring your own Claude Code. We never charge for uploading a zone.

## FAQ · 6 question

Can I upload a zone today?

## FAQ · 6 answer

Yes. Anyone with an email can: make a zone with `npx @wildshard/cli new my-zone`, run `npx @wildshard/cli upload` in its folder, and sign in with the link we mail you. It takes the nearest open plot on the grid, on the test world and the live world together. Three zones an email; a new version replaces the old one.

## FAQ · 3 question

Which agent can build a zone?

## FAQ · 3 answer

We build every zone with Claude Code, and each zone's repo comes with its own Claude skills. The commands are plain `wildshard` commands, so any coding agent can drive them.

## FAQ · 4 question

Who owns my zone?

## FAQ · 4 answer

You do. You keep the rights to what you build; uploading lets us host it and show it in the world. Today every zone is the Wildshard team's, each in its own public repo.

## FAQ · 5 question

What can't a zone do?

## FAQ · 5 answer

Run JavaScript or shaders, reach your browser or another zone, go over its phone budgets, or block the roads into it. A shardfile holds data, models, images, sound and sandboxed WebAssembly, and the platform checks each one before it joins the grid.

## FAQ · shardfile question

What's inside a shardfile?

## FAQ · shardfile answer

One sealed package: a `shard.json` manifest, and every other file named by its SHA-256. No functions and no custom shaders: data the engine reads, and sandboxed WebAssembly.

## FAQ · phone question

How is a stranger's zone safe on my phone?

## FAQ · phone answer

Nothing loads until it fits. A zone declares what it costs, and admission checks the real bytes against it before anyone plays it. A download of {=downloadFine} is fine and {=downloadHard} is the most. Phone memory while loading: {=memoryLoading} refuses; {=memoryPlaying} while playing is the target.

## FAQ · code question

Can a zone run its own code?

## FAQ · code answer

Yes, for new behaviour: a puzzle, a boss's mind, a gadget. It's written in AssemblyScript, compiled to WebAssembly, and run metered, with nothing to reach. A runaway is stopped, not waited on: every loop pays fuel, and after three failures the module is switched off.

## FAQ · layers question

What's the engine, and what's mine?

## FAQ · layers answer

Each layer is its own repo, and imports only point down: a zone builds on the SDK, the SDK on the engine, the engine on the format. **The game is the console, a zone the cartridge:** data, baked art and small sandboxed scripts, run the same way for every zone.

# The journey (meta site-redo SR17: dates and sources in journey.json, the research in meta-www docs/plans-jake/support/site-redo-journey.md)

<!--
Each "Journey · N date" is {=date<Id>}, where <Id> is journey.json's entry with its exact date and its source; the
twelve run oldest first, and journey.json marks them as shown. The three "next" entries are in development, each
backed by an approved plan or a decision of Jake's, and the page shows them under the tag, never as done. A title is
at most 8 words and a line at most 30 (tools/journey.test.ts).
-->

## Journey · title

The journey so far.

## Journey · intro

In {=weeksWord} weeks and over 1,500 written decisions: one engine and {=zonesWord} zones, built by two humans and a fleet of agents.

## Journey · 1 date

{=dateFirstZones}

## Journey · 1 title

First zones

## Journey · 1 text

Pine Hollow in a day, then Driftwood Isle.

## Journey · 2 date

{=datePhone}

## Journey · 2 title

On a phone from day two

## Journey · 2 text

Touch controls and a portrait screen: the game plays in a phone's browser.

## Journey · 3 date

{=dateHorseCity}

## Journey · 3 title

A horse, a city

## Journey · 3 text

Nalati on horseback; Nine Dragon, 500 m tall.

## Journey · 4 date

{=dateOneEngine}

## Journey · 4 title

One engine

## Journey · 4 text

Every zone one game; two new zones in a day.

## Journey · 5 date

{=dateGrid}

## Journey · 5 title

How zones become one world

## Journey · 5 text

Walk from zone to zone, for the team only.

## Journey · 6 date

{=dateAlphaTrailer}

## Journey · 6 title

The alpha trailer

## Journey · 6 text

About a minute, every frame captured in engine, on the first wildshard.io.

## Journey · 7 date

{=dateMmoOpens}

## Journey · 7 title

The MMO opens

## Journey · 7 text

One world on one server, with chat and voice.

## Journey · 8 date

{=dateNpm}

## Journey · 8 title

The tools on npm

## Journey · 8 text

The format and the SDK, then the CLI, published for anyone to install.

## Journey · 9 date

{=dateNewZones}

## Journey · 9 title

Four new zones

## Journey · 9 text

Brasscap Mesa, Mossgate Hollow, Mirror Salt and Glowfen join the grid.

## Journey · 10 date

{=dateAlphaTwoTrailer}

## Journey · 10 title

The alpha 2 trailer

## Journey · 10 text

61 seconds shot on the grid: play and build side by side, every frame in engine.

## Journey · 11 date

{=dateUploadsOpen}

## Journey · 11 title

Uploads open to everyone

## Journey · 11 text

Sign in with your email and upload your zone; it goes live in both worlds.

## Journey · 12 date

{=dateShowcase}

## Journey · 12 title

The showcase site

## Journey · 12 text

showcase.wildshard.io opens: nine zones' clean room games, six of them playable, all in development.

## Journey · next heading

Next

## Journey · next tag

In development

## Journey · next 1 title

Every zone at its clean room bar

## Journey · next 1 text

Each zone raised to the bar its clean room game sets, then played at that bar with everyone else.

## Journey · next 2 title

One-shot games, brought across

## Journey · next 2 text

Bringing whole three.js one-shot games across into the MMO.

## Journey · next 3 title

Every zone under the download cap

## Journey · next 3 text

Every zone a download under {=downloadHard}, on a phone and on a desktop.

# The clean room games, short (J535 (4): labelled in development)

## The MMO · cleanroom label

Clean room games · in development

<!-- The live site's line (Ideas · intro), word for word -->

## The MMO · cleanroom line

The cleanroom saga: each zone is rebuilt on its own as a standalone game, to find how good it can be. Then Wildshard is raised to play it at that bar, on a phone, with everyone else.

## The MMO · cleanroom link

See them on showcase.wildshard.io
