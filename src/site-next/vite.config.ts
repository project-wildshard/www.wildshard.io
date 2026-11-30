import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

// The new wildshard.io (meta site-redo SR4), built beside the live site until the cut-over (SR11). Nothing deploys
// this folder. Four page lanes build at once in one checkout, so each page has its own files and none is a shared list:
//   <page>/index.html     the page (found on disk, tools/sources.ts); its <head> links pages/<page>.css
//   copy/<page>.md        its words; copy/shared.md the bar's, the band's, the footer's and the zones' (tools/sources.ts)
//   pictures/<page>.json  its pictures; pictures/shared.json the zones' and the map (tools/assemble.ts)
//   pages/<page>.css      its styles, beside style.css, which every page shares
// It reuses the live site's tools and its two data files rather than copying them:
//   ../site/tools/copy.ts      fills the {{…}} slots: a slot with no entry, or an entry no page uses, stops the build
//   ../site/tools/facts.ts     {=name} numbers from ../site/facts.json (`pnpm site:facts` keeps that one file fresh)
//   ../site/tools/games.ts     the game addresses (%PLAY_URL% and the rest)
//   ../site/tools/trailers.ts  both trailers' encodes from ../site/media.json; %TRAILER_POSTER% the new one's poster
//   pnpm site:build:next   → src/site-next/dist/
import { defineConfig } from 'vite'

import { viteTmpRoot } from '../scripts/.kit/vite-tmp.mjs'
import { fillCopy, unusedCopy } from '../site/tools/copy.ts'
import { fillFacts, readFacts } from '../site/tools/facts.ts'
import { esc, fields, fillTrailers } from '../site/tools/trailers.ts'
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
import { fillShare } from './tools/share.ts'
// oxlint-disable-next-line import/max-dependencies -- the build's one config pulls in every step of a page
import { PARTS, findPages, readCopySet } from './tools/sources.ts'

import type { SiteFacts } from '../site/tools/facts.ts'
import type { Plugin } from 'vite'

const root = import.meta.dirname
const site = path.join(root, '../site')
const NOTE = /<!--[\s\S]*?-->\n?/gu
const PAGE_INDEX = /\/?index\.html$/u

async function readText(...parts: readonly string[]): Promise<string> {
  return await readFile(path.join(...parts), 'utf8')
}

/** The live site's facts, plus {=ZonesWord} (the zone count as a word) and the journey's dates from journey.json */
function siteFacts(journey: unknown): SiteFacts {
  const facts = readFacts(path.join(site, 'facts.json'))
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
const MEDIA: unknown = JSON.parse(await readText(site, 'media.json'))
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
    throw new Error(`src/site-next/copy: no page uses ${names.join(', ')}`)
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
    throw new Error(`site-next: ${page} has ${left} left unfilled`)
  }
  return out
}

function assemble(): Plugin {
  return {
    name: 'site-next-assemble',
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
    name: 'site-next-style-order',
    transformIndexHtml: {
      // After Vite has written its stylesheet links into the page
      order: 'post',
      handler(html: string): string {
        return sharedFirst(html)
      },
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
  plugins: [viteTmpRoot(), assemble(), styleOrder()],
})
