// The 5 × 5 map on /build (MS16), drawn from facts.json's grid so a page never has its own idea of who sits where.
// Home's waitlist radios went with the waitlist (meta OPEN-UPLOADS OU5, J540): a new zone takes the nearest open plot.
// api-server's src/server/routes/waitlist-grid.json is still a copy of `cells`, and CI compares the two.
//   cellName(c)                  'C3' from (0, 0): columns A–E run west to east, rows 1–5 north to south
//   takenCells(cells)            the names the zones hold, in reading order
//   buildGridHtml(cells, label)  /build's picture, <!--gen:buildgrid-->
import type { FactCell } from './facts.ts'

export { MAP_LABEL } from './zones.ts'

const COLUMNS = 'ABCDE'
const MID = (COLUMNS.length - 1) / 2

type Place = Pick<FactCell, 'x' | 'z'>
/** The COPY.md slot that names a cell's shard */
export type CellLabel = (cell: FactCell) => string

const column = (c: Place): number => c.x + MID
const row = (c: Place): number => MID - c.z

export function cellName(c: Place): string {
  const letter = COLUMNS[column(c)]
  if (letter === undefined || row(c) < 0 || row(c) >= COLUMNS.length) {
    throw new Error(`site: grid cell (${c.x}, ${c.z}) is off the 5 × 5`)
  }
  return `${letter}${row(c) + 1}`
}

function readingOrder(cells: readonly FactCell[]): readonly FactCell[] {
  return cells.toSorted((a, b) => row(a) - row(b) || column(a) - column(b))
}

export function takenCells(cells: readonly FactCell[]): readonly string[] {
  return readingOrder(cells)
    .filter(c => !c.plot)
    .map(c => cellName(c))
}

export function buildGridHtml(
  cells: readonly FactCell[],
  label: CellLabel,
): string {
  return readingOrder(cells)
    .map(c => {
      const name = cellName(c)
      return c.plot
        ? `<span class="cell"><i>${name}</i></span>`
        : `<span class="cell taken"><i>${name}</i><b>${label(c)}</b></span>`
    })
    .join('')
}
