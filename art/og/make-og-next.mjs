// The new site's share cards (meta site-redo SR10): one 1200 × 630 card a page, in version A's look, written to
// src/site-next/public/og-<page>.jpg, where src/site-next/tools/share.ts finds them by the page's name.
// node art/og/make-og-next.mjs, from the repo root. Headless, muted, mock keychain (AGENTS.md).
// Each card: a zone picture full-bleed, the shard and the gold WILDSHARD wordmark in Marcellus, and one line. The line
// is a copy entry, named here by its heading and read from src/site-next/copy/*.md, so no word is typed twice; the
// picture is a name from src/site-next/pictures/*.json, so a sharper still swapped in there reaches the card on the
// next run. A clean room picture would need its "in development" caption, so a card refuses one.
// The map's card shows the concept map itself, labelled as the draft it is.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

import { parseCopy, plain } from '../../src/site/tools/copy.ts'
import { fillFacts, readFacts } from '../../src/site/tools/facts.ts'

const ROOT = process.cwd()
const NEXT = path.join(ROOT, 'src/site-next')
const PUBLIC = path.join(NEXT, 'public')
const SCRATCH = path.join(ROOT, 'tmp/og-next')

/** One card a page: the page's share name (tools/share.ts), the heading of its line and its picture's name */
const CARDS = [
  { page: 'home', line: 'Hero · tagline', picture: 'still/nalati-grasslands' },
  { page: 'play', line: 'Play · title', picture: 'ground/pier' },
  { page: 'build', line: 'Build · title', picture: 'still/mossgate' },
  { page: 'mmo', line: 'The MMO · title', picture: 'still/sunscar-dunes' },
  { page: 'map', line: 'Map · title', map: true, label: 'What · map tag' },
]

/** Every copy entry of the new site, by heading; numbers are filled only in the lines a card uses */
function readCopy() {
  const out = new Map()
  for (const name of readdirSync(path.join(NEXT, 'copy')).filter((n) => n.endsWith('.md'))) {
    for (const [key, entry] of parseCopy(readFileSync(path.join(NEXT, 'copy', name), 'utf8'))) {
      out.set(key, entry)
    }
  }
  return out
}

/** The live site's facts, plus {=ZonesWord} as the new site's build adds it */
function readSiteFacts() {
  const facts = readFacts(path.join(ROOT, 'src/site/facts.json'))
  const word = facts.text.zonesWord ?? ''
  return { ...facts, text: { ...facts.text, ZonesWord: word.charAt(0).toUpperCase() + word.slice(1) } }
}

/** Every picture of the new site, by name: { file, cleanroom } */
function readPictures() {
  const out = new Map()
  for (const name of readdirSync(path.join(NEXT, 'pictures')).filter((n) => n.endsWith('.json'))) {
    const raw = JSON.parse(readFileSync(path.join(NEXT, 'pictures', name), 'utf8'))
    for (const [key, value] of Object.entries(raw)) {
      if (key.startsWith('$')) continue
      out.set(key, typeof value === 'string' ? { file: value } : { file: value.file, cleanroom: value.cleanroom })
    }
  }
  return out
}

const COPY = readCopy()
const FACTS = readSiteFacts()
const PICTURES = readPictures()

function words(heading) {
  const text = COPY.get(heading)
  if (text === undefined) throw new Error(`make-og-next: no copy entry "## ${heading}" in src/site-next/copy/`)
  return plain(fillFacts(text, FACTS)).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
}

function picture(name) {
  const found = PICTURES.get(name)
  if (found === undefined) throw new Error(`make-og-next: no picture "${name}" in src/site-next/pictures/`)
  if (found.cleanroom) throw new Error(`make-og-next: "${name}" is a clean room picture; pick an MMO capture`)
  return pathToFileURL(path.join(PUBLIC, found.file)).href
}

const url = (file) => pathToFileURL(path.join(PUBLIC, file)).href

/** The concept map, whole: the level-2 tiles (3 × 3 of 512 px, 1,100 × 1,103) laid out as one picture */
function mapGround() {
  const tiles = []
  for (let y = 0; y < 3; y++) {
    for (let x = 0; x < 3; x++) {
      tiles.push(`<img src="${url(`map/tiles/2/${x}_${y}.webp`)}" style="left:${x * 512}px;top:${y * 512}px">`)
    }
  }
  return `<div class="map">${tiles.join('')}</div>`
}

const SHARD = `<svg class="shard" viewBox="0 0 48 64" width="40" height="53" aria-hidden="true">
<polygon points="24,0 4,26 22,30" fill="#f6e2a4"/><polygon points="24,0 22,30 44,22" fill="#d2a94e"/>
<polygon points="4,26 22,30 14,60" fill="#b98a34"/><polygon points="22,30 14,60 30,64" fill="#8f6722"/>
<polygon points="22,30 30,64 44,22" fill="#e3bf66"/></svg>`

