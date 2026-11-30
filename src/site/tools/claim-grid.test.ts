import assert from 'node:assert/strict'
import { test } from 'node:test'

import { cellName, takenCells } from './claim-grid.ts'
import { readFacts } from './facts.ts'

// /build's map against the committed facts. The literal lists are the bug
// this file exists for: the old waitlist form had Driftwood on B2 and
// offered Nine Dragon's D4. The form went with the waitlist (meta
// OPEN-UPLOADS OU5, J540).

const site = new URL('../', import.meta.url)
const { cells } = readFacts(new URL('facts.json', site).pathname)
// The live grid (meta WWW-REFRESH WW1, from api.wildshard.io's catalogue on
// 2026-11-27): ten zones, Mirror Salt alone in the top row.
const TAKEN = ['B1', 'B2', 'C2', 'D2', 'B3', 'C3', 'D3', 'B4', 'C4', 'D4']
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
