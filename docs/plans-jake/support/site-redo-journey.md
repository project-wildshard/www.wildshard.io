# The journey, rebuilt from the record (site redo SR17)

> Written by: Claude

> **State:** done, 2026-11-30: 25 dated candidates, 12 shown, 3 next.
> The data is `src/site-next/journey.json`, the words
> `src/site-next/journey-copy.md`, the test
> `src/site-next/tools/journey.test.ts`. The lane that builds The MMO
> page (SR8) pastes the words into its copy file and points the facts
> tool's timeline at `journey.json`.

Jake, 2026-11-30: "redo the journey basedo n all the data in meta,
singleplayer archive etc etc etc". The journey sits at the end of The
MMO page, after the questions, kept short.

## How it was built

The record was read before the live site's list, then the list was
checked against it.

- The singleplayer repo (`wildshard-singleplayer`, 24,969 commits from
  2026-09-16 to 11-25): commits by day, keyword searches for each
  milestone, its tags (v0.2, v0.3.0, v0.4.0, legacy-final), its 117
  archived plans and its decision log (G1 to G1015).
- Meta (11,041 commits from 2026-08-29): its archived plans (243), the
  decision ledger J1 to J561, the receipts in commit bodies.
- The org repos: first commits of every `shard-*`, clean room and
  showcase repo; engine release tags (v0.1.0 on 11-07 to v0.1.107);
  sharddev's CHANGELOG and tags; api-server's upload commits; this
  repo's trailer commits; `gh repo list` for creation dates.
- The npm registry's publish times for `@wildshard/shard-format`,
  `@wildshard/sdk` and `@wildshard/cli`.
- api.wildshard.io's catalogue, `firstUploadedAt` for each zone.

Commit times are the author's clock, Cancún (UTC−5), unless marked
UTC. Where a plan retells a date, the commit is used.

## Candidates, oldest first

Each entry: date, its id in `journey.json`, the title and line (shown
entries carry the page's words), and its sources. "Shown" marks the
twelve on the page.

1. **16–18 Sep · FirstZones · shown.** First zones: "Pine Hollow in a
   day, then Driftwood Isle." (the live line, word for word).
   Singleplayer `568a1463fa` (09-16 23:58: title, cabins, animals,
   crossbow, all in the game) and `e3f90bf4e5` (09-18: Driftwood
   Isle, every checkpoint C0 to C16 built and live). The founding
   brief is `9d45a6a96d` (09-16), now `docs/ORIGINAL-BRIEF.md`.
2. **17 Sep · Phone · shown.** On a phone from day two: "Touch
   controls and a portrait screen: the game plays in a phone's
   browser." Singleplayer `98abf69170` (09-17 22:00: touch FPS
   controls, portrait FOV, phone HUD), `6078ebc575` (09-17: the first
   live URL), `3265ba423e` (09-17: Home Screen icon).
3. **18 Sep · FirstTrailer.** The first trailer, 2:06 captured in
   engine, with an original score the same day. Singleplayer
   `44aced1a67` (09-18 07:23), `e7f727ce12`. Not shown: the alpha
   trailer three weeks later replaced it on the site.
4. **24–26 Sep · HorseCity · shown.** A horse, a city: "Nalati on
   horseback; Nine Dragon, 500 m tall." (live line). Singleplayer tag
   `v0.3.0` (09-24: "Nalati Grasslands lands on main"; riding is
   `b186232d5a`, 09-23) and `3719d1d8e3` (09-26 01:40: Nine Dragon
   Stack in the engine). The 500 m is the plan's cube (`ede7e60f7a`).
5. **1 Oct · OneEngine · shown.** One engine: "Every zone one game;
   two new zones in a day." (live line). Singleplayer
   `project/archive/2026-10-01-game-normalization.md` (finished 10-01:
   Signal Dunes and Sky Reach built by agents from the docs alone),
   `41d80abfdb` and `966d23c6e8` (10-01: the two picked), `53ce51569a`
   (10-01: round 4 rebuild).
