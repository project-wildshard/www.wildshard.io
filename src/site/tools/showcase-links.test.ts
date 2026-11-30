import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

// Meta showcase plan SC9 (J542 (2)): "Where it's going", the cleanroom saga's zones, links each zone with a clean
// room to its page on showcase.wildshard.io. Mirror Salt and Glowfen have no clean room, so their cards stay plain.
const SITE = fileURLToPath(new URL('..', import.meta.url))
const home = readFileSync(join(SITE, 'index.html'), 'utf8')
const SHOWCASE_ZONES = [
  'driftwood',
  'pine-hollow',
  'nalati',
  'nine-dragon',
  'sky-reach',
  'signal-dunes',
  'mossgate',
  'brasscap',
]

test('every cleanroom zone card links to its showcase page', () => {
  const saga = home.slice(
    home.indexOf('<div class="ideas saga">'),
    home.indexOf('{{Ideas · note}}'),
  )
  const links = [
    ...saga.matchAll(
      /<a class="idea bk" href="https:\/\/showcase\.wildshard\.io\/zone\/([a-z-]+)\/"/gu,
    ),
  ]
  assert.deepEqual(
    links.map(match => match[1]),
    SHOWCASE_ZONES,
  )
  assert.equal(saga.match(/<div class="idea bk"/gu)?.length, 2)
})
