// Each page's share image (meta site-redo SR10), keyed on the page's name so no template names its own file:
//   index.html → public/og-home.jpg, play/index.html → public/og-play.jpg, map/index.html → public/og-map.jpg, …
// art/og/make-og.mjs draws the five (1200 × 630). When a page's image is in public/, the build adds its og:image and
// twitter:card tags just before </head>; a page with none (the 404) gets none. A template keeps its own og:title,
// og:description and og:url, and may add an og:image:alt.
import { readdir } from 'node:fs/promises'
import path from 'node:path'

const SITE = 'https://wildshard.io'
const INDEX = /\/?index\.html$/u
const HTML = /\.html$/u
const HEAD_END = '</head>'
/** The files at the top of public/, read once: the share images among them */
const PUBLIC: ReadonlySet<string> = new Set(
  await readdir(path.join(import.meta.dirname, '../public')),
)

/** The page's share name: home for index.html, else its folder or file name, like play or 404 */
function shareName(page: string): string {
  const name = page.replace(INDEX, '').replace(HTML, '')
  return name === '' ? 'home' : name
}

/** The share image's file name in public/ for a page, like og-play.jpg */
function shareImage(page: string): string {
  return `og-${shareName(page)}.jpg`
}

/** The tags that name a share image, for a page's <head> */
function shareTags(image: string): string {
  const url = `${SITE}/${image}`
  return [
    `<meta property="og:image" content="${url}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:image" content="${url}" />`,
  ].join('\n')
}

/** The page with its share image's tags in its <head>, when public/ holds that image; unchanged otherwise */
function fillShare(
  html: string,
  page: string,
  files: ReadonlySet<string> = PUBLIC,
): string {
  const image = shareImage(page)
  if (!files.has(image) || !html.includes(HEAD_END)) {
    return html
  }
  return html.replace(HEAD_END, `${shareTags(image)}\n${HEAD_END}`)
}

export { fillShare, shareImage, shareName }
