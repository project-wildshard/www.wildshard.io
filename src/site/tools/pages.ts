// The site's pages (meta WEBSITE-POLISH WP14, WP18): the build's inputs, and what the page checks read.
//   templateWords(html) the words a template holds outside its {{…}} slots: none, as every word is a copy/*.md entry
//   titleSlot(html)     the copy/*.md entry a template's <title> names
//   TITLE_SUFFIX        the one ending every page's title has

/** The one ending of every page's title (WP18) */
export const TITLE_SUFFIX = ' · Project Wildshard'

/** Text a template may hold outside copy/*.md: the address people write to */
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

/** The copy/*.md entry a template's <title> names, or undefined */
export function titleSlot(html: string): string | undefined {
  return /<title>\{\{([^{}]+)\}\}<\/title>/u.exec(html)?.[1]?.trim()
}
