// The site's pages (meta WEBSITE-POLISH WP14, WP18): the build's inputs, and what the page checks read.
//   PAGES               every page template, as a path under src/site/
//   templateWords(html) the words a template holds outside its {{…}} slots: none, as every word is a COPY.md entry
//   titleSlot(html)     the COPY.md entry a template's <title> names
//   TITLE_SUFFIX        the one ending every page's title has

/** Every page of the site, as a path under src/site/ */
export const PAGES: readonly string[] = [
  'index.html',
  'play/index.html',
  'build/index.html',
  'mmo/index.html',
  'map/index.html',
  '404.html',
]

/** The one ending of every page's title (WP18) */
export const TITLE_SUFFIX = ' · Project Wildshard'

/** Text a template may hold outside COPY.md: the address people write to */
const ALLOWED = new Set(['project.wildshard@gmail.com'])

/** The words a page template holds outside its slots, tags, notes, scripts and generated blocks */
export function templateWords(html: string): string[] {
  const text = html
    .replaceAll(/<!--[\s\S]*?-->/gu, ' ')
    .replaceAll(/<script[\s\S]*?<\/script>/gu, ' ')
    .replaceAll(/<style[\s\S]*?<\/style>/gu, ' ')
    .replaceAll(/<[^>]*>/gu, ' ')
    .replaceAll(/\{\{[^{}]*\}\}/gu, ' ')
    .replaceAll(/&[a-z]+;/gu, ' ')
    .replaceAll(/%[A-Z0-9_]+%/gu, ' ')
  return text.split(/\s+/u).filter(w => /\p{L}/u.test(w) && !ALLOWED.has(w))
}

/** The COPY.md entry a template's <title> names, or undefined */
export function titleSlot(html: string): string | undefined {
  return /<title>\{\{([^{}]+)\}\}<\/title>/u.exec(html)?.[1]?.trim()
}
