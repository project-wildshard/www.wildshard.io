import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

import { array, boolean, object, parse, string } from 'valibot'

import { SHOTS_DIR, readCameras, readManifest, shotNames } from './cameras.ts'

import type { Shot } from './cameras.ts'

// Meta site redo SR3: every zone on the live grid has a fixed camera, a 2560 × 1440 still and a 512 tile, each an
// in-engine capture listed in shots.json. A zone joining the grid (pnpm site:facts) fails here until it is shot.

const CellSchema = object({ slug: string(), plot: boolean() })
const FactsSchema = object({ grid: object({ cells: array(CellSchema) }) })
const factsJson: unknown = JSON.parse(
  await readFile(new URL('../../site/facts.json', import.meta.url), 'utf8'),
)
const zones = parse(FactsSchema, factsJson)
  .grid.cells.filter((cell): boolean => !cell.plot)
  .map((cell): string => cell.slug)
const cameras = await readCameras()
// A zone the live explore page cannot load is marked `blocked` with the reason in cameras.json; it is the only way a
// zone may lack its still, and the mark must go once the zone is shot.
const blocked = zones.filter(
  (zone: string): boolean => cameras.get(zone)?.blocked !== undefined,
)
const shootable = zones.filter(
  (zone: string): boolean => !blocked.includes(zone),
)
const { shots, cleanrooms } = await readManifest()

test('every zone on the grid has a fixed camera', (): void => {
  assert.equal(zones.length, 10)
  for (const zone of zones) {
    assert.ok(cameras.has(zone), `cameras.json has no camera for ${zone}`)
  }
})

test('every zone on the grid has a still and a tile on disk', (): void => {
  for (const zone of shootable) {
    const names = shotNames(zone)
    assert.ok(
      existsSync(`${SHOTS_DIR}${names.wide}`),
      `no still for ${zone}: ${names.wide}`,
    )
    assert.ok(
      existsSync(`${SHOTS_DIR}${names.tile}`),
      `no tile for ${zone}: ${names.tile}`,
    )
  }
})

test('shots.json lists each zone once, in engine, at the sizes the site wants', (): void => {
  assert.deepEqual(
    shots.map((shot: Readonly<Shot>): string => shot.zone).toSorted(),
    shootable.toSorted(),
  )
  for (const shot of shots) {
    assert.equal(shot.capture, 'in-engine', shot.zone)
    assert.equal(shot.cleanroom, false, shot.zone)
    assert.match(shot.shotOn, /^https:\/\/explore\.wildshard\.io\//u, shot.zone)
    assert.deepEqual(
      [shot.wide.width, shot.wide.height],
      [2560, 1440],
      shot.zone,
    )
    assert.deepEqual([shot.tile.width, shot.tile.height], [512, 512], shot.zone)
    assert.ok(
      shot.wide.bytes <= 460_000,
      `${shot.zone}: still is ${String(shot.wide.bytes)} B`,
    )
    assert.deepEqual(shotNames(shot.zone), {
      wide: shot.wide.file,
      tile: shot.tile.file,
    })
  }
})

test('a blocked zone says why and has no still yet', (): void => {
  for (const zone of blocked) {
    assert.ok((cameras.get(zone)?.blocked ?? '').length > 0, zone)
    assert.ok(
      !existsSync(`${SHOTS_DIR}${shotNames(zone).wide}`),
      `${zone} is shot: drop its blocked mark in cameras.json`,
    )
  }
})

// Jake, 2026-11-30: "use the cleanrooms they are cool". A clean room still is labelled as one, so the site captions it
// "in development" and never shows it as the zone in the MMO.
test('every clean room still says it is one, and is never in the MMO set', (): void => {
  for (const shot of cleanrooms) {
    assert.equal(shot.cleanroom, true, shot.game)
    assert.match(shot.wide.file, /-cleanroom-wide\.webp$/u, shot.game)
    assert.match(
      shot.shotOn,
      /^https:\/\/showcase\.wildshard\.io\//u,
      shot.game,
    )
    assert.ok(existsSync(`${SHOTS_DIR}${shot.wide.file}`), shot.wide.file)
  }
  const mmoFiles = new Set(
    shots.flatMap((shot: Readonly<Shot>): string[] => [
      shot.wide.file,
      shot.tile.file,
    ]),
  )
  for (const shot of cleanrooms) {
    assert.ok(!mmoFiles.has(shot.wide.file), shot.wide.file)
  }
})
