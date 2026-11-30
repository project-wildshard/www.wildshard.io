import assert from 'node:assert/strict'
import { test } from 'node:test'

import { retiredWords } from './words.ts'

// Meta WWW-REFRESH WW2: no retired word reaches a page. site.test.ts runs the check over every copy file and every
// zone sentence; this is the check itself.

test('the check finds each retired word and keeps the allowed ones', () => {
  const copy = new Map([
    ['a', 'Ten shards. A single-player alpha, Shard Select.'],
    [
      'b',
      'Wildshard, a shardfile, shard.json, shard-driftwood, @wildshard/sdk and three glyph shards.',
    ],
    ['c', 'open it with ?chunk=3 on revision 2'],
    ['d', 'A trusted zone, a third-party zone and a hybrid of the two.'],
  ])

  const found = retiredWords(copy).map(h => `${h.key}:${h.found}`)

  assert.deepEqual(found, [
    'a:shards',
    'a:Shard',
    'a:single-player alpha',
    'a:Shard Select',
    'c:revision',
    'c:?chunk=',
    'd:third-party',
    'd:trusted',
    'd:hybrid',
  ])
})