6. **7 Oct · Grid · shown.** The grid: "Walk from zone to zone, for
   the team only." (live line). Singleplayer `592b28beab` (10-07 16:14:
   the first grid video, a drive across the grid, a crossing into
   Driftwood Isle and a zone entry); G211 in `18898f4d7e` (10-07: the
   grid goes public only on Jake's say-so).
7. **9 Oct · AlphaTrailer · shown.** The alpha trailer: "About a
   minute, every frame captured in engine, on the first
   wildshard.io." Singleplayer `d1c949be6a` (10-09 15:42: wildshard.io
   serves the site), `55d4cc8413` and `603e12beec` (10-09 17:56: the
   63 s alpha trailer live on wildshard.io). This is the trailer the
   home page labels Alpha 1.
8. **20 Oct · OpenPlots.** The five by five grid with open plots for
   new zones. Singleplayer `ff7d42241b`, `33a8544be3` (10-20). Not
   shown: the 7 Oct grid entry carries the grid.
9. **23 Oct · AsData.** Every zone as data: about 99,000 lines of
   one-off code, to zero. Singleplayer `27dd969127` (10-23 17:21:
   "every shard at zero"), the 98,854-line baseline in
   `project/archive/2026-11-04-shard-platform.md`, G693 (10-24). True,
   but a builder's detail; not shown.
10. **4 Nov · Repos.** A repo for each zone: the `shard-*` repos'
    first commits are 11-04 (such as shard-driftwood `a8c4342`);
    GitHub dates them 11-05 UTC. A repo move: not shown.
11. **5 Nov · FirstUpload.** The first upload from the command line:
    Driftwood Isle's 44.3 MB went through the upload command to a
    real preview. Sharddev `8042527b` and `1b621a34` (11-05 18:25),
    api-server `ad3e09a` (11-05). Not shown: uploads opening to
    everyone (29 Nov) is the reader's milestone.
12. **7 Nov · Engine.** From a single-player game to an MMO engine:
    engine `1a9fdc62a` (11-07: the engine lifted from singleplayer at
    `65925fa862`) and tag `v0.1.0` (11-07). The multiplayer code first
    landed in singleplayer on 11-05 (`ad5d592ee3` the room and its
    client, `4b98022f75` room and nearby chat); singleplayer's last
    tag is `legacy-final` (10-29). Not shown: "The MMO opens" carries
    it for a reader.
13. **10 Nov · FirstSession.** The first game online: Jake's phone and
    laptop in one world. Meta `710438a27` (11-10), `189cd2e4e` (11-09:
    the sitting moves to play.wildshard.io), engine tag `v0.1.5`
    (11-10). Not shown: two days before the MMO opened.
14. **10–11 Nov · Voice.** Voice chat and global chat. J218 (Jake,
    11-09: "voice chat tonight"), engine `67beb6ae2` (11-09),
    tag `v0.1.6` (11-10: the two-client proof), `6a21e4941` and
    `96a6b7c41` (11-11: fades with distance, hold to talk), `34723ee99`
    (11-11: global chat). Folded into "The MMO opens".
15. **12 Nov · MmoOpens · shown.** The MMO opens: "One world on one
    server, with chat and voice." (live line). J300 (11-12), meta
    `3c516bdb8` (11-12: Jake on production, "laggy lol but it works
    lol"), engine `2d33c963a` to `5bd0650ab` (11-12: other players
    seen walking, fighting, riding); the catalogue's first uploads of
    the six zones are 11-12 04:22 to 04:27 UTC (11-11, 23:22 Cancún).
16. **13–17 Nov · Npm · shown.** The tools on npm: "The format and the
    SDK, then the CLI, published for anyone to install." npm registry:
    `@wildshard/shard-format` 0.0.1 and `@wildshard/sdk` 0.0.1 on
    11-13 (05:10 and 05:20 UTC, 00:10 and 00:20 Cancún);
    `@wildshard/cli` 0.4.0 on 11-17 (23:20 UTC); sharddev `12c7effe`
    (11-13).