function card(c) {
  const ground = c.map ? mapGround() : `<img class="art" src="${picture(c.picture)}" alt="">`
  const label = c.label ? `<span class="label">${words(c.label)}</span>` : ''
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Marcellus; src: url(${url('fonts/marcellus-400.woff2')}); }
@font-face { font-family: Alegreya; font-weight: 700; src: url(${url('fonts/alegreya-sans-700.woff2')}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; position: relative; overflow: hidden; background: #0f1a36; }
.art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.map { position: absolute; left: 50%; top: 50%; width: 1100px; height: 1103px; overflow: hidden;
  transform: translate(-50%, -46%) scale(1.12); }
.map img { position: absolute; width: 512px; height: 512px; }
.veil { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,26,54,.62) 0%, rgba(15,26,54,.12) 34%,
  rgba(15,26,54,.18) 52%, rgba(15,26,54,.88) 100%); }
.lock { position: absolute; left: 0; right: 0; bottom: 64px; display: flex; flex-direction: column; align-items: center;
  text-align: center; padding: 0 60px; }
.shard { filter: drop-shadow(0 4px 10px rgba(0,0,0,.6)); }
.mark { margin-top: 10px; font: 112px/1 Marcellus; letter-spacing: .1em; margin-right: -.1em; text-transform: uppercase;
  background: linear-gradient(180deg, #fff6d6 8%, #f0d387 40%, #c6973b 72%, #8f6520 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 3px 2px rgba(0,0,0,.55)) drop-shadow(0 10px 30px rgba(0,0,0,.6)); }
.line { margin-top: 16px; max-width: 980px; font: 40px/1.2 Marcellus; color: #f4ecda; text-shadow: 0 2px 16px rgba(0,0,0,.8); }
.on-map .veil { background: linear-gradient(180deg, rgba(15,26,54,.5) 0%, rgba(15,26,54,.3) 30%, rgba(15,26,54,.82) 62%,
  rgba(15,26,54,.95) 100%); }
.rule { position: absolute; inset: 14px; border: 1px solid rgba(234,217,174,.34); pointer-events: none; }
.label { position: absolute; top: 34px; left: 34px; padding: 6px 12px; border: 1px solid rgba(234,217,174,.34);
  border-radius: 3px; background: rgba(15,26,54,.85); font: 700 20px Alegreya; color: #ead9ae; }
</style></head><body class="${c.map ? 'on-map' : ''}">
${ground}<div class="veil"></div><div class="rule"></div>${label}
<div class="lock">${SHARD}<div class="mark">Wildshard</div><p class="line">${words(c.line)}</p></div>
</body></html>`
}

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PW_CHROMIUM,
  args: ['--mute-audio', '--use-mock-keychain', '--password-store=basic'],
})
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
mkdirSync(SCRATCH, { recursive: true })
const only = process.argv.slice(2)
for (const c of CARDS.filter((x) => only.length === 0 || only.includes(x.page))) {
  const html = path.join(SCRATCH, `${c.page}.html`)
  writeFileSync(html, card(c))
  await tab.goto(pathToFileURL(html).href, { waitUntil: 'load' })
  await tab.evaluate(async () => {
    await document.fonts.ready
  })
  await tab.waitForTimeout(300)
  const out = path.join(PUBLIC, `og-${c.page}.jpg`)
  await tab.screenshot({ path: out, type: 'jpeg', quality: 86 })
  console.log(path.relative(ROOT, out), readFileSync(out).length, 'bytes')
}

// The icons beside the cards: public/favicon.svg (drawn by hand: three facets, so the shard still reads at 16 px) as a
// 32 px PNG for browsers without SVG icons, and the bar's five-facet shard on night at 180 px for a phone's Home
// Screen (iOS rounds the corners itself, so the square is full).
const ICONS = [
  { out: 'favicon-32.png', size: 32, svg: readFileSync(path.join(PUBLIC, 'favicon.svg'), 'utf8') },
  {
    out: 'apple-touch-icon.png',
    size: 180,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#0f1a36"/>
<g transform="translate(57 24) scale(2)">${SHARD.replace(/^<svg[^>]*>|<\/svg>$/gu, '')}</g></svg>`,
  },
]
if (only.length === 0 || only.includes('icons')) {
  for (const icon of ICONS) {
    await tab.setViewportSize({ width: icon.size, height: icon.size })
    await tab.setContent(
      `<body style="margin:0;background:transparent"><img style="display:block" width="${icon.size}" height="${icon.size}"
        src="data:image/svg+xml;base64,${Buffer.from(icon.svg).toString('base64')}"></body>`,
    )
    await tab.waitForTimeout(100)
    const out = path.join(PUBLIC, icon.out)
    await tab.screenshot({ path: out, omitBackground: true })
    console.log(path.relative(ROOT, out), readFileSync(out).length, 'bytes')
  }
}
await browser.close()
rmSync(SCRATCH, { recursive: true, force: true })
