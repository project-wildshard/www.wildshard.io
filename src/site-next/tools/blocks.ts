// The generated blocks a page may hold (meta site-redo SR7), in one import for vite.config.ts:
//   <!--gen:zone-picker--> <!--gen:zone-cards-->   home's zones (zones.ts, passed through as it is)
//   <!--gen:grid-->                                the grid to scale, gold line on the night ground (grid.ts)
//   <!--gen:shardfile-->                           the template zone's shard.json, excerpted (shardfile.ts)
import { fillGrid } from './grid.ts'
import { fillShardfile } from './shardfile.ts'

import type { SiteFacts } from '../../site/tools/facts.ts'

/** The page with its grid and shardfile blocks filled; a page without them comes back as it was */
function fillBlocks(html: string, facts: SiteFacts): string {
  return fillShardfile(fillGrid(html, facts), facts)
}

export { fillBlocks }
export { fillZones } from './zones.ts'
