// How a page of the new site is put together before its words go in (meta site-redo SR4). The words themselves come
// from copy/*.md through ../site/tools/copy.ts, as on the old site.
//   <!--part:name-->     a shared part, parts/<name>.html (fillParts)
//   %pic:name%           a picture's path, from pictures/*.json (fillPictures): the one place a file name is written
//   %picnote:name%       the caption a clean room picture carries ("in development", linking to its showcase page);
//                        nothing for a capture from the MMO
//   %cleanroom:name%     that caption's link, or nothing: for a script that swaps pictures
//   %prompt:slug%        the sentence shown with a zone, from prompts.json (SR16 swaps that file); %prompt:opening%
//                        is the first line of the brief every clean room was opened with
//   %promptkind:slug%    what that sentence is: brief (from its clean room's zone description) or pitch (SR18)
//   %PLAY_URL%           the live MMO; %EXPLORE_URL% and %STAGING_URL% the other two games (fillLinks, ../site/tools/games.ts)
//   data-bar href="/x/"  a bar link; the page it names gets aria-current="page" (markCurrent)

import { GAMES, fillGames } from '../../site/tools/games.ts'
import { esc } from '../../site/tools/trailers.ts'

/** A picture: its path, and its showcase page when it comes from the zone's clean room game */
interface Picture {
  readonly file: string
  readonly showcase: string | undefined
}

const PART = /<!--part:(?<name>[a-z-]+)-->/gu
const PICTURE = /%pic:(?<name>[\w/.-]+)%/gu
const PICTURE_NOTE = /%picnote:(?<name>[\w/.-]+)%/gu
const CLEANROOM = /%cleanroom:(?<name>[\w/.-]+)%/gu
const PROMPT = /%prompt:(?<slug>[a-z-]+)%/gu
const PROMPT_KIND = /%promptkind:(?<slug>[a-z-]+)%/gu
const INDEX = /index\.html$/u
const LEFTOVER =
  /<!--(?:part|gen):[^>]*-->|%(?:pic|picnote|cleanroom|prompt|promptkind):[^%]*%|%[A-Z][A-Z0-9_]*%/u
const FIRST_LETTER = /^\p{Ll}/u
const SLOT = /\{\{[^{}]+\}\}/gu
const SPACES = /\s+/gu
const SHOWCASE = 'https://showcase.wildshard.io/zone/'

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

/** One picture by name, or an error naming the files it should be in */
function picture(
  pictures: ReadonlyMap<string, Picture>,
  name: string,
): Picture {
  const found = pictures.get(name)
  if (found === undefined) {
    throw new Error(`site-next: no picture "${name}" in pictures/*.json`)
  }
  return found
}

/** The link to a clean room picture's showcase page, or nothing for a capture from the MMO */
function cleanroomLink(found: Picture): string {
  return found.showcase === undefined ? '' : `${SHOWCASE}${found.showcase}/`
}

/** The page with each %pic:%, %picnote:% and %cleanroom:% filled from the pictures */
function fillPictures(
  html: string,
  pictures: ReadonlyMap<string, Picture>,
): string {
  return html
    .replaceAll(PICTURE_NOTE, (_match: string, name: string): string => {
      const link = cleanroomLink(picture(pictures, name))
      return link === ''
        ? ''
        : `<a class="note" href="${link}">{{Pictures · clean room}}</a>`
    })
    .replaceAll(CLEANROOM, (_match: string, name: string): string =>
      cleanroomLink(picture(pictures, name)),
    )
    .replaceAll(
      PICTURE,
      (_match: string, name: string): string => picture(pictures, name).file,
    )
}

