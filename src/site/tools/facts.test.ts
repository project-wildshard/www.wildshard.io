import assert from 'node:assert/strict'
import path from 'node:path'
import { test } from 'node:test'

import { journeyDate } from './facts.ts'
import { FACTS_FILE, readRaw } from './refresh-facts.ts'
import { readCopySet } from './sources.ts'

const COPY = await readCopySet(path.join(import.meta.dirname, '../copy'))

// Meta WWW-REFRESH WW20: the engine counts seats per zone from c56df3e69 (J409, v0.1.103), so every seat line names a
// zone, never the whole world, and the number is 32.
test('every seat line says 32 a zone, not the world', () => {
  const lines = [...COPY.entries.values()]
    .flatMap(entry => entry.split('\n'))
    .filter(line => line.includes('{=seats}'))
  assert.ok(lines.length >= 2)
  for (const line of lines) {
    assert.match(
      line,
      /\{=seats\}(?: players)? (?:in each|in a zone|share a zone|share each zone)/u,
      line,
    )
    assert.doesNotMatch(line, /in the world at once|shared by up to/u, line)
  }
  const raw = readRaw(FACTS_FILE) as unknown as { mmo: { seats: number } }
  assert.equal(raw.mmo.seats, 32)
})

test('a journey date is a day, or a run of days in one month', () => {
  assert.equal(journeyDate('2026-10-01'), '1 Oct 2026')
  assert.equal(journeyDate('2026-09-16', '2026-09-18'), '16–18 Sep 2026')
  assert.throws(() => journeyDate('Oct 1'), /YYYY-MM-DD/u)
})
