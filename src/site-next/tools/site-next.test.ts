import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { before, test } from 'node:test'

import { build } from 'vite'

import {
  TITLE_SUFFIX,
  templateWords,
  titleSlot,
} from '../../site/tools/pages.ts'
import { retiredWords } from '../../site/tools/words.ts'
import {
  fillParts,
  fillPictures,
  leftover,
  markCurrent,
  readPictures,
  readPrompts,
  tidySlots,
} from './assemble.ts'
import { PARTS, findPages, readCopySet } from './sources.ts'
import { ZONES } from './zones.ts'

// Meta site-redo SR4: the new site builds, and its one footer carries every link the plan's Seams list. The checks the
// live site keeps on its own pages (no words outside copy/, one title ending, no retired word) run here too, over
// every copy file and the zone sentences.
const ROOT = path.join(import.meta.dirname, '..')
const DIST = path.join(ROOT, 'dist')
const HREF = /href="(?<href>[^"]+)"/gu
const FOOTER = /<footer[\s\S]*?<\/footer>/u
// What the browser fetches on its own: stylesheets, fonts and other preloads, icons, scripts and pictures (a canonical
// or og: address is fetched by no one)
const OUTSIDE =
  /<(?:link(?=[^>]*rel="(?:stylesheet|preload|modulepreload|preconnect|icon)")[^>]*href|script[^>]*src|img[^>]*src|source[^>]*src)="(?<url>https?:[^"]+)"/gu
const TOKEN = /%(?:pic|picnote|cleanroom|prompt|promptkind):[^%]*%/gu

const read = (file: string): string =>
  tidySlots(readFileSync(path.join(ROOT, file), 'utf8'))
const built = (page: string): string =>
  readFileSync(path.join(DIST, page), 'utf8')
const PAGES = await findPages(ROOT)
const COPY = await readCopySet(path.join(ROOT, 'copy'))
const PROMPTS = readPrompts(JSON.parse(read('prompts.json')))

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

test('the pages are found on disk, home among them', (): void => {
  assert.ok(PAGES.includes('index.html'), PAGES.join(', '))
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
    // The 404 is one picture with both doors on it (SR10): it is its own closing band
    const parts =
      page === '404.html'
        ? ['<header class="bar">', 'href="/build/"', '<footer']
        : ['<header class="bar">', 'class="sec close"', '<footer']
    for (const part of parts) {
      assert.ok(html.includes(part), `${page} has no ${part}`)
    }
  }
})

test('the built site asks no third party for a font, style or script', (): void => {
  for (const page of PAGES) {
    assert.deepEqual(allOf(built(page), OUTSIDE, 'url'), [], page)
  }
})

test('no page or part holds words outside copy/', (): void => {
  const parts = PARTS.map((name: string): string => `parts/${name}.html`)
  for (const file of [...PAGES, ...parts]) {
    assert.deepEqual(templateWords(read(file).replaceAll(TOKEN, ' ')), [], file)
  }
})

test('every page title ends with the one suffix', (): void => {
  for (const page of PAGES) {
    const slot = titleSlot(read(page))
    assert.ok(slot !== undefined, `${page}: no {{…}} title`)
    const title = COPY.entries.get(slot) ?? ''
    assert.ok(title.endsWith(TITLE_SUFFIX), `${page}: "${title}"`)
  }
})

test('no copy file and no zone sentence uses a retired word', (): void => {
  const hits = retiredWords(new Map([...COPY.entries, ...PROMPTS]))
  assert.deepEqual(
    hits.map((hit): string => `${hit.key}: "${hit.found}"`),
    [],
  )
})

test('every zone has a sentence, and no sentence claims to be what made its zone', (): void => {
  assert.deepEqual(
    ZONES.filter((slug: string): boolean => !PROMPTS.has(slug)),
    [],
  )
  // The audit (D8): until SR16 brings the real prompts, the page never says a zone began as its sentence
  const said = [...COPY.entries.values()].join('\n')
  assert.doesNotMatch(said, /\b(?:began|started|was made) as\b/iu)
})

test('a clean room picture carries its caption, and a capture from the MMO none', (): void => {
  const pictures = readPictures([
    {
      'still/a': '/media/a.webp',
      'still/b': { file: '/media/b.webp', cleanroom: true, showcase: 'b' },
    },
  ])
  assert.equal(fillPictures('%picnote:still/a%', pictures), '')
  assert.equal(
    fillPictures('%picnote:still/b%|%cleanroom:still/b%', pictures),
    '<a class="note" href="https://showcase.wildshard.io/zone/b/">{{Pictures · clean room}}</a>|https://showcase.wildshard.io/zone/b/',
  )
  assert.throws(
    (): Map<string, unknown> =>
      readPictures([{ 'still/c': { file: '/c.webp', cleanroom: true } }]),
    /needs its showcase slug/u,
  )
  assert.throws(
    (): Map<string, unknown> =>
      readPictures([{ 'still/x': '/x.webp' }, { 'still/x': '/y.webp' }]),
    /in two pictures files/u,
  )
})

test('a part, a picture or a bar link is filled, and a missing one stops the build', (): void => {
  const parts = new Map([
    ['bar', '<a data-bar href="/play/">%pic:still/x%</a>'],
  ])
  const page = fillParts('<body><!--part:bar--></body>', parts)
  const pictured = fillPictures(
    page,
    readPictures([{ 'still/x': '/media/x.webp' }]),
  )
  assert.equal(
    markCurrent(pictured, 'play/index.html'),
    '<body><a data-bar aria-current="page" href="/play/">/media/x.webp</a></body>',
  )
  assert.throws(
    (): string => fillParts('<!--part:nope-->', parts),
    /no part "nope"/u,
  )
  assert.throws(
    (): string => fillPictures('%pic:nope%', new Map()),
    /no picture "nope"/u,
  )
  assert.equal(leftover('<p>%PLAY_URL%</p>'), '%PLAY_URL%')
  assert.equal(
    leftover('<p><!--gen:zone-cards--></p>'),
    '<!--gen:zone-cards-->',
  )
  assert.equal(leftover('<p>50% off, 20% more</p>'), undefined)
})
