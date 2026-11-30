import assert from 'node:assert/strict'
import { test } from 'node:test'

import { templateWords } from './pages.ts'
import { retiredWords } from './words.ts'

// Meta WEBSITE-POLISH WP14: the 404 once said `cd ~/shards/here` in its own markup, where the word gate never looked.
// Every word is a copy/*.md entry now; site.test.ts runs these two checks over every page and part.

test('a template with words of its own is caught', () => {
  assert.deepEqual(
    templateWords(
      '<p class="ask">cd ~/shards/here<span></span></p><a href="mailto:x">project.wildshard@gmail.com</a>{{Nav · play}}',
    ),
    ['cd', '~/shards/here'],
  )
})

test('the word gate catches a shards path', () => {
  assert.deepEqual(
    retiredWords(new Map([['a', 'cd ~/shards/here']])).map(h => h.found),
    ['~/shards'],
  )
})