/** One entry of a pictures file: a path, or an object with the path and its clean room's showcase slug */
function readPicture(name: string, value: unknown): Picture {
  if (typeof value === 'string') {
    return { file: value, showcase: undefined }
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    'file' in value &&
    typeof value.file === 'string'
  ) {
    const isCleanroom = 'cleanroom' in value && value.cleanroom === true
    const showcase =
      'showcase' in value && typeof value.showcase === 'string'
        ? value.showcase
        : undefined
    if (isCleanroom && showcase === undefined) {
      throw new Error(
        `site-next: the clean room picture "${name}" needs its showcase slug`,
      )
    }
    return { file: value.file, showcase: isCleanroom ? showcase : undefined }
  }
  throw new Error(
    `site-next: the picture "${name}" is neither a path nor { file }`,
  )
}

/** Every pictures file's entries as one map, without the $doc notes; a name in two files stops the build */
function readPictures(files: readonly unknown[]): Map<string, Picture> {
  const out = new Map<string, Picture>()
  for (const raw of files) {
    if (typeof raw === 'object' && raw !== null) {
      const named = Object.entries(raw).filter(
        ([name]: readonly [string, unknown]): boolean => !name.startsWith('$'),
      )
      for (const [name, value] of named) {
        if (out.has(name)) {
          throw new Error(
            `site-next: the picture "${name}" is in two pictures files`,
          )
        }
        out.set(name, readPicture(name, value))
      }
    }
  }
  return out
}

/** A string field of a prompts.json entry, or undefined when it has none */
function field(value: unknown, key: string): string | undefined {
  if (typeof value !== 'object' || value === null || !(key in value)) {
    return undefined
  }
  const found: unknown = Reflect.get(value, key)
  return typeof found === 'string' ? found : undefined
}

/** What a prompts.json entry's sentence is: "pitch", or "brief" for a line of its clean room's zone description */
function kindOf(value: unknown): string {
  return field(value, 'kind') === 'pitch' ? 'pitch' : 'brief'
}

/** The rows one prompts.json entry adds: a zone's sentence and its kind, or the opening line; a note adds none */
function promptRows(slug: string, value: unknown): [string, string][] {
  if (slug === '$opening') {
    return [['opening', field(value, 'text') ?? '']]
  }
  const prompt = field(value, 'prompt')
  if (slug.startsWith('$') || prompt === undefined) {
    return []
  }
  return [
    [slug, prompt],
    [`kind:${slug}`, kindOf(value)],
  ]
}

/**
 * The sentence shown with each zone, by slug, from prompts.json. "opening" is the first line of the brief every clean
 * room was opened with (the file's opening entry), and "kind:<slug>" says what a zone's sentence is, for
 * %promptkind:slug%.
 */
function readPrompts(raw: unknown): Map<string, string> {
  const out = new Map<string, string>()
  const file = typeof raw === 'object' && raw !== null ? raw : {}
  for (const [slug, value] of Object.entries(file)) {
    for (const [key, text] of promptRows(slug, value)) {
      out.set(key, text)
    }
  }
  return out
}

/** The page with each %prompt:slug% and %promptkind:slug% filled, safe in text and in an attribute */
function fillPrompts(
  html: string,
  prompts: ReadonlyMap<string, string>,
): string {
  const found = (key: string, slug: string): string => {
    const value = prompts.get(key)
    if (value === undefined) {
      throw new Error(`site-next: no prompt for "${slug}" in prompts.json`)
    }
    return esc(value)
  }
  return html
    .replaceAll(PROMPT_KIND, (_match: string, slug: string): string =>
      found(`kind:${slug}`, slug),
    )
    .replaceAll(PROMPT, (_match: string, slug: string): string =>
      found(slug, slug),
    )
}

/** The page with each {{…}} slot on one line: the formatter (oxfmt, in pnpm check) wraps a long slot like any text */
function tidySlots(html: string): string {
  return html.replaceAll(SLOT, (slot: string): string =>
    slot.replaceAll(SPACES, ' '),
  )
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
  fillPrompts,
  leftover,
  markCurrent,
  readPictures,
  readPrompts,
  tidySlots,
}
export type { Picture }
