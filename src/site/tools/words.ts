// The site's words (meta WWW-REFRESH WW2, J535): what a player reads matches what the game says. The glossary is the
// comment at the top of copy/shared.md; this is the list of words the site no longer uses, and the check that finds them.
//   retiredWords(copy)   every retired word in the copy files' text, with the heading it sits under
// The page templates hold no prose of their own (every word is a copy/*.md slot), so the copy files and the zone sentences are the whole check.

/** A retired word or phrase, and what to say instead */
export interface Retired {
  readonly pattern: RegExp
  readonly instead: string
}

/** A heading's text and the retired word found in it */
export interface Hit {
  readonly key: string
  readonly found: string
  readonly instead: string
}

export const RETIRED: readonly Retired[] = [
  // J535 (2): the player's word is zone; shardfile is the file a creator uploads. Wildshard, shardfile, shard.json and
  // the shard-* repo names stay.
  {
    // Driftwood's quest item is called a glyph shard in the game, so the site keeps its name
    pattern: /(?<![\w./@-])(?<!glyph )shards?(?![\w-]|\.\w)/giu,
    instead: 'zone, or shardfile for the file',
  },
  // WEBSITE-POLISH WP14: a path like ~/shards/here slips past the word above (a / before it)
  { pattern: /~\/shards?(?![\w-])/giu, instead: 'a zone path, ~/zones' },
  { pattern: /single[- ]player alpha/giu, instead: 'the MMO' },
  {
    pattern: /\bseven (?:shards|zones)\b/giu,
    instead: 'the count from facts.json',
  },
  { pattern: /\brevision\b/giu, instead: 'version (J524)' },
  { pattern: /\?chunk=/gu, instead: 'a /slug/<slug> share link (J522)' },
  {
    pattern: /\b(?:code|data) shards?\b/giu,
    instead: 'one shard format (J364)',
  },
  { pattern: /\bfirst[- ]party\b/giu, instead: 'one shard format (J364)' },
  { pattern: /\bthird[- ]party\b/giu, instead: 'one shard format (J364)' },
  { pattern: /\btrusted\b/giu, instead: 'one shard format (J364)' },
  { pattern: /\bhybrid\b/giu, instead: 'one shard format (J364)' },
  { pattern: /\bInfinite Wildshard\b/gu, instead: 'Enter the MMO (J387)' },
  { pattern: /\bShard Select\b/gu, instead: 'Zone Select (J387)' },
]

export function retiredWords(
  copy: ReadonlyMap<string, string>,
): readonly Hit[] {
  const hits: Hit[] = []
  for (const [key, text] of copy) {
    for (const { pattern, instead } of RETIRED) {
      for (const m of text.matchAll(pattern)) {
        hits.push({ key, found: m[0], instead })
      }
    }
  }
  return hits
}
