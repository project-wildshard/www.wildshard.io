# The real first prompts, zone by zone (site-redo SR16)

> Written by: Claude

> **State:** done, 2026-11-30: all ten zones traced. The shown text
> lives in `src/site-next/prompts.json`; this page is the record
> behind it. Support for [the site redo](../fable-2026-11-30-site-redo.md).

Jake, 2026-11-30: real first prompts only, and "use the cleanrooms
they are cool". So beside each zone the site shows the words its
build was opened with, word for word, and says where they came from.

## What the record holds

| Zone              | Opened by               | Words by      | Date (Cancún) |
|-------------------|-------------------------|---------------|---------------|
| Nalati Grasslands | clean room paste        | Claude + Jake | 2026-11-26    |
| Nine Dragon Stack | clean room paste        | Claude + Jake | 2026-11-29    |
| Sky Reach         | clean room paste        | Claude + Jake | 2026-11-26    |
| Driftwood Isle    | clean room paste        | Claude + Jake | 2026-11-27    |
| Pine Hollow       | clean room paste        | Claude + Jake | 2026-11-29    |
| Signal Dunes      | clean room paste        | Claude + Jake | 2026-11-26    |
| Brasscap Mesa     | clean room paste        | Claude + Jake | 2026-11-30    |
| Mossgate Hollow   | clean room paste        | Claude + Jake | 2026-11-30    |
| Mirror Salt       | pitch, picked at random | Claude        | 2026-11-16    |
| Glowfen           | pitch, picked at random | Claude        | 2026-11-16    |

"Claude + Jake" means an Opus session wrote the words from Jake's
own shorter lines, and Jake pasted them in to start the build.

## How every clean room was opened

Each of the eight clean room builds (a Fable 5.2 session on the Mac
mini, one repo each, `Raynos/<slug>-clean-room`) opened with one
message from Jake: a paste of the shared brief under a `# <zone
name>` title, and nothing typed around it. The brief is the same in
all eight; it is shard-showcase
`docs/plans/CLEANROOM-SAGA/support/zones/BRIEF.md`, and each repo's
`README.md` at its first commit. It opens:

> Make an absolutely amazing single-player game that feels like an
> MMO zone and plays like a AAA PS5 MMORPG. `ZONE-DESCRIPTION.md`
> describes the zone; read all of it before you start.

That first sentence is Opus's cleaned copy of Jake's own line, typed
2026-11-25 07:40 UTC in shard-showcase session `5a86a660` on the
mini while the Showcase clean room's prompt was drafted:

> Make an absolutely amazing singleplayer game that feels like an MMO
> zone, that plays like a AAA PS5 MMORPG.

Because the paste is the same for every zone, what makes each zone
itself is its `ZONE-DESCRIPTION.md`, which the paste tells the
session to read in full before it starts. It was in the repo at the
first commit, made minutes before the paste. Each description's first
paragraph says what the game is; the site shows its first sentence,
as an excerpt. The full description stays in the repo.

