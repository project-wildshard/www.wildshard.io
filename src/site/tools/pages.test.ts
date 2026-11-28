import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { parseCopy } from './copy.ts'
import { PAGES, TITLE_SUFFIX, templateWords, titleSlot } from './pages.ts'
import { retiredWords } from './words.ts'

// Meta WEBSITE-POLISH WP14: the 404 once said `cd ~/shards/here` in its own markup, where COPY.md's word gate never
// looked. Every word is a COPY.md entry now, and this keeps it so. WP18: one title ending on every page.
const SITE = fileURLToPath(new URL('..', import.meta.url))
const copy = parseCopy(readFileSync(join(SITE, 'COPY.md'), 'utf8'))
const read = (page: string): string => readFileSync(join(SITE, page), 'utf8')

test('a template with words of its own is caught', () => {
  assert.deepEqual(
    templateWords(
      '<p class="ask">cd ~/shards/here<span></span></p><a href="mailto:x">project.wildshard@gmail.com</a>{{Nav · play}}',
    ),
    ['cd', '~/shards/here'],
  )
})

test('no page template holds words outside COPY.md', () => {
  for (const page of PAGES) {
    assert.deepEqual(templateWords(read(page)), [], page)
  }
})

test('the word gate catches a shards path', () => {
  assert.deepEqual(
    retiredWords(new Map([['a', 'cd ~/shards/here']])).map(h => h.found),
    ['~/shards'],
  )
})

test('every page title ends with the one suffix', () => {
  for (const page of PAGES) {
    const slot = titleSlot(read(page))
    assert.ok(slot !== undefined, `${page}: no {{…}} title`)
    const title = copy.get(slot) ?? ''
    assert.ok(
      title.endsWith(TITLE_SUFFIX),
      `${page}: "${title}" should end "${TITLE_SUFFIX}"`,
    )
  }
})
