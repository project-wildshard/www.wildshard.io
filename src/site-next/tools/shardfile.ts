// The template zone's shard.json, excerpted (meta site-redo SR7): <!--gen:shardfile--> inside a <pre>, from
// facts.json's `shardfile` (Mossgate Hollow's live shard.json, written by `pnpm site:facts`, so the page builds when
// the game is down). The same drawing as the live site's (src/site/vite.config.ts shardfileHtml, MS15, WW5), which
// lives inside that config and so cannot be imported: keys in .k, strings in .s, the braces in .c.
import { esc } from '../../site/tools/trailers.ts'

import type { SiteFacts } from '../../site/tools/facts.ts'

const GEN = '<!--gen:shardfile-->'
// A phone is about 40 mono characters wide: a nested object of three or more fields goes one field to a line
const ONE_LINE_FIELDS = 3

function key(name: string): string {
  return `<span class="k">"${esc(name)}"</span>`
}

function value(field: unknown): string {
  return typeof field === 'string'
    ? `<span class="s">"${esc(field)}"</span>`
    : esc(JSON.stringify(field))
}

function nested(field: unknown): string {
  if (typeof field !== 'object' || field === null) {
    return value(field)
  }
  const parts = Object.entries(field).map(
    ([name, inner]: readonly [string, unknown]): string =>
      `${key(name)}: ${value(inner)}`,
  )
  return parts.length < ONE_LINE_FIELDS
    ? `{ ${parts.join(', ')} }`
    : `{\n${parts.map((part: string): string => `    ${part}`).join(',\n')}\n  }`
}

/** The excerpt as highlighted text for a <pre> */
function shardfileHtml(pick: Readonly<Record<string, unknown>>): string {
  const lines = Object.entries(pick).map(
    ([name, field]: readonly [string, unknown]): string =>
      `  ${key(name)}: ${nested(field)}`,
  )
  return `<span class="c">{</span>\n${lines.join(',\n')}\n<span class="c">}</span>`
}

/** The page with <!--gen:shardfile--> filled, or the page as it was when it has none */
function fillShardfile(html: string, facts: SiteFacts): string {
  return html.includes(GEN)
    ? html.replaceAll(GEN, shardfileHtml(facts.shardfile))
    : html
}

export { fillShardfile, shardfileHtml }