Proposed framing for the page: the shared opening once ("every clean
room began with the same paste"), then each zone's sentence from its
description. `prompts.json` keeps the opening under `$opening`.

Cut for privacy: in Nine Dragon Stack's paste, a machine user name
was typed after the brief. It is not part of any shown text.

## Zone by zone

Times are UTC. "Paste" is the build's first message; "Jake" is his
own line the description's words were written from, typed in
shard-showcase session `122c703a` on the mini, quoted with his
typos.

### Nalati Grasslands (`nalati-grasslands`)

- Paste: session `0a287365`, 2026-11-27 04:06:50.
- Description: `Raynos/nalati-clean-room` `ZONE-DESCRIPTION.md` at
  `61e166b` (2026-11-27 04:06:17).
- Shown (excerpt): "A single hand-made MMO zone, played alone: a high
  Tian Shan valley, a Kazakh herders' steppe climbing from a braided
  river to a grassland in the sky under snow peaks."
- Jake, 04:01:55: "Ok for nalati, it's very important to add a
  paragrpah at the top that it must look and feel strongly inspired /
  By the real nalati grasslands, Sky grasslands, Snow lotus valley,
  panlong valley" (a line break where the slash is).

### Nine Dragon Stack (`nine-dragon-stack`)

- Paste: session `2a8320db`, 2026-11-30 03:02:26.
- Description: `Raynos/nine-dragon-clean-room` at `c25a35e`
  (2026-11-30 03:02:35).
- Shown (excerpt): "A single hand-made MMO zone, played alone: one
  impossibly dense megablock filling the zone from black water to an
  antenna crown in the clouds."
- Jake, 2026-11-30 02:56:31: "The frist Wall + Floatign Palace are
  good ideas". His only other line on it, 2026-11-27 04:58:47:
  "Can you renovate pinewood & nine dragon again based on the 4 zones
  we've approved".

### Sky Reach (`far-reach`)

- Paste: session `29750ea3`, 2026-11-27 04:31:31.
- Description: `Raynos/sky-reach-clean-room` at `ca45d10`
  (2026-11-27 04:30:41).
- Shown (excerpt): "A single hand-made MMO zone, played alone: grassy
  islands drifting over an endless sea of cloud, at a golden hour
  that never ends."
- Jake, 04:12:34: "I think we should say that the sky reach zone is
  filled with floating islands of all kinds of different sizes (
  think Breath of the Wild, Tears of the kingdom, skies of arcadia )"

### Driftwood Isle (`driftwood-isle`)

- Paste: session `3637cb55`, 2026-11-27 12:57:33.
- Description: `Raynos/driftwood-clean-room` at `e52f97f`
  (2026-11-27 04:58:21).
- Shown (excerpt): "A single hand-made MMO zone, played alone: open
  ocean and cool islands of every shape and size, with islets, reefs
  and sea stacks, under a huge ringed planet."
- Jake, 04:43:07, in a longer message: "I just want "ocean and cool
  islands of various shapes & sizes, as well as islets, reefs and sea
  stacks." The same message opens "For driftwood, I really want to
  lean into ocean & island based games like Legend of Zelda,
  windwaker. and assasins creed black flag open ocean and islands."

### Pine Hollow (`pine-hollow`)

- Paste: session `ada3b240`, 2026-11-30 00:47:07. The description
  was committed three days earlier and not changed since.
- Description: `Raynos/pine-hollow-clean-room` at `5b5e602`
  (2026-11-27 05:18:21).
- Shown (excerpt): "A single hand-made MMO zone, played alone: a
  deep, tall, dense boreal forest so real you can smell the pine, and
  high above it, in the crowns of the giant trees, a mystical elven
  realm, and deep below it, a dwarven realm of mines and caves."
- Jake, 2026-11-27 05:06:24: "Ok so for pine wood, the things that
  stand out that give it heart and uniqueness / - Photo realistic
  style of graphics / - Its a forest, with lots of forest features,
  ponds, damns, forest houses, mills, other forest features. rivers.
  hills. camps."

### Signal Dunes (`sunscar-dunes`)

- Paste: session `6324d680`, 2026-11-27 03:47:01.
- Description: `Raynos/signal-dunes-clean-room` at `221abba`
  (2026-11-27 03:41:35).
- Shown (excerpt): "A single hand-made MMO zone, played alone: one
  open stretch of a desert planet."
- Jake, 03:32:07, opening a long steer (weapons, enemies, the look):
  "I want an open desert planet, think Dune, Dune Awakening, Dune part
  2 the movie, but also think the desert sections of Legend of Zelda,
  breath of the wild."

### Brasscap Mesa (`brasscap-mesa`)

- Paste: session `a918c7e9`, 2026-11-30 17:40:14.
- Description: `Raynos/brasscap-clean-room` at `5a1a1c9`
  (2026-11-30 17:39:40).
- Shown (excerpt): "A single hand-made MMO zone, played alone: a
  railroad town on a mesa above a deep red canyon, at the end of a
  long sunset, with a world of silver mines inside the rock."
- Jake, 17:12:41: "add a little bit more content to brasscap but dont
  go overboard, let fable fill in teh gaps just nudge it a bit". The
  train came from his 2026-11-16 voice note (shard-showcase
  `support/zones/brasscap/SOURCES.md`).

### Mossgate Hollow (`mossgate`)

- Paste: session `964fa772`, 2026-11-30 17:11:13.
- Description: `Raynos/mossgate-clean-room` at `06bbaf6`
  (2026-11-30 17:10:43).
- Shown (excerpt): "A single hand-made MMO zone, played alone: a
  green, mossy hollow in the hills at first light, the wild country
  all around it, and a whole hidden land beneath the hills."
- Jake, 16:13:02: "I want mossgate to be grander and fuller, similar
  to the showcase cleanroom full of content and set pieces"

### Mirror Salt (`mirror-salt`): a pitch, no typed prompt

- No clean room game was opened by a person. Its `cleanroom/` folder
  in `project-wildshard/shard-mirror-salt` (`c75338c`, 2026-11-17)
  was built by lane opus-ss10 from the pitch's mood scene, on a lane
  brief, not on words Jake typed.
- The pitch: the Four Zone Pitches board (meta SHARD-SOURCE SS10a),
  first written 2026-11-16 07:03:25 by lane opus-ss16h (meta session
  `34447179`, a subagent's write of the board page). Tagline "A
  flooded salt flat at dusk, under stone arches"; what you do: "Rig a
  land-sail and race the wind through a line of arches across a
  mirror of water on salt. The wind shifts every few minutes, so the
  fast line changes. Time trials, and ghost races against other
  players' best runs."
- Shown (excerpt): "Rig a land-sail and race the wind through a line
  of arches across a mirror of water on salt."
- Jake's words that started it (J395, 2026-11-16 ~23:45 Cancún):
  "shard source can go and do that right, it can go and randomly
  choose two pitches, i dont care and build them, its end to end
  verification". Lane opus-ss16q then drew Mirror Salt and Glowfen
  with a seeded random pick.
- The published board is version 2, after a Fable audit; this
  session could not open it (it needs the owner's yes), so the text
  is the board as first written.

### Glowfen (`glowfen`): a pitch, no typed prompt

- As Mirror Salt: `project-wildshard/shard-glowfen` `cleanroom/`
  (`9b8c074`, 2026-11-17) was built by a lane from the mood scene.
- The pitch, same board and write: tagline "A bioluminescent
  mangrove fen, at night"; what you do: "Pole a raft through the
  channels or wade the shallows. Spirit lanterns drift loose in the
  fen; gather them and carry them back to the shrine before dawn.
  Every step and paddle stroke lights the water around you."
- Shown (excerpt): the first two sentences of that.
- Jake's words: J395, as above.

For these two the page should say "the pitch", not "the prompt":
nobody typed them; an agent wrote them and a random draw picked
them.

## Where we looked

- The Mac mini's Claude Code transcripts of all nine clean room
  sessions (the eight zones and the Showcase): every human message,
  in order. Each zone room has one paste and then only short steers
  ("Please continue …", "Resume …").
- The shard-showcase transcripts on the mini and this MacBook: Jake's
  lines while the descriptions were written, 2026-11-25 to 11-30.
- GitHub: all nine `Raynos/*-clean-room` repos, their first commits
  and every commit touching `ZONE-DESCRIPTION.md` (one each).
- shard-showcase: the cleanroom saga plans, `BRIEF.md`, each zone's
  `SOURCES.md`, `cleanroom-stats.md` and the 2026-11-25 prompt
  journal.
- showcase.wildshard.io `src/zones.json`: the eight zones with a
  clean room; Mirror Salt and Glowfen have none.
- Meta: J395, the archived SHARD-SOURCE plan (SS10 to SS13), the read
  list entry and the meta transcripts of 2026-11-15 to 11-18 for the
  pitch board's first write; shard-mirror-salt and shard-glowfen's
  history.

Not found: any typed prompt for Mirror Salt or Glowfen; the text of
the published (version 2) pitch board.
