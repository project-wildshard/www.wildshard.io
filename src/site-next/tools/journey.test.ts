import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

import { parseCopy } from '../../site/tools/copy.ts'
import { journeyDate } from '../../site/tools/facts.ts'
import { retiredWords } from '../../site/tools/words.ts'

// Meta site-redo SR17: the journey, rebuilt from the record. journey.json holds every candidate with its date and
// source (facts.json's timeline shape; tools/mmo.ts serves each as {=date<Id>}); copy/mmo.md holds the words of the
// shown ones. Every shown entry has a date, a source and its words, the dates run in order, and no word trips
// the retired-word gate.

interface Entry {
  readonly id: string
  readonly from: string
  readonly to: string | undefined
  readonly shown: boolean
  readonly source: string
}

const ROOT = path.join(import.meta.dirname, '..')
const RAW: unknown = JSON.parse(
  readFileSync(path.join(ROOT, 'journey.json'), 'utf8'),
)
// The journey's words sit on The MMO page (SR8): copy/mmo.md's "Journey · " entries
const MMO_COPY = readFileSync(path.join(ROOT, 'copy', 'mmo.md'), 'utf8')
const COPY: ReadonlyMap<string, string> = new Map(
  [...parseCopy(MMO_COPY)].filter(([key]: readonly [string, string]): boolean =>
    key.startsWith('Journey · '),
  ),
)
const DAY = /^\d{4}-\d{2}-\d{2}$/u
// A source names something a reader can look up: a commit, a tag, a decision, a file or a registry record
const CITES =
  /\b[0-9a-f]{7,10}\b|\bJ\d+\b|\btag v?\d|\.md\b|npm registry|catalogue/u
const FACT = /\{=\w+\}/gu
const NUMBERED = /^Journey · \d+ /u
// Facts the journey's words may use besides its own dates (src/site/tools/facts.ts)
const OTHER_FACTS: ReadonlySet<string> = new Set([
  'weeksWord',
  'zonesWord',
  'downloadHard',
])
const TITLE_WORDS = 8
const LINE_WORDS = 30
const SHOWN_MIN = 8
const SHOWN_MAX = 12
const NEXT_MAX = 3
const SLOTS_EACH = 3
const MONTH = 7

function fields(value: unknown, what: string): Record<string, unknown> {
  assert.ok(
    typeof value === 'object' && value !== null && !Array.isArray(value),
    `${what} is an object`,
  )
  return Object.fromEntries(Object.entries(value))
}

function text(value: unknown, what: string): string {
  assert.equal(typeof value, 'string', `${what} is a string`)
  return String(value)
}

const JOURNEY = fields(RAW, 'journey.json')

function toEntry(id: string, value: unknown): Entry {
  const raw = fields(value, id)
  return {
    id,
    from: text(raw.from, `${id}.from`),
    to: raw.to === undefined ? undefined : text(raw.to, `${id}.to`),
    shown: raw.shown === true,
    source: text(raw.source, `${id}.source`),
  }
}

const ENTRIES: readonly Entry[] = Object.entries(
  fields(JOURNEY.entries, 'entries'),
).map(([id, value]: readonly [string, unknown]): Entry => toEntry(id, value))
const SHOWN: readonly Entry[] = ENTRIES.filter(
  (entry: Entry): boolean => entry.shown,
)

function wordCount(line: string): number {
  return line.split(/\s+/u).filter(Boolean).length
}

function copy(key: string): string {
  const value = COPY.get(key)
  assert.ok(value !== undefined && value !== '', `copy/mmo.md has "## ${key}"`)
  return value
}

function checkEnd(entry: Entry): void {
  if (entry.to === undefined) {
    return
  }
  assert.match(entry.to, DAY, `${entry.id}.to`)
  assert.equal(
    entry.to.slice(0, MONTH),
    entry.from.slice(0, MONTH),
    `${entry.id} stays in one month`,
  )
  assert.ok(entry.to > entry.from, `${entry.id} ends after it starts`)
}

function checkWords(key: string): void {
  const title = copy(`${key} title`)
  const line = copy(`${key} text`)
  assert.ok(wordCount(title) <= TITLE_WORDS, `${key}: "${title}" is long`)
  assert.ok(wordCount(line) <= LINE_WORDS, `${key}: "${line}" is long`)
}

test('every entry has a real date and a source that names its record', (): void => {
  for (const entry of ENTRIES) {
    assert.match(entry.from, DAY, `${entry.id}.from`)
    assert.ok(!Number.isNaN(Date.parse(entry.from)), `${entry.id}.from`)
    checkEnd(entry)
    assert.match(entry.source, CITES, `${entry.id}.source cites a record`)
    assert.doesNotThrow((): string => journeyDate(entry.from, entry.to))
  }
  assert.match(text(fields(JOURNEY.intro, 'intro').source, 'intro'), CITES)
})

test('the dates run oldest first, from 16 September to asOf', (): void => {
  const froms = ENTRIES.map((entry: Entry): string => entry.from)
  assert.deepEqual(froms, froms.toSorted())
  assert.equal(froms[0], '2026-09-16')
  const asOf = text(JOURNEY.asOf, 'asOf')
  for (const entry of ENTRIES) {
    assert.ok((entry.to ?? entry.from) <= asOf, `${entry.id} is after asOf`)
  }
})

test('every shown entry has its date slot, a title and a line, in order', (): void => {
  assert.ok(SHOWN.length >= SHOWN_MIN && SHOWN.length <= SHOWN_MAX)
  for (const [index, entry] of SHOWN.entries()) {
    const key = `Journey · ${index + 1}`
    assert.equal(copy(`${key} date`), `{=date${entry.id}}`)
    checkWords(key)
  }
  const numbered = [...COPY.keys()].filter((key: string): boolean =>
    NUMBERED.test(key),
  )
  assert.equal(numbered.length, SHOWN.length * SLOTS_EACH, 'no hidden copy')
})

test('each next entry has a source, its words and the tag', (): void => {
  const next = Object.entries(fields(JOURNEY.next, 'next'))
  assert.ok(next.length <= NEXT_MAX)
  assert.equal(copy('Journey · next tag'), 'In development')
  for (const [index, [id, value]] of next.entries()) {
    assert.match(text(fields(value, id).source, `${id}.source`), CITES)
    checkWords(`Journey · next ${index + 1}`)
  }
  assert.equal(COPY.get(`Journey · next ${next.length + 1} title`), undefined)
})

test('the words use only known facts and no retired word', (): void => {
  const dates = new Set(SHOWN.map((entry: Entry): string => `date${entry.id}`))
  const unknown = [...COPY].flatMap(
    ([key, value]: readonly [string, string]): string[] =>
      (value.match(FACT) ?? [])
        .map((found: string): string => found.slice(2, -1))
        .filter((name: string): boolean => !dates.has(name))
        .filter((name: string): boolean => !OTHER_FACTS.has(name))
        .map((name: string): string => `${key}: {=${name}}`),
  )
  assert.deepEqual(unknown, [])
  assert.deepEqual(
    retiredWords(COPY).map(
      (hit: Readonly<{ key: string; found: string }>): string =>
        `${hit.key}: "${hit.found}"`,
    ),
    [],
  )
})