17. **14 Nov · OwnRepo.** The first zone begun in its own repo:
    Brasscap Mesa, shard-brasscap `3475153` (11-14), after its clean
    room `ebd7aa7` (11-13). Folded into "Four new zones".
18. **15–17 Nov · NewZones · shown.** Four new zones: "Brasscap Mesa,
    Mossgate Hollow, Mirror Salt and Glowfen join the grid." (live
    line). Catalogue `firstUploadedAt`: Brasscap Mesa 11-15 20:57 UTC,
    Mossgate Hollow 11-16 23:43 UTC, Mirror Salt 11-17 10:01 UTC,
    Glowfen 11-17 10:34 UTC; shard-mirror-salt `a100335` and
    shard-glowfen `0e6b4d1` (11-17).
19. **15 Nov · ZoneEntry.** Roads and gates: a free road, and a gate
    with a 5-second count into each zone. J352 (11-15), meta
    `project/archive/ZONE-ENTRY-PLAN.md` (77 of 77, 11-18). A grid
    mechanic; not shown.
20. **19 Nov · Explore.** Explore, any zone on your own: J463 (11-19),
    engine `1d51d0d32` and `03d331b63` (11-19). Not shown: a side door,
    not the MMO.
21. **22 Nov · OneFormat.** One format for every zone: J364 (11-15),
    engine `5eb35ecee` and shard-format `b28418a` (11-22, the last
    row); the plan closed 11-24. Not shown: the npm entry says it to a
    reader.
22. **26 Nov · Cleanroom.** The cleanroom saga starts: shard-showcase
    `ee22b7c` (11-26). The first clean room prototypes are much older:
    singleplayer `247572c19f` (09-23, Nalati) and mossgate-cleanroom
    `771fb82` (11-13). Not shown: the showcase site is its milestone.
23. **27 Nov · AlphaTwoTrailer · shown.** The alpha 2 trailer: "61
    seconds shot on the grid: play and build side by side, every frame
    in engine." Www `a00256e` (11-27 22:31), engine `5c6955c1c` (the
    61 s cut, 1080p60), J520 (11-25).
24. **29 Nov · UploadsOpen · shown.** Uploads open to everyone: "Sign
    in with your email and upload your zone; it goes live in both
    worlds." J540 (11-29), api-server `aa0e02b` (11-29 19:04) and tag
    `v0.41.0`, sharddev `v0.9.5` (11-29: email link sign-in), www
    `766fde2` (11-29 20:04).
25. **29 Nov · Showcase · shown.** The showcase site:
    "showcase.wildshard.io opens: nine zones' clean room games, six of
    them playable, all in development." J542 (11-29),
    showcase.wildshard.io `4e037d8`, `65feac6`, `806f37d` (11-29 20:51
    to 21:17).

The intro: "In {=weeksWord} weeks and over 1,500 written decisions:
one engine and {=zonesWord} zones, built by two humans and a fleet of
agents." Eleven weeks: day 1 (`b39cc8b8af`, 09-16) to 30 Nov. The
decisions: singleplayer's log holds G1 to G1015 (Jake's answers,
10-03 to 11-04) and meta's ledger J1 to J561 (11-04 to 11-30), 1,576
in all. The two humans are meta `docs/flow/PEOPLE.md`'s.

## The twelve shown, and why

| Date      | Title                     | Why it is shown              |
|-----------|---------------------------|------------------------------|
| 16–18 Sep | First zones               | the first playable game      |
| 17 Sep    | On a phone from day two   | phone play                   |
| 24–26 Sep | A horse, a city           | two new zones                |
| 1 Oct     | One engine                | two zones built in a day     |
| 7 Oct     | The grid                  | the grid and its roads       |
| 9 Oct     | The alpha trailer         | trailer one, the first site  |
| 12 Nov    | The MMO opens             | multiplayer, chat and voice  |
| 13–17 Nov | The tools on npm          | the format, SDK and CLI      |
| 15–17 Nov | Four new zones            | zones built in their repos   |
| 27 Nov    | The alpha 2 trailer       | trailer two                  |
| 29 Nov    | Uploads open to everyone  | anyone can build             |
| 29 Nov    | The showcase site         | the clean room games         |

