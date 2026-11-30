import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import { buildGridHtml, cellName, takenCells } from './claim-grid.ts'
import { readFacts } from './facts.ts'

import type { FactCell } from './facts.ts'

// /build's map against the committed facts. The literal lists are the bug
// this file exists for: the old waitlist form had Driftwood on B2 and
// offered Nine Dragon's D4. The form went with the waitlist (meta
// OPEN-UPLOADS OU5, J540).

const site = new URL('../', import.meta.url)
const { cells } = readFacts(new URL('facts.json', site).pathname)
// The live grid (meta WWW-REFRESH WW1, from api.wildshard.io's catalogue on
// 2026-11-27): ten zones, Mirror Salt alone in the top row.
const TAKEN = ['B1', 'B2', 'C2', 'D2', 'B3', 'C3', 'D3', 'B4', 'C4', 'D4']
const label = (c: FactCell): string => `{{${c.slug}}}`
const shardOn = (name: string): string | undefined =>
  cells.find(c => cellName(c) === name)?.slug

test('cells are named west to east, north to south', () => {
  assert.equal(cellName({ x: -2, z: 2 }), 'A1')
  assert.equal(cellName({ x: 0, z: 0 }), 'C3')
  assert.equal(cellName({ x: 1, z: -1 }), 'D4')
  assert.equal(cellName({ x: 2, z: -2 }), 'E5')
  assert.throws(() => cellName({ x: 3, z: 0 }), /off the 5 × 5/u)
})

test('the shards sit where the facts put them', () => {
  assert.deepEqual(takenCells(cells), TAKEN)
  assert.equal(shardOn('C3'), 'driftwood-isle')
  assert.equal(shardOn('D4'), 'nine-dragon-stack')
  assert.equal(shardOn('B1'), 'mirror-salt')
})

test('/build draws the zones where the facts put them, and no wish', () => {
  const html = buildGridHtml(cells, label)

  assert.deepEqual(
    [...html.matchAll(/taken"><i>(?<cell>[A-E][1-5])/gu)].map(
      m => m.groups?.cell,
    ),
    TAKEN,
  )
  assert.match(html, /<i>C3<\/i><b>\{\{driftwood-isle\}\}/u)
  assert.doesNotMatch(html, /b-yours|wish/u)
})

test('no page keeps a hand-written grid', () => {
  for (const [page, marker] of [
    ['build/index.html', '<!--gen:buildgrid-->'],
  ] as const) {
    const html = readFileSync(new URL(page, site), 'utf8')
    assert.ok(html.includes(marker), page)
    assert.doesNotMatch(html, /class="cell[ "]/u, page)
  }
})

test('home offers the upload steps, not a waitlist', () => {
  const html = readFileSync(new URL('index.html', site), 'utf8')
  assert.match(html, /id="upload-steps"/u)
  assert.doesNotMatch(html, /waitlist|claimgrid|name="cell"/u)
})
