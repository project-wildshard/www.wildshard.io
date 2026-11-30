import { execFileSync } from 'node:child_process'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

// The site at wildshard.io (meta site-redo; cut over from src/site-next/ in SR11). Lanes may build pages at once in one checkout,
// so each page has its own files and none is a shared list:
//   <page>/index.html     the page (found on disk, tools/sources.ts); its <head> links pages/<page>.css
//   copy/<page>.md        its words; copy/shared.md the bar's, the band's, the footer's and the zones' (tools/sources.ts)
//   pictures/<page>.json  its pictures; pictures/shared.json the zones' and the map (tools/assemble.ts)
//   pages/<page>.css      its styles, beside style.css, which every page shares
//   tools/copy.ts      fills the {{…}} slots: a slot with no entry, or an entry no page uses, stops the build
//   tools/facts.ts     {=name} numbers from facts.json (`pnpm site:facts` keeps that one file fresh)
//   tools/games.ts     the game addresses (%PLAY_URL% and the rest)
//   tools/trailers.ts  both trailers' encodes from media.json; %TRAILER_POSTER% the new one's poster
// It also emits /version.json, which tools/deploy.sh reads back from the live site.
//   pnpm site:build   → src/site/dist/
import { defineConfig } from 'vite'

import { viteTmpRoot } from '../scripts/.kit/vite-tmp.mjs'
import {
  capitalised,
  fillLinks,
  fillParts,
  fillPictures,
  fillPrompts,
  leftover,
  markCurrent,
  readPictures,
  readPrompts,
  tidySlots,
} from './tools/assemble.ts'
import { fillBlocks, fillZones, journeyFacts } from './tools/blocks.ts'
import { fillCopy, unusedCopy } from './tools/copy.ts'
import { fillFacts, readFacts } from './tools/facts.ts'
import { fillShare } from './tools/share.ts'
// oxlint-disable-next-line import/max-dependencies -- the build's one config pulls in every step of a page
import { PARTS, findPages, readCopySet } from './tools/sources.ts'
import { esc, fields, fillTrailers } from './tools/trailers.ts'

import type { SiteFacts } from './tools/facts.ts'
import type { Plugin } from 'vite'

