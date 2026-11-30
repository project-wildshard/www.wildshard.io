import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

import { fillLinks } from './assemble.ts'
import { fillGames, GAMES } from './games.ts'
import { PARTS, findPages } from './sources.ts'

// J212, WWW-REFRESH WW3: the site links the three games (Play, Explore, Staging) and nothing else. The bug this file
// exists for: 22 links to the retired shell's wildshard-singleplayer.vercel.app across five templates.

const SITE = path.join(import.meta.dirname, '..')
const PAGES = await findPages(SITE)
const SOURCES = [...PAGES, ...PARTS.map(name => `parts/${name}.html`)]

const read = (file: string): string =>
  readFileSync(path.join(SITE, file), 'utf8')

test('no page or part names a game address of its own', () => {
  for (const file of SOURCES) {
    const html = read(file)
    assert.doesNotMatch(html, /vercel\.app/u, file)
    assert.doesNotMatch(
      html,
      /https:\/\/(play|explore|staging|preview)\./u,
      file,
    )
  }
})

test('every page has the bar, and its Play button lands on the production MMO', () => {
  for (const page of PAGES) {
    assert.ok(read(page).includes('<!--part:bar-->'), page)
  }
  const bar = fillGames(read('parts/bar.html'))
  assert.doesNotMatch(bar, /%PLAY_URL%/u)
  assert.ok(bar.includes(`href="${GAMES.play}"`))
})

test('the footer links Play, Explore and Staging, each at its own address', () => {
  const foot = fillLinks(read('parts/foot.html'))
  assert.doesNotMatch(foot, /%[A-Z_]+_URL%/u)
  for (const href of [
    'https://play.wildshard.io/',
    'https://explore.wildshard.io/',
    'https://staging.wildshard.io/',
  ]) {
    assert.ok(foot.includes(`href="${href}"`), href)
  }
})
