// The MMO page's two generated parts (meta site-redo SR8):
//   journeyFacts(raw)        the journey's dates from journey.json (SR17), as {=date<Id>} facts for every entry, and
//                            {=weeksWord} from its first day to its asOf: the same words facts.json's timeline gives,
//                            so the page's copy reads them like any other number
//   fillSeam(html, facts)    <!--gen:seam--> drawn: a zone's edge, a verge, the road, a verge and the next zone, the
//                            verges and the road to scale from facts.json (the zones' edges are a fixed crop)
// The grid itself is tools/grid.ts's <!--gen:grid-->, shared with the Build page.
import { journeyDate } from '../../site/tools/facts.ts'

import type { SiteFacts } from '../../site/tools/facts.ts'

const GEN = '<!--gen:seam-->'
const DIGITS = /,/gu
const DAY_MS = 86_400_000
const WEEK_DAYS = 7
/** How much of each zone the seam shows, against the verges and the road in metres */
const EDGE = 40
/** A length must be more than nothing */
const NONE = 0
const WORDS: readonly string[] = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
]

/** A JSON object's own fields, or an error naming what it should have been */
function fields(value: unknown, what: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new TypeError(`site-next: ${what} is not a JSON object`)
  }
  return Object.fromEntries(Object.entries(value))
}

/** A string field, or an error naming it */
function text(value: unknown, what: string): string {
  if (typeof value !== 'string') {
    throw new TypeError(`site-next: ${what} is not a string`)
  }
  return value
}

/** One journey entry's date, as the page shows it: 1 Oct 2026, 16–18 Sep 2026 */
function entryDate(id: string, value: unknown): string {
  const entry = fields(value, `journey.entries.${id}`)
  const to = entry.to === undefined ? undefined : text(entry.to, `${id}.to`)
  return journeyDate(text(entry.from, `${id}.from`), to)
}

/** The whole weeks from the first entry to asOf, as a word */
function weeksWord(
  entries: readonly (readonly [string, unknown])[],
  asOf: unknown,
): string {
  const [first] = entries
  if (first === undefined) {
    throw new Error('site-next: journey.json has no entries')
  }
  const [id, value] = first
  const start = Date.parse(text(fields(value, id).from, `${id}.from`))
  const end = Date.parse(text(asOf, 'journey.asOf'))
  const weeks = Math.round((end - start) / DAY_MS / WEEK_DAYS)
  return WORDS[weeks] ?? String(weeks)
}

/** Every journey.json entry's date as {=date<Id>}, and {=weeksWord}: day 1 to asOf in whole weeks, as a word */
function journeyFacts(raw: unknown): Record<string, string> {
  const journey = fields(raw, 'journey.json')
  const entries = Object.entries(fields(journey.entries, 'journey.entries'))
  const dates = entries.map(
    ([id, value]: readonly [string, unknown]): [string, string] => [
      `date${id}`,
      entryDate(id, value),
    ],
  )
  return {
    ...Object.fromEntries(dates),
    weeksWord: weeksWord(entries, journey.asOf),
  }
}

/** A fact as a number of metres ("23.75"), or an error naming it */
function metres(facts: SiteFacts, name: string): string {
  const value = Number((facts.text[name] ?? '').replaceAll(DIGITS, ''))
  if (!Number.isFinite(value) || value <= NONE) {
    throw new Error(`site-next: the fact ${name} is not a length`)
  }
  return String(value)
}

/** The seam between two zones as a row of bands, each as wide as its metres, with its label under it */
function seamHtml(facts: SiteFacts): string {
  const verge = metres(facts, 'verge')
  const road = metres(facts, 'road')
  const columns = [EDGE, verge, road, verge, EDGE]
    .map((width: number | string): string => `${String(width)}fr`)
    .join(' ')
  const gate = '<span class="gate">{{The MMO · seam gate}}</span>'
  return (
    `<div class="seam" role="img" aria-label="{{@The MMO · seam description}}" style="grid-template-columns:${columns}">` +
    `<div class="band zone a">${gate}</div><div class="band verge"></div><div class="band road"></div>` +
    `<div class="band verge"></div><div class="band zone b">${gate}</div>` +
    '<span class="sl">{{The MMO · seam zone}}</span><span class="sl">{{The MMO · seam verge}}</span>' +
    '<span class="sl">{{The MMO · seam road}}</span><span class="sl">{{The MMO · seam verge}}</span>' +
    '<span class="sl">{{The MMO · seam next}}</span></div>'
  )
}

/** The page with <!--gen:seam--> drawn, or the page as it was when it has none */
function fillSeam(html: string, facts: SiteFacts): string {
  return html.includes(GEN) ? html.replaceAll(GEN, seamHtml(facts)) : html
}

export { fillSeam, journeyFacts }
