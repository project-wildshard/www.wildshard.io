import assert from 'node:assert/strict'
import { test } from 'node:test'

import { fillShare, shareImage, shareName } from './share.ts'

// Meta site-redo SR10: a page's share image is found by the page's name, and its tags go in only when it exists.

const PAGE = '<html><head><title>x</title></head><body></body></html>'
const ON_DISK: ReadonlySet<string> = new Set(['og-map.jpg'])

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
