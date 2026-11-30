import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { before, test } from 'node:test'

import { build } from 'vite'

import { parseCopy } from '../../site/tools/copy.ts'
import {
  TITLE_SUFFIX,
  templateWords,
  titleSlot,
} from '../../site/tools/pages.ts'
import { retiredWords } from '../../site/tools/words.ts'
import { fillParts, fillPictures, leftover, markCurrent } from './assemble.ts'
import { PAGES, PARTS } from './pages.ts'

// Meta site-redo SR4: the new site builds, and its one footer carries every link the plan's Seams list. The checks the
// live site keeps on its own pages (no words outside COPY.md, one title ending, no retired word) run here too.
const ROOT = path.join(import.meta.dirname, '..')
const DIST = path.join(ROOT, 'dist')
const HREF = /href="(?<href>[^"]+)"/gu
const FOOTER = /<footer[\s\S]*?<\/footer>/u
const OUTSIDE = /<(?:link|script)[^>]+(?:href|src)="(?<url>https?:[^"]+)"/gu

const read = (file: string): string =>
  readFileSync(path.join(ROOT, file), 'utf8')
const built = (page: string): string =>
  readFileSync(path.join(DIST, page), 'utf8')
const copy = parseCopy(read('COPY.md'))

/** The plan's Seams: every link the footer carries, as the design's footer has them */
const SEAMS: readonly string[] = [
  'https://play.wildshard.io/',
  'https://explore.wildshard.io/',
  '/play/',
  '/map/',
  'https://showcase.wildshard.io/',
  '/build/',
  '/build/#upload',
  'https://format.wildshard.io/',
  'https://github.com/project-wildshard/sharddev/tree/main/packages/sdk/src/shards/mossgate',
  'https://www.npmjs.com/package/@wildshard/cli',
  '/mmo/',
  '/mmo/#faq',
  '/#trailer',
  'https://staging.wildshard.io/',
  'https://drafts.wildshard.io/',
  'https://discord.gg/dTqw9mdBVX',
  'https://x.com/Raynos',
  'https://github.com/project-wildshard',
  'mailto:project.wildshard@gmail.com',
]

/** One named group of every match of a pattern */
function allOf(
  text: string,
  pattern: Readonly<RegExp>,
  group: string,
): string[] {
  const found: string[] = []
  for (const match of text.matchAll(pattern)) {
    found.push(match.groups?.[group] ?? '')
  }
  return found
}

/** Every href inside the one <footer> of a built page */
function footerLinks(html: string): string[] {
  const [foot] = FOOTER.exec(html) ?? ['']
  return allOf(foot, HREF, 'href')
}

before(async (): Promise<void> => {
  await build({
    configFile: path.join(ROOT, 'vite.config.ts'),
    logLevel: 'error',
  })
})

test('the built footer carries every link in the plan Seams', (): void => {
  for (const page of PAGES) {
    const links = footerLinks(built(page))
    const missing = SEAMS.filter(
      (link: string): boolean => !links.includes(link),
    )
    assert.deepEqual(missing, [], page)
  }
})

test('every built page has the bar, the closing band and the footer', (): void => {
  for (const page of PAGES) {
    const html = built(page)
    for (const part of [
      '<header class="bar">',
      'class="sec close"',
      '<footer',
    ]) {
      assert.ok(html.includes(part), `${page} has no ${part}`)
    }
  }
})

test('the built site asks no third party for a font, style or script', (): void => {
  for (const page of PAGES) {
    assert.deepEqual(allOf(built(page), OUTSIDE, 'url'), [], page)
  }
})

test('no page or part holds words outside COPY.md', (): void => {
  const parts = PARTS.map((name: string): string => `parts/${name}.html`)
  for (const file of [...PAGES, ...parts]) {
    assert.deepEqual(templateWords(read(file)), [], file)
  }
})

test('every page title ends with the one suffix', (): void => {
  for (const page of PAGES) {
    const slot = titleSlot(read(page))
    assert.ok(slot !== undefined, `${page}: no {{…}} title`)
    const title = copy.get(slot) ?? ''
    assert.ok(title.endsWith(TITLE_SUFFIX), `${page}: "${title}"`)
  }
})

test('the new COPY.md uses no retired word', (): void => {
  const hits = retiredWords(copy)
  assert.deepEqual(
    hits.map((hit): string => `${hit.key}: "${hit.found}"`),
    [],
  )
})

test('a part, a picture or a bar link is filled, and a missing one stops the build', (): void => {
  const parts = new Map([
    ['bar', '<a data-bar href="/play/">%pic:still/x%</a>'],
  ])
  const page = fillParts('<body><!--part:bar--></body>', parts)
  const pictured = fillPictures(page, { 'still/x': '/media/x.webp' })
  assert.equal(
    markCurrent(pictured, 'play/index.html'),
    '<body><a data-bar aria-current="page" href="/play/">/media/x.webp</a></body>',
  )
  assert.throws(
    (): string => fillParts('<!--part:nope-->', parts),
    /no part "nope"/u,
  )
  assert.throws(
    (): string => fillPictures('%pic:nope%', {}),
    /no picture "nope"/u,
  )
  assert.equal(leftover('<p>%PLAY_URL%</p>'), '%PLAY_URL%')
  assert.equal(leftover('<p>50% off, 20% more</p>'), undefined)
})
