# www.wildshard.io: PRD

Status: draft 2026-11-05: drafted by Claude from `Raynos/project-wildshard-meta` plans, for Jake to correct.

Living doc: **what** this repo does and **why**. How it is built is
`docs/design.md`; decisions are `docs/decisions.md`; the first plan is
in `docs/plans-jake/`. Requirement ids (`R-1`) are stable: cite them from
plans, commits and tests.

## In Jake's words (REPOS.md)

> The marketing website

## One line

The marketing website at wildshard.io (www and wildshard.dev redirect to it), with the in-engine trailer: "The MMO whose world is built by its players" (J520, J535).

## Requirements

- **R-1**: The marketing site and its media
- **R-2**: The facts it shows, read from a committed `facts.json`: the format's numbers refreshed from `@wildshard/format`, the rest kept by hand (`docs/dev.md`)

## Not this repo

- The waitlist endpoint (api-server)
- Reading any other repo's files at build time

## Who uses it

- (none)
