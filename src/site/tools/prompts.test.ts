import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

import { readFacts } from './facts.ts'
import { FACTS_FILE } from './refresh-facts.ts'

// Meta site-redo SR16: the sentence shown with each zone is a real opening, word for word from the record (D8, Jake
// 2026-11-30: real first prompts only). prompts.json holds them with where each was found, and the build fills a zone's
// sentence only from it (%prompt:<slug>%). These checks fail when a zone on the grid has no entry, when a shown
// excerpt is not word for word in its original, when a page or copy file writes a zone's sentence by hand, or when one
// of the design's made-up sentences comes back. The record behind each entry: docs/plans-jake/support/site-redo-prompts.md.

const ROOT = path.join(import.meta.dirname, '..')
const KINDS = new Set(['cleanroom-description', 'brief', 'pitch'])
const STARTED = new Set(['cleanroom', 'zone'])
const SKIPPED = new Set(['dist', 'node_modules', 'public', 'tools'])
const DATE = /^\d{4}-\d{2}-\d{2}$/u
const SENTENCE_END = /[.!?]$/u
const AFTER_SENTENCE = /[.!?:]\s$/u
// Never on a public page: a home folder path, a machine's user name or an email address
const PRIVATE = /\/Users\/|~\/|jakeverbaten|[\w.+-]+@[\w-]+\.[\w.]+/u
// The sentences the design was drawn with (2026-11-30), which nobody typed: D8 keeps them off the site
const MADE_UP: readonly string[] = [
  "a painted steppe I ride on horseback, with the Golden King's kurgan to open",
  'a neon city stacked 500 metres high; start me in Lantern Square',
  'grassy islands over a sea of cloud, joined by glowing bridges only a hoverboard can ride',
  'a bright low-poly island in a toon ocean, with a pier, a sailboat, a shrine and a wreck',
  'a boreal hunt from dawn fog to lantern-lit night, and an Antler King at the end',
  'night dunes, a bullwhip, dune rays to drive off and a signal fire to light',
  'a railway depot in a red-rock canyon, bandit camps down the trail and a Dust Wyrm in its pit',
  'a flooded salt flat at dusk, race arches, a land-sail graveyard, and the Salt Cup to win',
  'a fen at night, all fireflies and still water, with a shrine whose lanterns you light one by one',
  'start me a new zone',
]

/** One zone's entry: the sentence shown ('' when none was found, with why in none) */
interface Entry {
  readonly prompt: string
  readonly none: string
  readonly original: string
  readonly real: boolean
  readonly whole: boolean
  readonly started: string
  readonly kind: string
  readonly by: string
  readonly date: string
  readonly source: string
}

type Fields = Readonly<Record<string, unknown>>

