import assert from 'node:assert/strict'
import path from 'node:path'
import { test } from 'node:test'

import { readFacts } from './facts.ts'
import { MAP_LABEL } from './map-labels.ts'
import { FACTS_FILE } from './refresh-facts.ts'
import { readCopySet } from './sources.ts'
import { fillZones } from './zones.ts'

// Meta WWW-REFRESH WW1: the site names exactly the zones on the live grid, no more and no fewer.

const COPY = await readCopySet(path.join(import.meta.dirname, '../copy'))
const facts = readFacts(FACTS_FILE)
const zones = facts.cells.filter(c => !c.plot).map(c => c.slug)

test('every zone on the grid has a map label, and every label a zone', () => {
  assert.deepEqual(zones.toSorted(), Object.keys(MAP_LABEL).toSorted())
})

test("every map label's text is in a copy file", () => {
  for (const key of Object.values(MAP_LABEL)) {
    assert.ok(COPY.entries.has(key), `copy/ has no ## ${key}`)
  }
})

test('the grid holds ten zones and fifteen open plots, each with a name', () => {
  assert.equal(zones.length, 10)
  assert.equal(facts.cells.length - zones.length, 15)
  for (const c of facts.cells) assert.ok(facts.names[c.slug], c.slug)
})

// WW4: home shows one card per zone, and each card opens that zone by its share link (engine
// src/client/app/slug-path.ts). The template zone's card sends you to /build/ instead (site-redo D15).
test('home has one card per zone, each playing its own /slug/ link', () => {
  const cards = fillZones('<!--gen:zone-cards-->', facts.names)
  const ids = [
    ...cards.matchAll(/<div class="card" id="zone-(?<slug>[^"]+)">/gu),
  ].map(m => m.groups?.slug ?? '')
  assert.deepEqual(ids.toSorted(), zones.toSorted())
  for (const slug of zones.filter(zone => zone !== 'mossgate')) {
    assert.ok(
      cards.includes(`href="%PLAY_URL%slug/${slug}"`),
      `no Play link for ${slug}`,
    )
  }
  assert.ok(cards.includes('id="zone-mossgate"><img'))
})
