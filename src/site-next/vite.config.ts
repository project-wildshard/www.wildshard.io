import { readFile } from 'node:fs/promises'
import path from 'node:path'

// The new wildshard.io (meta site-redo SR4), built beside the live site until the cut-over (SR11). Nothing deploys
// this folder. It reuses the live site's tools and its two data files rather than copying them:
//   ../site/tools/copy.ts      every word from COPY.md here: a slot with no entry, or an entry no page uses, stops it
//   ../site/tools/facts.ts     {=name} numbers from ../site/facts.json (`pnpm site:facts` keeps that one file fresh)
//   ../site/tools/games.ts     the game addresses (%PLAY_URL% and the rest, tools/assemble.ts)
//   ../site/tools/trailers.ts  both trailers' encodes from ../site/media.json; %TRAILER_POSTER% the new one's poster
// Before the words go in, tools/assemble.ts pulls in the shared parts (parts/*.html) and the pictures (pictures.json).
//   pnpm site:build:next   → src/site-next/dist/
import { defineConfig } from 'vite'

import { viteTmpRoot } from '../scripts/.kit/vite-tmp.mjs'
import { fillCopy, parseCopy, unusedCopy } from '../site/tools/copy.ts'
import { fillFacts, readFacts } from '../site/tools/facts.ts'
import { esc, fields, fillTrailers } from '../site/tools/trailers.ts'
import {
  capitalised,
  fillLinks,
  fillParts,
  fillPictures,
  leftover,
  markCurrent,
  readPictures,
} from './tools/assemble.ts'
import { PAGES, PARTS } from './tools/pages.ts'

import type { SiteFacts } from '../site/tools/facts.ts'
import type { Plugin } from 'vite'

const root = import.meta.dirname
const site = path.join(root, '../site')
const NOTE = /<!--[\s\S]*?-->\n?/gu
const PAGE_INDEX = /\/?index\.html$/u

async function readText(...parts: readonly string[]): Promise<string> {
  return await readFile(path.join(...parts), 'utf8')
}

/** The live site's facts, plus {=ZonesWord}: the zone count as a word that starts a sentence */
function siteFacts(): SiteFacts {
  const facts = readFacts(path.join(site, 'facts.json'))
  const word = capitalised(facts.text.zonesWord ?? '')
  return { ...facts, text: { ...facts.text, ZonesWord: word } }
}

const FACTS = siteFacts()
const MEDIA: unknown = JSON.parse(await readText(site, 'media.json'))
const PICTURES = readPictures(JSON.parse(await readText(root, 'pictures.json')))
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

/** A page with its parts, pictures and links in, before its words */
function expand(template: string, page: string): string {
  const withParts = fillParts(template, PART_HTML)
  const withLinks = fillLinks(fillPictures(withParts, PICTURES))
  return markCurrent(
    withLinks.replaceAll('%TRAILER_POSTER%', trailerPoster()),
    page,
  )
}

/** COPY.md's entries, with their numbers in */
function readCopy(text: string): Map<string, string> {
  const copy = new Map<string, string>()
  for (const [key, entry] of parseCopy(text)) {
    copy.set(key, fillFacts(entry, FACTS))
  }
  return copy
}

/** COPY.md, checked against every page at once: each entry must have a slot on some page */
function loadCopy(text: string): Map<string, string> {
  const copy = readCopy(text)
  const used = new Set<string>()
  for (const [page, template] of TEMPLATES) {
    for (const key of fillCopy(expand(template, page), copy).used) {
      used.add(key)
    }
  }
  const names = unusedCopy(copy, used).map(
    (key: string): string => `"## ${key}"`,
  )
  if (names.join('') !== '') {
    throw new Error(`src/site-next/COPY.md: no page uses ${names.join(', ')}`)
  }
  return copy
}

const COPY = loadCopy(await readText(root, 'COPY.md'))

/** One page, whole: parts, pictures, links, words, trailers */
function assemblePage(template: string, filename: string): string {
  const page = path.relative(root, filename)
  const { html } = fillCopy(expand(template, page), COPY)
  const out = fillTrailers(html, MEDIA)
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
      // Before Vite reads the page's assets, so the head part's stylesheet is bundled like any other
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
  plugins: [viteTmpRoot(), assemble()],
})