const root = import.meta.dirname
// The commit this build is of, which /version.json reports and tools/deploy.sh reads back. deploy.sh builds a clean
// export of this folder (no .git), so it passes SITE_BUILD_SHA; a local build asks this checkout.
const sha =
  process.env.SITE_BUILD_SHA ??
  execFileSync('git', ['-C', root, 'rev-parse', '--short', 'HEAD'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim()
const BUILD = `${sha}-${Date.now().toString(36)}`
const NOTE = /<!--[\s\S]*?-->\n?/gu
const PAGE_INDEX = /\/?index\.html$/u

async function readText(...parts: readonly string[]): Promise<string> {
  return await readFile(path.join(...parts), 'utf8')
}

/** The live site's facts, plus {=ZonesWord} (the zone count as a word) and the journey's dates from journey.json */
function siteFacts(journey: unknown): SiteFacts {
  const facts = readFacts(path.join(root, 'facts.json'))
  const word = capitalised(facts.text.zonesWord ?? '')
  const dates = journeyFacts(journey)
  return { ...facts, text: { ...facts.text, ZonesWord: word, ...dates } }
}

/** Every pictures/*.json file, parsed */
async function pictureFiles(): Promise<unknown[]> {
  const listing = await readdir(path.join(root, 'pictures'))
  const names = listing.filter((name: string): boolean =>
    name.endsWith('.json'),
  )
  return await Promise.all(
    names
      .toSorted()
      .map(async (name: string): Promise<unknown> =>
        JSON.parse(await readText(root, 'pictures', name)),
      ),
  )
}

const FACTS = siteFacts(JSON.parse(await readText(root, 'journey.json')))
const MEDIA: unknown = JSON.parse(await readText(root, 'media.json'))
const PICTURES = readPictures(await pictureFiles())
const PROMPTS = readPrompts(JSON.parse(await readText(root, 'prompts.json')))
const PAGES = await findPages(root)
// A part's notes (HTML comments) are for people, so they stay out of the built pages
const PART_HTML = new Map(
  await Promise.all(
    PARTS.map(async (name: string): Promise<[string, string]> => {
      const part = await readText(root, 'parts', `${name}.html`)
      return [name, part.replaceAll(NOTE, '').trim()]
    }),
  ),
)
const TEMPLATES = new Map(
  await Promise.all(
    PAGES.map(async (page: string): Promise<[string, string]> => [
      page,
      await readText(root, page),
    ]),
  ),
)

/** The new trailer's poster, from media.json */
function trailerPoster(): string {
  const poster = fields(fields(MEDIA)?.trailer)?.poster
  if (typeof poster !== 'string') {
    throw new TypeError('src/site/media.json has no trailer.poster')
  }
  return esc(poster)
}

/** A page with its parts, zones, grid, shardfile, pictures, sentences and links in, before its words */
function expand(template: string, page: string): string {
  const parted = tidySlots(fillParts(template, PART_HTML))
  const withZones = fillBlocks(fillZones(parted, FACTS.names), FACTS)
  const withPictures = fillPrompts(fillPictures(withZones, PICTURES), PROMPTS)
  return markCurrent(
    fillLinks(withPictures).replaceAll('%TRAILER_POSTER%', trailerPoster()),
    page,
  )
}

/** Every entry a page's slots use */
function usedKeys(copy: ReadonlyMap<string, string>): Set<string> {
  const used = new Set<string>()
  for (const [page, template] of TEMPLATES) {
    for (const key of fillCopy(expand(template, page), copy).used) {
      used.add(key)
    }
  }
  return used
}

/** Every copy/*.md entry, with its numbers in, checked against every page at once: each must have a slot somewhere */
async function loadCopy(): Promise<Map<string, string>> {
  const set = await readCopySet(path.join(root, 'copy'))
  const copy = new Map<string, string>()
  for (const [key, entry] of set.entries) {
    copy.set(key, fillFacts(entry, FACTS))
  }
  const used = usedKeys(copy)
  const names = unusedCopy(copy, used).map(
    (key: string): string => `"## ${key}" (${set.files.get(key) ?? ''})`,
  )
  if (names.join('') !== '') {
    throw new Error(`src/site/copy: no page uses ${names.join(', ')}`)
  }
  return copy
}

const COPY = await loadCopy()

/** One page, whole: parts, pictures, links, words, trailers, and its share image when public/ has one (SR10) */
function assemblePage(template: string, filename: string): string {
  const page = path.relative(root, filename).split(path.sep).join('/')
  const { html } = fillCopy(expand(template, page), COPY)
  const out = fillShare(fillTrailers(html, MEDIA), page)
  const left = leftover(out)
  if (left !== undefined) {
    throw new Error(`site: ${page} has ${left} left unfilled`)
  }
  return out
}

function assemble(): Plugin {
  return {
    name: 'site-assemble',
    transformIndexHtml: {
      // Before Vite reads the page's assets, so the stylesheets are bundled like any other
      order: 'pre',
      handler(
        template: string,
        context: Readonly<{ filename: string }>,
      ): string {
        return assemblePage(template, context.filename)
      },
    },
  }
}

const SHARED_STYLES =
  /[ \t]*<link rel="stylesheet"[^>]*href="\/assets\/style-[^"]+\.css"[^>]*>\n?/u
const FIRST_STYLES = /[ \t]*<link rel="stylesheet"/u

/** The built page with the shared stylesheet linked before the page's own, so a page's rule wins a tie */
function sharedFirst(html: string): string {
  const [link] = SHARED_STYLES.exec(html) ?? []
  const rest = link === undefined ? html : html.replace(link, '')
  if (link === undefined || !FIRST_STYLES.test(rest)) {
    return html
  }
  return rest.replace(FIRST_STYLES, (first: string): string => link + first)
}

/** Vite links a page's own stylesheet before the chunk the pages share; this puts the shared one first */
function styleOrder(): Plugin {
  return {
    name: 'site-style-order',
    transformIndexHtml: {
      // After Vite has written its stylesheet links into the page
      order: 'post',
      handler(html: string): string {
        return sharedFirst(html)
      },
    },
  }
}

/** /version.json: the build's commit and time, which the deploy reads back from the live site */
function version(): Plugin {
  return {
    name: 'site-version',
    generateBundle(): void {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({
          build: BUILD,
          time: new Date().toISOString(),
        }),
      })
    },
  }
}

/** Rolldown's inputs: each page by its folder, home as main */
function inputs(): Record<string, string> {
  const out: Record<string, string> = {}
  for (const page of PAGES) {
    out[page.replace(PAGE_INDEX, '') || 'main'] = path.join(root, page)
  }
  return out
}

export default defineConfig({
  root,
  publicDir: 'public',
  base: '/',
  build: {
    outDir: path.join(root, 'dist'),
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: false,
    rolldownOptions: { input: inputs() },
  },
  plugins: [viteTmpRoot(), assemble(), styleOrder(), version()],
})
