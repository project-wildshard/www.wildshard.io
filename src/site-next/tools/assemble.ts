// How a page of the new site is put together before its words go in (meta site-redo SR4). The words themselves come
// from COPY.md through ../site/tools/copy.ts, as on the old site.
//   <!--part:name-->     a shared part, parts/<name>.html (fillParts)
//   %pic:name%           a picture's path, from pictures.json (fillPictures): the one place a file name is written
//   %PLAY_URL%           the live MMO; %EXPLORE_URL% and %STAGING_URL% the other two games (fillLinks, ../site/tools/games.ts)
//   data-bar href="/x/"  a bar link; the page it names gets aria-current="page" (markCurrent)

import { GAMES, fillGames } from '../../site/tools/games.ts'

const PART = /<!--part:(?<name>[a-z-]+)-->/gu
const PICTURE = /%pic:(?<name>[\w/.-]+)%/gu
const INDEX = /index\.html$/u
const LEFTOVER = /<!--part:[^>]*-->|%pic:[^%]*%|%[A-Z][A-Z0-9_]*%/u
const FIRST_LETTER = /^\p{Ll}/u

/** The page with each <!--part:name--> replaced by its part; a part may not hold another */
function fillParts(html: string, parts: ReadonlyMap<string, string>): string {
  return html.replaceAll(PART, (_match: string, name: string): string => {
    const part = parts.get(name)
    if (part === undefined) {
      throw new Error(`site-next: no part "${name}" (parts/${name}.html)`)
    }
    return part
  })
}

/** The page with each %pic:name% replaced by its path in pictures.json */
function fillPictures(
  html: string,
  pictures: Readonly<Record<string, string>>,
): string {
  return html.replaceAll(PICTURE, (_match: string, name: string): string => {
    const found = pictures[name]
    if (found === undefined) {
      throw new Error(`site-next: no picture "${name}" in pictures.json`)
    }
    return found
  })
}

/** The entries of pictures.json, without its $doc note */
function readPictures(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  if (typeof raw !== 'object' || raw === null) {
    return out
  }
  for (const [name, value] of Object.entries(raw)) {
    if (typeof value === 'string' && !name.startsWith('$')) {
      out[name] = value
    }
  }
  return out
}

/** The page with the three game addresses filled in */
function fillLinks(html: string): string {
  return fillGames(html)
    .replaceAll('%EXPLORE_URL%', GAMES.explore)
    .replaceAll('%STAGING_URL%', GAMES.staging)
}

/** The bar's link to this page marked as the current one; `page` is the template's path, like play/index.html */
function markCurrent(html: string, page: string): string {
  const href = `/${page.replace(INDEX, '')}`
  return html.replace(
    `data-bar href="${href}"`,
    `data-bar aria-current="page" href="${href}"`,
  )
}

/** Whatever placeholder the build left unfilled, or undefined when there is none */
function leftover(html: string): string | undefined {
  const [found] = LEFTOVER.exec(html) ?? []
  return found
}

/** A word with its first letter in capitals, for a number word that starts a sentence */
function capitalised(word: string): string {
  return word.replace(FIRST_LETTER, (letter: string): string =>
    letter.toUpperCase(),
  )
}

export {
  capitalised,
  fillLinks,
  fillParts,
  fillPictures,
  leftover,
  markCurrent,
  readPictures,
}
