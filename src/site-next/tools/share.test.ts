import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'

import { fillShare, shareImage, shareName } from './share.ts'
import { findPages } from './sources.ts'

// Meta site-redo SR10: a page's share image is found by the page's name, and its tags go in only when it exists.
// Every page but the 404 has its card in public/ (art/og/make-og-next.mjs draws them), each 1200 × 630.

const ROOT = path.join(import.meta.dirname, '..')
const PAGE = '<html><head><title>x</title></head><body></body></html>'
const ON_DISK: ReadonlySet<string> = new Set(['og-map.jpg'])
const NO_CARD = '404.html'
// The start-of-frame markers FF C0, FF C1 and FF C2, in decimal (the formatter and the linter disagree on hex case)
const SOF = new Set([192, 193, 194])

/** A JPEG's [width, height], from its first start-of-frame marker */
function jpegSize(bytes: Readonly<Buffer>): [number, number] {
  let at = 2
  while (at + 9 < bytes.length) {
    if (SOF.has(bytes.readUInt8(at + 1))) {
      return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)]
    }
    at += 2 + bytes.readUInt16BE(at + 2)
  }
  return [0, 0]
}

test('a page is named by its folder, home by index.html', (): void => {
  assert.equal(shareName('index.html'), 'home')
  assert.equal(shareName('play/index.html'), 'play')
  assert.equal(shareName('map/index.html'), 'map')
  assert.equal(shareName('404.html'), '404')
  assert.equal(shareImage('mmo/index.html'), 'og-mmo.jpg')
})

test('the tags go in before </head> when the image is on disk', (): void => {
  const html = fillShare(PAGE, 'map/index.html', ON_DISK)
  assert.match(
    html,
    /<meta property="og:image" content="https:\/\/wildshard\.io\/og-map\.jpg" \/>[\s\S]*<\/head>/u,
  )
  assert.match(html, /twitter:card" content="summary_large_image"/u)
})

test('a page with no image on disk is left as it is', (): void => {
  assert.equal(fillShare(PAGE, '404.html', ON_DISK), PAGE)
})

test('every page but the 404 has its 1200 × 630 card', async (): Promise<void> => {
  const pages = await findPages(ROOT)
  const cards = pages.filter((page: string): boolean => page !== NO_CARD)
  const sizes = await Promise.all(
    cards.map(async (page: string): Promise<string> => {
      const bytes = await readFile(path.join(ROOT, 'public', shareImage(page)))
      return `${page} ${jpegSize(bytes).join(' × ')}`
    }),
  )
  assert.deepEqual(
    sizes,
    cards.map((page: string): string => `${page} 1200 × 630`),
  )
})
