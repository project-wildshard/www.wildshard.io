import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

import { fillSeam, journeyFacts } from './mmo.ts'

import type { SiteFacts } from '../../site/tools/facts.ts'

// Meta site-redo SR8: The MMO page's journey dates come from journey.json, and its seam is drawn from the facts.

const ROOT = path.join(import.meta.dirname, '..')
const JOURNEY: unknown = JSON.parse(
  readFileSync(path.join(ROOT, 'journey.json'), 'utf8'),
)

/** Facts with only the grid's lengths the seam reads */
function facts(text: Readonly<Record<string, string>>): SiteFacts {
  return { text, cells: [], names: {}, shardfile: {} }
}

test('every journey.json entry becomes a date fact, and the weeks a word', (): void => {
  const out = journeyFacts(JOURNEY)
  assert.equal(out.dateFirstZones, '16–18 Sep 2026')
  assert.equal(out.datePhone, '17 Sep 2026')
  assert.equal(out.dateShowcase, '29 Nov 2026')
  assert.equal(out.weeksWord, 'eleven')
})

test('a made-up journey gives its own dates and weeks', (): void => {
  const out = journeyFacts({
    asOf: '2026-01-15',
    entries: {
      Start: { from: '2026-01-01', to: '2026-01-02', source: 'x' },
      Later: { from: '2026-01-10', source: 'y' },
    },
  })
  assert.deepEqual(out, {
    dateStart: '1–2 Jan 2026',
    dateLater: '10 Jan 2026',
    weeksWord: 'two',
  })
  assert.throws((): unknown =>
    journeyFacts({ asOf: '2026-01-01', entries: {} }),
  )
})

test('the seam is as wide as its verges and road, and a page without it is left alone', (): void => {
  const seam = fillSeam(
    '<p><!--gen:seam--></p>',
    facts({ verge: '23.75', road: '15' }),
  )
  assert.match(seam, /grid-template-columns:40fr 23\.75fr 15fr 23\.75fr 40fr/u)
  assert.match(seam, /\{\{The MMO · seam road\}\}/u)
  assert.equal(fillSeam('<p></p>', facts({})), '<p></p>')
  assert.throws(
    (): string =>
      fillSeam('<!--gen:seam-->', facts({ verge: '0', road: '15' })),
    /verge is not a length/u,
  )
})