/** Whether a value is a plain JSON object */
function isRecord(value: unknown): value is Fields {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** A field that must be a string */
function text(slug: string, value: Fields, key: string): string {
  const field = value[key]
  if (typeof field !== 'string') {
    throw new TypeError(`prompts.json ${slug}: ${key} is not a string`)
  }
  return field
}

/** A field that may be left out or null, read as '' then */
function maybeText(slug: string, value: Fields, key: string): string {
  const field = value[key]
  return field === undefined || field === null ? '' : text(slug, value, key)
}

/** A field that must be true or false */
function flag(slug: string, value: Fields, key: string): boolean {
  const field = value[key]
  if (typeof field !== 'boolean') {
    throw new TypeError(`prompts.json ${slug}: ${key} is not true or false`)
  }
  return field
}

/** One zone's entry, or a thrown error naming the field that is missing or of the wrong type */
function readEntry(slug: string, value: unknown): Entry {
  if (!isRecord(value)) {
    throw new TypeError(`prompts.json ${slug}: not an object`)
  }
  return {
    prompt: maybeText(slug, value, 'prompt'),
    none: maybeText(slug, value, 'none'),
    original: maybeText(slug, value, 'original'),
    real: flag(slug, value, 'real'),
    whole: flag(slug, value, 'whole'),
    started: text(slug, value, 'started'),
    kind: text(slug, value, 'kind'),
    by: text(slug, value, 'by'),
    date: text(slug, value, 'date'),
    source: text(slug, value, 'source'),
  }
}

const FILE: unknown = JSON.parse(
  readFileSync(path.join(ROOT, 'prompts.json'), 'utf8'),
)
const ENTRIES = new Map<string, Entry>(
  Object.entries(isRecord(FILE) ? FILE : {})
    .filter(
      ([key]: readonly [string, unknown]): boolean => !key.startsWith('$'),
    )
    .map(([key, value]: readonly [string, unknown]): [string, Entry] => [
      key,
      readEntry(key, value),
    ]),
)
const ZONES = readFacts(FACTS_FILE)
  .cells.filter((cell): boolean => !cell.plot)
  .map((cell): string => cell.slug)

/** Every template and copy file of the new site, as [path, text]: where a sentence written by hand would sit */
function sources(): [string, string][] {
  const out: [string, string][] = []
  const listing = readdirSync(ROOT, { recursive: true, encoding: 'utf8' })
  for (const rel of listing) {
    const [top = ''] = rel.split(path.sep)
    const page = rel.endsWith('.html') || rel.endsWith('.md')
    if (page && !SKIPPED.has(top)) {
      out.push([rel, readFileSync(path.join(ROOT, rel), 'utf8')])
    }
  }
  return out
}

/** Whether the excerpt sits in the original word for word, from a sentence start to a sentence end */
function cutAtSentences(excerpt: string, original: string): boolean {
  const at = original.indexOf(excerpt)
  if (at === -1 || !SENTENCE_END.test(excerpt)) {
    return false
  }
  return at === 0 || AFTER_SENTENCE.test(original.slice(0, at))
}

/** The checks on one entry: what it is, who wrote it, when and where it was found */
function checkEntry(slug: string, entry: Entry): void {
  assert.ok(KINDS.has(entry.kind), `${slug}: kind "${entry.kind}"`)
  assert.ok(STARTED.has(entry.started), `${slug}: started "${entry.started}"`)
  assert.ok(DATE.test(entry.date), `${slug}: date "${entry.date}"`)
  assert.ok(entry.by.length > 0, `${slug}: no by`)
  assert.ok(entry.source.length > 0, `${slug}: no source`)
  // A zone with nothing real found shows none and says where we looked; else its sentence is real
  const found = entry.prompt.length > 0
  assert.equal(entry.real, found, `${slug}: real does not match its prompt`)
  assert.ok(found || entry.none.length > 0, `${slug}: none says nothing`)
}

test('every zone on the grid has an entry, and every entry is a zone on the grid', (): void => {
  assert.deepEqual([...ENTRIES.keys()].toSorted(), ZONES.toSorted())
})

test('each entry says what it is, who wrote it, when and where it was found', (): void => {
  for (const [slug, entry] of ENTRIES) {
    checkEntry(slug, entry)
  }
})

test('an excerpt is its original word for word, cut only at sentence ends', (): void => {
  for (const [slug, entry] of ENTRIES) {
    if (!entry.whole && entry.real) {
      assert.ok(
        cutAtSentences(entry.prompt, entry.original),
        `${slug}: "${entry.prompt}" is not a run of whole sentences in its original`,
      )
    }
  }
})

// SR19 (Jake, 2026-12-01: "Show them"): a clean room line runs through the sentence that names the games and films the
// zone was built to feel like ("Think Dune and Dune: Part Two, …"), never stopping before it
const THINK = /Think [^.]*\./u

test("a clean room line shows its brief's Think sentence", (): void => {
  for (const [slug, entry] of ENTRIES) {
    const think = THINK.exec(entry.original)?.[0]
    if (entry.kind === 'cleanroom-description' && think !== undefined) {
      assert.ok(
        entry.prompt.includes(think),
        `${slug}: the shown line leaves out "${think}"`,
      )
    }
  }
})

test('nothing in the file names a home folder, a user name or an email', (): void => {
  assert.doesNotMatch(JSON.stringify(FILE), PRIVATE)
})

test("no page or copy file writes a zone's sentence by hand, and no made-up sentence is left", (): void => {
  const shown = [...ENTRIES.values()]
    .map((entry: Entry): string => entry.prompt)
    .filter((prompt: string): boolean => prompt.length > 0)
  for (const [rel, body] of sources()) {
    for (const sentence of [...shown, ...MADE_UP]) {
      assert.ok(!body.includes(sentence), `${rel} writes "${sentence}"`)
    }
  }
  const data = JSON.stringify(FILE)
  for (const sentence of MADE_UP) {
    assert.ok(!data.includes(sentence), `prompts.json still has "${sentence}"`)
  }
})

// The check itself: an excerpt that starts or ends mid-sentence, or is not in its original, is refused
test('the excerpt check refuses a cut inside a sentence', (): void => {
  const original = 'One sentence here. Two: a second one. Three.'
  assert.ok(cutAtSentences('One sentence here.', original))
  assert.ok(cutAtSentences('a second one. Three.', original))
  assert.ok(!cutAtSentences('sentence here.', original))
  assert.ok(!cutAtSentences('One sentence', original))
  assert.ok(!cutAtSentences('Four.', original))
})