They follow what a reader of a game's site looks for: each zone, each
trailer, phone play, the move to an MMO, the tools on npm, uploads for
everyone and the clean room games. Left out: repo moves, the plan
process, hosting, and the builder's internals (zones as data, one
format), which the Build page carries.

## Next, in development

Each backed by an approved plan or a decision of Jake's:

1. Every zone at its clean room bar: shard-showcase CLEANROOM-SAGA
   (in progress since 11-26, `ee22b7c`), its ZONE-CLEANROOMS and
   CLEANROOM-MEDIA plans (Jake's go 11-30), J542.
2. One-shot games, brought across: J536 (11-27) has the site say
   "bringing whole one-shot games across is next", in development.
3. Every zone under the 100 MB download cap (the line reads
   `{=downloadHard}` from `facts.json`): J544 and J547
   (11-29), meta ZONE-SIZE-LIMITS (approved, in progress).

## Corrections to the live timeline

The live site's `facts.json` timeline (asOf 2026-11-27) against the
record:

1. **"A horse, a city", 22–25 Sep:** Nalati landed on main on 09-24
   (tag `v0.3.0`; its work began 09-22). Nine Dragon Stack reached the
   engine on 09-26 (`3719d1d8e3`); 09-25 was its plan and a clean room
   prototype. Use 24–26 Sep.
2. **"The grid", 9 Oct:** the first drive across the grid and into a
   zone is 10-07 (`592b28beab`); the 10-08 commits already playtest it
   (round 3). Nothing on 10-09 is a grid first. Use 7 Oct.
3. **"The road between zones", 24 Oct:** the source names no commit,
   and 10-24 holds only road fixes (`ae2dca27dc`, the one-tile road
   gap). The road was crossed on 10-07 (`592b28beab`) and named on
   10-12 (`1929cf7f31`). Fold it into the grid entry.
4. **"The MMO opens", 12 Nov:** right for production (J300; Jake
   played it that day, `3c516bdb8`). The catalogue's first uploads are
   11-12 in UTC but 11-11 in Cancún, and the first game online was
   11-10 (`710438a27`). Kept at 12 Nov.
5. **"One format", 24 Nov:** that is the plan's close; the last commit
   is 11-22 (engine `5eb35ecee`, shard-format `b28418a`) and the
   decision 11-15 (J364). Use 22 Nov.
6. **"Explore", 21 Nov:** the decision (J463) and the first Explore
   app commits (engine `1d51d0d32`) are 11-19; no commit or receipt
   found puts it live on 11-21.
7. **"The cleanroom saga", 26 Nov:** its line credits the cook's
   textures (J525, a cook decision) to the clean room games; two
   things in one entry. The saga's start is right (`ee22b7c`).
8. **"A platform, and a repo for each zone", 4 Nov:** true, but a repo
   move, which the journey leaves out now.
9. **The next line**, "then creator keys and uploads": stale. Uploads
   opened to everyone on 11-29 (J540, api-server `aa0e02b`).
10. **Missing:** phone play (09-17), the three trailers (09-18, 10-09,
    11-27), the tools on npm (11-13 to 11-17), uploads opening (11-29)
    and the showcase site (11-29).

## What could not be dated

- **The first player-built zone from outside the team:** uploads
  opened on 11-29; no outside upload is in the catalogue or a receipt
  by 11-30.
- **Explore going live** at explore.wildshard.io: the decision and the
  code are 11-19; no deploy receipt was found.
- **An "alpha 1" or "alpha 2" release:** neither is a release; they
  name the two trailers. J190 (11-07) still calls the game "pre-alpha".
- **The first time strangers met in a zone:** the receipts name only
  Jake's sittings and bots; nothing dates a first meeting of players.
- **The 10-10 progress trailer** (singleplayer archive
  `2026-10-10-progress-trailer`): Jake picked YouTube and X, but no
  receipt shows it posted.
