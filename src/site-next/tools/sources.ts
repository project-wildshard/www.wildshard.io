// The new site's sources, one set of files a page (meta site-redo SR4). Four page lanes build at once in one shared
// checkout, and a pathspec commit takes a whole file, so nothing here is a file two lanes both edit:
//   findPages(root)    every page template, found on disk (any .html outside the folders below), like play/index.html
//   readCopySet(dir)   copy/<page>.md and copy/shared.md as one set of entries, through the live site's parser
//                      (../site/tools/copy.ts); a heading in two files stops the build, naming both
//   PARTS              the shared parts, each parts/<name>.html: head (meta, fonts, the stylesheet), bar, close, foot
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

import { parseCopy } from '../../site/tools/copy.ts'

/** Every entry by heading, and the file each one sits in */
interface CopySet {
  readonly entries: ReadonlyMap<string, string>
  readonly files: ReadonlyMap<string, string>
}

/** The shared parts, by name: parts/<name>.html, pulled into a page with <!--part:name--> */
const PARTS: readonly string[] = ['head', 'bar', 'close', 'foot']

/** Folders that hold no page: the parts, the build's output, the copied-through files and the per-page sources */
const NOT_PAGES = new Set([
  'parts',
  'dist',
  'public',
  'node_modules',
  'copy',
  'pages',
  'pictures',
  'tools',
])

/** Every page template under root, as a path like index.html or play/index.html, in a fixed order */
async function findPages(root: string): Promise<string[]> {
  const entries = await readdir(root, { recursive: true })
  return entries
    .filter((file: string): boolean => {
      const [top = ''] = file.split(path.sep)
      return file.endsWith('.html') && !NOT_PAGES.has(top)
    })
    .map((file: string): string => file.split(path.sep).join('/'))
    .toSorted()
}

/** The entries of several copy files as one set: [file name, its text] in order */
function mergeCopy(files: readonly (readonly [string, string])[]): CopySet {
  const entries = new Map<string, string>()
  const where = new Map<string, string>()
  for (const [name, text] of files) {
    for (const [key, entry] of parseCopy(text)) {
      const before = where.get(key)
      if (before !== undefined) {
        throw new Error(
          `src/site-next/copy: "## ${key}" is in both ${before} and ${name}`,
        )
      }
      entries.set(key, entry)
      where.set(key, name)
    }
  }
  return { entries, files: where }
}

/** Every copy/*.md file's entries as one set; a heading in two files stops the build */
async function readCopySet(dir: string): Promise<CopySet> {
  const listing = await readdir(dir)
  const names = listing
    .filter((name: string): boolean => name.endsWith('.md'))
    .toSorted()
  const files = await Promise.all(
    names.map(async (name: string): Promise<[string, string]> => [
      name,
      await readFile(path.join(dir, name), 'utf8'),
    ]),
  )
  return mergeCopy(files)
}

export { PARTS, findPages, mergeCopy, readCopySet }
export type { CopySet }
